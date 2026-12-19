import { App } from "@slack/bolt";
import { config } from "dotenv"

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.use(async ({ body, next }) => {
    console.log("Incoming Slack payload:", JSON.stringify(body));
    await next();
});
    app.event("member_joined_channel" , async ({ event, say }) => {
        console.log("Event received:", {
        eventChannel: event.channel,
        envChannel: process.env.CHANNEL_ID,
        user: event.user
    });

    if (event.channel === process.env.CHANNEL_ID) {
            await say (`Welcome to Phoenix HQ, <@${event.user}>! You brought donuts, right?`)
        }
    });

    app.message(':donutc:', async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`OMG DONUTSSS! THANK YOU <@${message.user}>!!!`);
  }
});

    app.command("/ping-sparrow", async ({ command, ack, respond }) => {
      await ack();
      await respond("Sup! Here to fly Maisy and to be given donuts!");
  });
    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
