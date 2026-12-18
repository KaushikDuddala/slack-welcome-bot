import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const cat_emojis = [
    'cat-heart',
    'cat-fr',
    'cat-cat',
    'cat-car',
    'cat-gun',
    'cat-cool',
    'cat-derp',
    'cat-woah',
    'cat-drool',
    'cat_tongue'
]

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});




(async () => {

    app.command('/meowzers', async ({ command, ack, respond }) => {
        await ack();
        await respond(`:${cat_emojis[Math.floor(Math.random() * cat_emojis.length)]}:`)
    })
    
    app.event('member_joined_channel', async ({ event, say, client }) => {
        if(event.channel === process.env.CHANNEL_ID) {
            const response = await say(`<@${event.user}>, welcome :D`)
            await client.reactions.add({
                name: 'xd_tongue',
                channel: event.channel,
                // @ts-ignore
                timestamp: response.ts
            });
        }
    });


  await app.start(process.env.PORT || 3000);

  app.logger.info("Slack bot is running lol");
})();
