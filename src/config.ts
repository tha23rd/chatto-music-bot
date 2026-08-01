/** Bot configuration, sourced exclusively from the environment. */

export interface Config {
  /** Chatto base URL, no trailing slash. */
  chattoUrl: string;
  /** Bot account bearer token. Never log this. */
  token: string;
  /** Directory for runtime state (resume cursor). */
  dataDir: string;
  /** Explicit room allowlist; null means "every room the bot is a member of". */
  roomIds: string[] | null;
  /** Messages older than this are never treated as commands (guards against
   * replayed history triggering stale replies). */
  commandMaxAgeMs: number;
  /** LiveKit signaling URL for the voice plane. GetCallToken does not carry
   * one, so it must be configured; null disables voice commands. */
  livekitUrl: string | null;
  /** Audio file for `!join`'s test playback. null → a generated 440 Hz tone. */
  testAudioPath: string | null;
}

export function loadConfig(env: Record<string, string | undefined> = process.env): Config {
  const chattoUrl = env['CHATTO_URL']?.replace(/\/+$/, '');
  if (!chattoUrl) throw new Error('CHATTO_URL is required');
  const token = env['CHATTO_TOKEN'];
  if (!token) throw new Error('CHATTO_TOKEN is required');

  const roomIdsRaw = env['MUSIC_BOT_ROOM_IDS']?.trim();
  const roomIds = roomIdsRaw
    ? roomIdsRaw
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
    : null;

  return {
    chattoUrl,
    token,
    dataDir: env['MUSIC_BOT_DATA_DIR'] ?? './data',
    roomIds: roomIds && roomIds.length > 0 ? roomIds : null,
    commandMaxAgeMs: 5 * 60 * 1000,
    livekitUrl: env['LIVEKIT_URL'] ?? null,
    testAudioPath: env['MUSIC_BOT_TEST_AUDIO'] ?? null,
  };
}
