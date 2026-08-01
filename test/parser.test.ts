import { describe, expect, test } from 'bun:test';
import { parseCommand } from '../src/commands/parser.ts';

describe('parseCommand', () => {
  test('parses a bare command', () => {
    expect(parseCommand('!ping')).toEqual({ name: 'ping', args: [] });
  });

  test('parses a command with args', () => {
    expect(parseCommand('!play never gonna give you up')).toEqual({
      name: 'play',
      args: ['never', 'gonna', 'give', 'you', 'up'],
    });
  });

  test('collapses repeated whitespace between args', () => {
    expect(parseCommand('!play   a \t b')).toEqual({ name: 'play', args: ['a', 'b'] });
  });

  test('trims surrounding whitespace', () => {
    expect(parseCommand('  !ping  ')).toEqual({ name: 'ping', args: [] });
  });

  test('lowercases the command name', () => {
    expect(parseCommand('!PiNg')).toEqual({ name: 'ping', args: [] });
  });

  test('allows digits and hyphens after the first letter', () => {
    expect(parseCommand('!vol-2 up')).toEqual({ name: 'vol-2', args: ['up'] });
  });

  test('rejects a bare bang', () => {
    expect(parseCommand('!')).toBeNull();
  });

  test('rejects a double bang', () => {
    expect(parseCommand('!!ping')).toBeNull();
  });

  test('rejects punctuation-led text', () => {
    expect(parseCommand('!?')).toBeNull();
    expect(parseCommand('!1up')).toBeNull();
    expect(parseCommand('!-play')).toBeNull();
  });

  test('rejects a space between bang and name', () => {
    expect(parseCommand('! ping')).toBeNull();
  });

  test('rejects plain text', () => {
    expect(parseCommand('hello there')).toBeNull();
    expect(parseCommand('')).toBeNull();
    expect(parseCommand('   ')).toBeNull();
  });

  test('rejects a bang mid-message', () => {
    expect(parseCommand('hey !ping')).toBeNull();
  });

  test('rejects oversized bodies', () => {
    expect(parseCommand(`!ping ${'a'.repeat(3000)}`)).toBeNull();
  });

  test('newlines inside args are treated as whitespace', () => {
    expect(parseCommand('!play foo\nbar')).toEqual({ name: 'play', args: ['foo', 'bar'] });
  });

  test('name stops at invalid characters', () => {
    // `!ping?` is not a valid command name and must not parse as `ping`.
    expect(parseCommand('!ping?')).toBeNull();
  });
});
