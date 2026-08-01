import { describe, expect, test } from 'bun:test';
import { createCommands, renderHelp } from '../src/commands/registry.ts';
import type { VoiceManager } from '../src/voice/player.ts';

// help/dispatch-table tests never touch voice; a hollow manager suffices.
const fakeVoice = { enabled: false } as unknown as VoiceManager;

describe('renderHelp', () => {
  test('is a single fenced code block', () => {
    const help = renderHelp(createCommands({ voice: fakeVoice }).values());
    expect(help.startsWith('```\n')).toBe(true);
    expect(help.endsWith('\n```')).toBe(true);
  });

  test('lists every registered command with aligned descriptions', () => {
    const commands = createCommands({ voice: fakeVoice });
    const help = renderHelp(commands.values());
    for (const [, spec] of commands) {
      expect(help).toContain(spec.usage);
      expect(help).toContain(spec.description);
    }
    // Alignment: every description column starts at the same offset.
    const body = help.slice(4, -4).split('\n');
    const offsets = new Set<number>();
    for (const line of body) {
      if (!line.startsWith('!')) continue;
      const m = /^!\S[^ ]*(?: <[^>]+>)?\s+/.exec(line);
      if (m) offsets.add(m[0].length);
    }
    expect(offsets.size).toBe(1);
  });

  test('mentions the reaction controls', () => {
    const help = renderHelp(createCommands({ voice: fakeVoice }).values());
    expect(help).toContain('reaction controls');
  });
});

describe('command table', () => {
  test('help itself is registered', () => {
    expect(createCommands({ voice: fakeVoice }).has('help')).toBe(true);
  });

  test('all command names parse as valid commands', () => {
    for (const name of createCommands({ voice: fakeVoice }).keys()) {
      expect(name).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });
});
