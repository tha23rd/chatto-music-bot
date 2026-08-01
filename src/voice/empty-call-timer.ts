/** Timer scheduling hooks, injectable so tests can drive time by hand. */
export type ScheduleFn = (fn: () => void, ms: number) => unknown;
export type CancelFn = (handle: unknown) => void;

/**
 * Countdown that fires `onExpired` once the call has held zero remote
 * participants for `delayMs` continuously. Any participant arriving cancels
 * the countdown; the call emptying again restarts it from zero. Repeated
 * zero-count updates while armed do not reset the deadline.
 *
 * Pure timer logic only — the caller feeds it participant counts and decides
 * what expiry means (RoomPlayer leaves the call).
 */
export class EmptyCallTimer {
  readonly #delayMs: number;
  readonly #onExpired: () => void;
  readonly #schedule: ScheduleFn;
  readonly #cancel: CancelFn;
  #handle: unknown = null;
  #disposed = false;

  constructor(opts: {
    delayMs: number;
    onExpired: () => void;
    schedule?: ScheduleFn;
    cancel?: CancelFn;
  }) {
    this.#delayMs = opts.delayMs;
    this.#onExpired = opts.onExpired;
    this.#schedule = opts.schedule ?? ((fn, ms) => setTimeout(fn, ms));
    this.#cancel =
      opts.cancel ?? ((handle) => clearTimeout(handle as ReturnType<typeof setTimeout>));
  }

  /** Report the current number of remote participants in the call. */
  update(remoteCount: number): void {
    if (this.#disposed) return;
    if (remoteCount > 0) {
      this.#clear();
    } else if (this.#handle === null) {
      this.#handle = this.#schedule(() => {
        this.#handle = null;
        this.#onExpired();
      }, this.#delayMs);
    }
  }

  /** Cancel any pending countdown and ignore all further updates. */
  dispose(): void {
    this.#disposed = true;
    this.#clear();
  }

  #clear(): void {
    if (this.#handle !== null) {
      this.#cancel(this.#handle);
      this.#handle = null;
    }
  }
}
