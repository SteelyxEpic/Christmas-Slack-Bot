import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event(`member_joined_channel`, async ({ event, say }) => {
    await say(`Welcome to the channel!`);
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`Welcome to the channel! <${event.user}>`);
    }
    })

  await app.start(process.env.PORT || 3000);

  app.logger.info("⚡️ Bolt app is running!");
})();