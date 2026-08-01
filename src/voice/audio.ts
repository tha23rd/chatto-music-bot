import { type ChildProcessByStdio, spawn } from 'node:child_process';
import type { Readable } from 'node:stream';
import { AudioFrame } from '@livekit/rtc-node';

/** The voice plane's single wire format: what LiveKit's AudioSource consumes
 * and what ffmpeg is always asked to emit. */
export const SAMPLE_RATE = 48_000;
export const CHANNELS = 1;
/** Frame length fed to captureFrame. 100 ms is far above the 10 ms Opus
 * packet size; the SDK re-chunks internally and the source queue paces us. */
export const FRAME_MS = 100;

const BYTES_PER_SAMPLE = 2; // s16le
const FRAME_SAMPLES = (SAMPLE_RATE * FRAME_MS) / 1000;
const FRAME_BYTES = FRAME_SAMPLES * CHANNELS * BYTES_PER_SAMPLE;

/**
 * Re-chunk an s16le PCM byte stream into fixed-size AudioFrames.
 *
 * Split out from the ffmpeg plumbing because framing is where the subtle bugs
 * live (partial chunks, odd-byte splits, trailing remainder) and it is the
 * only part of the audio path that can be unit tested.
 */
export async function* pcmToFrames(stream: AsyncIterable<Uint8Array>): AsyncGenerator<AudioFrame> {
  let pending = new Uint8Array(0);
  for await (const chunk of stream) {
    let buf: Uint8Array;
    if (pending.length > 0) {
      buf = new Uint8Array(pending.length + chunk.length);
      buf.set(pending);
      buf.set(chunk, pending.length);
    } else {
      buf = chunk;
    }
    let offset = 0;
    while (buf.length - offset >= FRAME_BYTES) {
      // Copy so the Int16Array is aligned and independent of the chunk buffer.
      const bytes = buf.slice(offset, offset + FRAME_BYTES);
      yield new AudioFrame(
        new Int16Array(bytes.buffer, 0, FRAME_SAMPLES * CHANNELS),
        SAMPLE_RATE,
        CHANNELS,
        FRAME_SAMPLES,
      );
      offset += FRAME_BYTES;
    }
    pending = buf.slice(offset);
  }
  // Pad the trailing remainder with silence so the last audible samples play.
  if (pending.length >= BYTES_PER_SAMPLE) {
    const bytes = new Uint8Array(FRAME_BYTES);
    bytes.set(pending.subarray(0, pending.length - (pending.length % BYTES_PER_SAMPLE)));
    yield new AudioFrame(
      new Int16Array(bytes.buffer, 0, FRAME_SAMPLES * CHANNELS),
      SAMPLE_RATE,
      CHANNELS,
      FRAME_SAMPLES,
    );
  }
}

export interface FfmpegDecode {
  frames: AsyncGenerator<AudioFrame>;
  /** Kill the decoder early (e.g. on `!leave` mid-playback). */
  stop(): void;
  /** Resolves with the ffmpeg exit code once the process ends. */
  done: Promise<number | null>;
}

/** Decode any ffmpeg-readable input to the wire format above. */
export function decodeAudioFile(path: string): FfmpegDecode {
  return runFfmpeg(['-i', path]);
}

/** Synthesize a tone through the same decode pipeline (used when no test
 * audio file is configured). */
export function decodeTestTone(durationSeconds: number): FfmpegDecode {
  return runFfmpeg(['-f', 'lavfi', '-i', `sine=frequency=440:duration=${durationSeconds}`]);
}

function runFfmpeg(inputArgs: string[]): FfmpegDecode {
  const proc: ChildProcessByStdio<null, Readable, null> = spawn(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'error',
      ...inputArgs,
      '-f',
      's16le',
      '-ar',
      String(SAMPLE_RATE),
      '-ac',
      String(CHANNELS),
      '-',
    ],
    { stdio: ['ignore', 'pipe', 'ignore'] },
  );
  const done = new Promise<number | null>((resolve) => {
    proc.on('close', (code) => resolve(code));
    proc.on('error', () => resolve(null));
  });
  return {
    frames: pcmToFrames(proc.stdout as AsyncIterable<Uint8Array>),
    stop: () => proc.kill('SIGKILL'),
    done,
  };
}
