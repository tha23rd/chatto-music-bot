/**
 * Command parsing. Pure and deliberately strict: Chatto has no slash commands,
 * so ordinary chat messages carry commands with a `!` prefix.
 *
 * Grammar: `!<name> [arg]...` where `<name>` is a letter followed by letters,
 * digits, or hyphens. Anything else — including bare `!`, `!!`, `! name`, and
 * punctuation-led text like `!?` — is not a command and is ignored silently.
 */

export interface ParsedCommand {
  /** Lowercased command name, e.g. `ping`. */
  name: string;
  /** Whitespace-split arguments after the name. */
  args: string[];
}

/** Bodies longer than this are never commands; guards pathological input. */
const MAX_COMMAND_BODY_LENGTH = 2000;

const COMMAND_RE = /^!([a-zA-Z][a-zA-Z0-9-]*)(?:\s+([\s\S]*))?$/;

export function parseCommand(body: string): ParsedCommand | null {
  if (body.length > MAX_COMMAND_BODY_LENGTH) return null;
  const trimmed = body.trim();
  const match = COMMAND_RE.exec(trimmed);
  if (!match || match[1] === undefined) return null;
  const args = match[2]?.trim() ? match[2].trim().split(/\s+/) : [];
  return { name: match[1].toLowerCase(), args };
}
