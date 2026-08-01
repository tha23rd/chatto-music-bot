import { spawn } from 'node:child_process';
import { join } from 'node:path';

/**
 * Track sourcing via yt-dlp. Anything yt-dlp can resolve is playable: site
 * URLs, direct media URLs, and free-text search (`ytsearch1:`). Downloads are
 * bestaudio, un-transcoded — ffmpeg decodes whatever container arrives.
 */

export interface Track {
  id: string;
  title: string;
  durationSec: number | null;
  webpageUrl: string;
}

const RESOLVE_TIMEOUT_MS = 30_000;
const DOWNLOAD_TIMEOUT_MS = 15 * 60_000;
/** Tracks longer than this are refused at resolve time. */
export const MAX_DURATION_SEC = 4 * 60 * 60;

const URL_RE = /^https?:\/\/\S+$/i;

/** Map a `!play` argument string to a yt-dlp input: URLs pass through,
 * anything else becomes a top-result search. */
export function toSourceInput(query: string): string {
  const trimmed = query.trim();
  return URL_RE.test(trimmed) ? trimmed : `ytsearch1:${trimmed}`;
}

/** Message-safe track title: control characters stripped, length capped. */
export function sanitizeTitle(raw: string): string {
  let filtered = '';
  for (const ch of raw) {
    const code = ch.codePointAt(0) ?? 0;
    filtered += code < 0x20 || code === 0x7f ? ' ' : ch;
  }
  const clean = filtered.replace(/\s+/g, ' ').trim();
  return clean.length > 120 ? `${clean.slice(0, 119)}…` : clean || '(untitled)';
}

interface RunResult {
  code: number | null;
  stdout: string;
  /** Last stderr line — yt-dlp puts its actionable error there. */
  errorLine: string;
}

function run(args: string[], timeoutMs: number): Promise<RunResult> {
  return new Promise((resolve) => {
    const proc = spawn('yt-dlp', args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    proc.stdout.on('data', (chunk: Buffer) => {
      stdout += chunk.toString('utf8');
    });
    proc.stderr.on('data', (chunk: Buffer) => {
      stderr = (stderr + chunk.toString('utf8')).slice(-4000);
    });
    const timer = setTimeout(() => proc.kill('SIGKILL'), timeoutMs);
    const finish = (code: number | null, spawnError?: string) => {
      clearTimeout(timer);
      const lines = stderr.trim().split('\n').filter(Boolean);
      resolve({ code, stdout, errorLine: spawnError ?? lines[lines.length - 1] ?? '' });
    };
    proc.on('close', (code) => finish(code));
    proc.on('error', (err) => finish(null, err.message));
  });
}

/** yt-dlp's YouTube extractor needs a JS runtime; Bun is already the bot's
 * own runtime, so it is guaranteed present in the image. */
const JS_RUNTIME_ARGS = ['--js-runtimes', 'bun'];

/** Resolve metadata without downloading. Throws with a user-presentable
 * message on failure. */
export async function resolveTrack(query: string): Promise<Track> {
  const { code, stdout } = await run(
    [
      '--no-playlist',
      '--skip-download',
      ...JS_RUNTIME_ARGS,
      '--print',
      '%(.{id,title,duration,webpage_url})j',
      toSourceInput(query),
    ],
    RESOLVE_TIMEOUT_MS,
  );
  const line = stdout.trim().split('\n')[0];
  if (code !== 0 || !line) throw new Error('could not find that');
  let meta: { id?: string; title?: string; duration?: number; webpage_url?: string };
  try {
    meta = JSON.parse(line);
  } catch {
    throw new Error('could not find that');
  }
  if (!meta.id || !meta.webpage_url) throw new Error('could not find that');
  const durationSec = typeof meta.duration === 'number' ? Math.round(meta.duration) : null;
  if (durationSec !== null && durationSec > MAX_DURATION_SEC) {
    throw new Error('that track is too long');
  }
  return {
    id: meta.id,
    title: sanitizeTitle(meta.title ?? ''),
    durationSec,
    webpageUrl: meta.webpage_url,
  };
}

/** Download a resolved track's audio into `destDir`; returns the file path.
 * The caller owns deletion after playback. */
export async function downloadTrack(track: Track, destDir: string): Promise<string> {
  const path = join(destDir, `${track.id.replace(/[^a-zA-Z0-9_-]/g, '_')}.media`);
  const { code, errorLine } = await run(
    ['--no-playlist', ...JS_RUNTIME_ARGS, '-f', 'bestaudio/best', '-o', path, track.webpageUrl],
    DOWNLOAD_TIMEOUT_MS,
  );
  // errorLine is yt-dlp diagnostics (never message content) — safe to log.
  if (code !== 0) throw new Error(`download failed: ${errorLine || `exit ${code}`}`);
  return path;
}

/** mm:ss / h:mm:ss for queue listings. */
export function formatDuration(sec: number | null): string {
  if (sec === null) return '?:??';
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${m}:${String(s).padStart(2, '0')}`;
}
