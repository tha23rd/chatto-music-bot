/**
 * Minimal structured logger.
 *
 * PII rule (AGENTS.md): never log message bodies, display names, login names,
 * emails, or raw IPs. Room IDs, user IDs, and event IDs are fine where needed
 * for debugging. The bot token must never appear in a log line.
 */

type Level = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_ORDER: Record<Level, number> = { debug: 0, info: 1, warn: 2, error: 3 };

/** Field values are limited to primitives so structures (which might contain
 * message content) cannot be logged by accident. */
export type LogFields = Record<string, string | number | boolean | null | undefined>;

function parseLevel(raw: string | undefined): Level {
  return raw === 'debug' || raw === 'info' || raw === 'warn' || raw === 'error' ? raw : 'info';
}

const minLevel: Level = parseLevel(process.env['LOG_LEVEL']);

function emit(level: Level, msg: string, fields?: LogFields): void {
  if (LEVEL_ORDER[level] < LEVEL_ORDER[minLevel]) return;
  let line = `${new Date().toISOString()} ${level.toUpperCase().padEnd(5)} ${msg}`;
  if (fields) {
    for (const [k, v] of Object.entries(fields)) {
      if (v === undefined) continue;
      line += ` ${k}=${String(v)}`;
    }
  }
  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
}

export const log = {
  debug: (msg: string, fields?: LogFields) => emit('debug', msg, fields),
  info: (msg: string, fields?: LogFields) => emit('info', msg, fields),
  warn: (msg: string, fields?: LogFields) => emit('warn', msg, fields),
  error: (msg: string, fields?: LogFields) => emit('error', msg, fields),
};
