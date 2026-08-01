/** Command handlers. Step 2 of the build order ships `!ping` only; the queue
 * and playback commands arrive with the voice plane. */

export interface CommandContext {
  roomId: string;
  actorId: string;
  args: string[];
  /** Post a message to the room the command came from. */
  reply(body: string): Promise<void>;
}

export type CommandHandler = (ctx: CommandContext) => Promise<void>;

export const commands: ReadonlyMap<string, CommandHandler> = new Map<string, CommandHandler>([
  [
    'ping',
    async (ctx) => {
      await ctx.reply('pong');
    },
  ],
]);
