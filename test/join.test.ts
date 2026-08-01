import { describe, expect, test } from 'bun:test';
import { type CommandContext, type CommandDeps, createCommands } from '../src/commands/registry.ts';
import type { VoiceManager } from '../src/voice/player.ts';

/** A VoiceManager stand-in that records join() targets and reports `inCall`
 * for a fixed set of rooms. */
function fakeVoice(inCallRooms: string[] = []) {
  const joined: string[] = [];
  const voice = {
    enabled: true,
    join: async (roomId: string) => {
      joined.push(roomId);
      return {};
    },
    get: (roomId: string) => (inCallRooms.includes(roomId) ? { inCall: true } : undefined),
  } as unknown as VoiceManager;
  return { voice, joined };
}

function makeCtx(roomId: string, actorId: string) {
  const posts: string[] = [];
  const ctx: CommandContext = {
    roomId,
    actorId,
    args: [],
    post: async (body) => {
      posts.push(body);
      return 'evt-1';
    },
    edit: async () => {},
  };
  return { ctx, posts };
}

async function runJoin(deps: CommandDeps, ctx: CommandContext): Promise<void> {
  const spec = createCommands(deps).get('join');
  if (!spec) throw new Error('join not registered');
  await spec.handler(ctx);
}

describe('!join follows the user', () => {
  test("joins the user's call room even when the command came from elsewhere", async () => {
    const { voice, joined } = fakeVoice();
    const { ctx, posts } = makeCtx('text-room', 'user-1');
    await runJoin(
      { voice, findUserCall: async () => ({ roomId: 'voice-room', roomName: 'lounge' }) },
      ctx,
    );
    expect(joined).toEqual(['voice-room']);
    expect(posts).toEqual(['joined your call in lounge']);
  });

  test('falls back to the command room when the user is in no call', async () => {
    const { voice, joined } = fakeVoice();
    const { ctx, posts } = makeCtx('text-room', 'user-1');
    await runJoin({ voice, findUserCall: async () => null }, ctx);
    expect(joined).toEqual(['text-room']);
    expect(posts).toEqual(['joined the call']);
  });

  test("reports already-in against the user's call, not the command room", async () => {
    const { voice, joined } = fakeVoice(['voice-room']);
    const { ctx, posts } = makeCtx('text-room', 'user-1');
    await runJoin(
      { voice, findUserCall: async () => ({ roomId: 'voice-room', roomName: 'lounge' }) },
      ctx,
    );
    expect(joined).toEqual([]);
    expect(posts).toEqual(['already in your call']);
  });

  test('keeps the same-room wording when the user is in this room’s call', async () => {
    const { voice, joined } = fakeVoice();
    const { ctx, posts } = makeCtx('text-room', 'user-1');
    await runJoin(
      { voice, findUserCall: async () => ({ roomId: 'text-room', roomName: 'general' }) },
      ctx,
    );
    expect(joined).toEqual(['text-room']);
    expect(posts).toEqual(['joined the call']);
  });
});
