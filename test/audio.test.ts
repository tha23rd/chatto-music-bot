import { describe, expect, test } from 'bun:test';
import { CHANNELS, FRAME_MS, pcmToFrames, SAMPLE_RATE } from '../src/voice/audio.ts';

// Per-channel samples in one frame; total Int16 values are FRAME_SAMPLES * CHANNELS.
const FRAME_SAMPLES = (SAMPLE_RATE * FRAME_MS) / 1000;
const FRAME_VALUES = FRAME_SAMPLES * CHANNELS;
const FRAME_BYTES = FRAME_VALUES * 2;

async function* chunks(...parts: Uint8Array[]): AsyncGenerator<Uint8Array> {
  for (const part of parts) yield part;
}

/** s16le bytes where sample i === i (mod 32768), for split-point assertions. */
function rampBytes(samples: number, startSample = 0): Uint8Array {
  const data = new Int16Array(samples);
  for (let i = 0; i < samples; i++) data[i] = (startSample + i) % 32768;
  return new Uint8Array(data.buffer.slice(0));
}

async function collect(gen: AsyncIterable<{ data: Int16Array; samplesPerChannel: number }>) {
  const frames = [];
  for await (const f of gen) frames.push(f);
  return frames;
}

describe('pcmToFrames', () => {
  test('one exact frame in, one frame out', async () => {
    const frames = await collect(pcmToFrames(chunks(rampBytes(FRAME_VALUES))));
    expect(frames).toHaveLength(1);
    expect(frames[0]?.samplesPerChannel).toBe(FRAME_SAMPLES);
    expect(frames[0]?.data[0]).toBe(0);
    expect(frames[0]?.data[FRAME_VALUES - 1]).toBe((FRAME_VALUES - 1) % 32768);
  });

  test('reassembles frames across arbitrary chunk boundaries', async () => {
    const all = rampBytes(FRAME_VALUES * 2);
    // Split mid-sample (odd byte offset) and mid-frame.
    const frames = await collect(
      pcmToFrames(
        chunks(all.slice(0, 3), all.slice(3, FRAME_BYTES + 7), all.slice(FRAME_BYTES + 7)),
      ),
    );
    expect(frames).toHaveLength(2);
    expect(frames[1]?.data[0]).toBe(FRAME_VALUES % 32768);
    expect(frames[1]?.data[FRAME_VALUES - 1]).toBe((2 * FRAME_VALUES - 1) % 32768);
  });

  test('trailing remainder is emitted as a silence-padded final frame', async () => {
    const frames = await collect(pcmToFrames(chunks(rampBytes(FRAME_VALUES + 100))));
    expect(frames).toHaveLength(2);
    expect(frames[1]?.data[99]).toBe((FRAME_VALUES + 99) % 32768);
    expect(frames[1]?.data[100]).toBe(0); // padding
    expect(frames[1]?.samplesPerChannel).toBe(FRAME_SAMPLES);
  });

  test('empty stream yields nothing', async () => {
    expect(await collect(pcmToFrames(chunks()))).toHaveLength(0);
  });

  test('many tiny chunks still produce exact frames', async () => {
    const all = rampBytes(FRAME_VALUES);
    const tiny: Uint8Array[] = [];
    for (let i = 0; i < all.length; i += 17) tiny.push(all.slice(i, i + 17));
    const frames = await collect(pcmToFrames(chunks(...tiny)));
    expect(frames).toHaveLength(1);
    expect(frames[0]?.data[1234]).toBe(1234);
  });
});
