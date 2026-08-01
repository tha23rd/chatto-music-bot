import { runBot } from './bot.ts';
import { loadConfig } from './config.ts';
import { log } from './log.ts';

try {
  await runBot(loadConfig());
} catch (err) {
  log.error('fatal', { error: err instanceof Error ? err.message : String(err) });
  process.exit(1);
}
