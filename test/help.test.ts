import { describe, expect, test } from 'bun:test';
import { type CommandDeps, createCommands, renderHelp } from '../src/commands/registry.ts';
import type { VoiceManager } from '../src/voice/player.ts';

// help/dispatch-table tests never touch voice; hollow deps suffice.
const fakeDeps: CommandDeps = {
  voice: { enabled: false } as unknown as VoiceManager,
  findUserCall: async () => null,
};

describe('renderHelp', () => {
  test('is a single fenced code block', () => {
    const help = renderHelp(createCommands(fakeDeps).values());
    expect(help.startsWith('```\n')).toBe(true);
    expect(help.endsWith('\n```')).toBe(true);
  });

  test('lists every registered command with aligned descriptions', () => {
    const commands = createCommands(fakeDeps);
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
    const help = renderHelp(createCommands(fakeDeps).values());
    expect(help).toContain('reaction controls');
  });
});

describe('command table', () => {
  test('help itself is registered', () => {
    expect(createCommands(fakeDeps).has('help')).toBe(true);
  });

  test('all command names parse as valid commands', () => {
    for (const name of createCommands(fakeDeps).keys()) {
      expect(name).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });
});
