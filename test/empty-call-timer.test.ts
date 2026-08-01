import { describe, expect, test } from 'bun:test';
import { EmptyCallTimer } from '../src/voice/empty-call-timer.ts';

/** Hand-cranked clock: schedule() records timers, advance() fires the due
 * ones, cancel() drops them. Lets tests drive the countdown deterministically. */
class FakeClock {
  #now = 0;
  #nextId = 1;
  #pending = new Map<number, { at: number; fn: () => void }>();

  schedule = (fn: () => void, ms: number): unknown => {
    const id = this.#nextId++;
    this.#pending.set(id, { at: this.#now + ms, fn });
    return id;
  };

  cancel = (handle: unknown): void => {
    this.#pending.delete(handle as number);
  };

  advance(ms: number): void {
    this.#now += ms;
    for (const [id, timer] of [...this.#pending]) {
      if (timer.at <= this.#now) {
        this.#pending.delete(id);
        timer.fn();
      }
    }
  }

  get pendingCount(): number {
    return this.#pending.size;
  }
}

function makeTimer(delayMs = 120_000) {
  const clock = new FakeClock();
  let expired = 0;
  const timer = new EmptyCallTimer({
    delayMs,
    onExpired: () => {
      expired++;
    },
    schedule: clock.schedule,
    cancel: clock.cancel,
  });
  return { clock, timer, expiredCount: () => expired };
}

describe('EmptyCallTimer', () => {
  test('fires after the call has been empty for the full delay', () => {
    const { clock, timer, expiredCount } = makeTimer();
    timer.update(0);
    clock.advance(119_999);
    expect(expiredCount()).toBe(0);
    clock.advance(1);
    expect(expiredCount()).toBe(1);
  });

  test('a participant arriving cancels the countdown', () => {
    const { clock, timer, expiredCount } = makeTimer();
    timer.update(0);
    clock.advance(60_000);
    timer.update(1);
    clock.advance(300_000);
    expect(expiredCount()).toBe(0);
    expect(clock.pendingCount).toBe(0);
  });

  test('the call emptying again restarts the countdown from zero', () => {
    const { clock, timer, expiredCount } = makeTimer();
    timer.update(0);
    clock.advance(90_000);
    timer.update(2);
    timer.update(0);
    clock.advance(119_999);
    expect(expiredCount()).toBe(0);
    clock.advance(1);
    expect(expiredCount()).toBe(1);
  });

  test('repeated zero-count updates do not reset the deadline', () => {
    const { clock, timer, expiredCount } = makeTimer();
    timer.update(0);
    clock.advance(60_000);
    timer.update(0);
    clock.advance(60_000);
    expect(expiredCount()).toBe(1);
  });

  test('nonzero counts never arm a countdown', () => {
    const { clock, timer, expiredCount } = makeTimer();
    timer.update(3);
    clock.advance(600_000);
    expect(expiredCount()).toBe(0);
    expect(clock.pendingCount).toBe(0);
  });

  test('dispose cancels the pending countdown and ignores later updates', () => {
    const { clock, timer, expiredCount } = makeTimer();
    timer.update(0);
    timer.dispose();
    clock.advance(600_000);
    timer.update(0);
    clock.advance(600_000);
    expect(expiredCount()).toBe(0);
    expect(clock.pendingCount).toBe(0);
  });
});
