import { describe, expect, test } from 'bun:test';
import type { Track } from '../src/sourcing/ytdlp.ts';
import { CONTROL_PAUSE, CONTROL_SKIP, CONTROL_STOP, nowPlayingBody } from '../src/voice/player.ts';

const track = (title: string, durationSec = 213): Track => ({
  id: 'x',
  title,
  durationSec,
  webpageUrl: 'https://example.com',
});

describe('control shortcodes', () => {
  test('are distinct gemoji shortcode names, not Unicode', () => {
    const controls = [CONTROL_PAUSE, CONTROL_SKIP, CONTROL_STOP];
    expect(new Set(controls).size).toBe(3);
    for (const c of controls) expect(c).toMatch(/^[a-z_]+$/);
  });
});

describe('nowPlayingBody', () => {
  test('playing state shows marker, title, duration, and control hint', () => {
    const body = nowPlayingBody({ current: track('Song A'), paused: false, upcoming: [] });
    expect(body).toContain('▶ now playing: Song A [3:33]');
    expect(body).toContain('react:');
  });

  test('paused state changes the marker', () => {
    const body = nowPlayingBody({ current: track('Song A'), paused: true, upcoming: [] });
    expect(body).toContain('⏸ paused: Song A');
  });

  test('idle state prompts for !play and hides controls hint', () => {
    const body = nowPlayingBody({ current: null, paused: false, upcoming: [] });
    expect(body).toContain('nothing playing');
    expect(body).not.toContain('react:');
  });

  test('lists up to five upcoming with #N prefixes and elides the rest', () => {
    const upcoming = Array.from({ length: 7 }, (_, i) => track(`T${i}`));
    const body = nowPlayingBody({ current: track('Now'), paused: false, upcoming });
    expect(body).toContain('#1 T0');
    expect(body).toContain('#5 T4');
    expect(body).not.toContain('#6');
    expect(body).toContain('… and 2 more');
    // No CommonMark ordered-list prefixes.
    expect(body).not.toMatch(/^\d+\. /m);
  });
});
