import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { log } from './log.ts';

/** Persistence for the realtime resume cursor. */
export interface CursorStore {
  load(): string | null;
  save(cursor: string): void;
  clear(): void;
}

/** Cursors expire 24h after issue (server-side). Treat anything older than
 * this as already dead so a restart after a long outage goes straight to a
 * compacted reset instead of burning a doomed resume attempt. */
const MAX_CURSOR_AGE_MS = 23 * 60 * 60 * 1000;

interface StoredCursor {
  cursor: string;
  savedAtMs: number;
}

export class FileCursorStore implements CursorStore {
  readonly #path: string;

  constructor(dataDir: string) {
    mkdirSync(dataDir, { recursive: true });
    this.#path = join(dataDir, 'realtime-cursor.json');
  }

  load(): string | null {
    let raw: string;
    try {
      raw = readFileSync(this.#path, 'utf8');
    } catch {
      return null;
    }
    try {
      const stored = JSON.parse(raw) as StoredCursor;
      if (typeof stored.cursor !== 'string' || typeof stored.savedAtMs !== 'number') return null;
      if (Date.now() - stored.savedAtMs > MAX_CURSOR_AGE_MS) {
        log.info('resume cursor is stale; starting from a reset');
        return null;
      }
      return stored.cursor;
    } catch {
      log.warn('resume cursor file was unreadable; starting from a reset');
      return null;
    }
  }

  save(cursor: string): void {
    const stored: StoredCursor = { cursor, savedAtMs: Date.now() };
    writeFileSync(this.#path, JSON.stringify(stored), 'utf8');
  }

  clear(): void {
    try {
      unlinkSync(this.#path);
    } catch {
      // already absent
    }
  }
}

/** In-memory store for tests. */
export class MemoryCursorStore implements CursorStore {
  #cursor: string | null = null;
  load(): string | null {
    return this.#cursor;
  }
  save(cursor: string): void {
    this.#cursor = cursor;
  }
  clear(): void {
    this.#cursor = null;
  }
}
