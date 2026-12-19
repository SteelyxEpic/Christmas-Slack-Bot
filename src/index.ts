import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
  receiver,
  deferInitialization: true,
});

app.message(/merry christmas/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;

    await say("Merry Christmas!");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "christmas_tree"
    });
});

app.message(/cookie/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;

    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "cookie"
    });
});

app.message(/santa/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say("Santa :santa:!?!  WHERE?!?! I NEED MY PRESENTS! :sob:");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "santa"
    });
});

app.message(/ho ho ho/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say("Santa :santa:!?! IS THAT YOU?!?! WHERE ARE MY PRESENTS?!?! :sob:");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "santa"
    });
});

app.message(/nuh uh/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say("yuh uh");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "nou"
    });
});

app.message(/tyo/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say(`That's me! :sparkling_heart:.....\n orrrrrrr you mean my creator <@Tyo Epic>? :blobby-sob:`);
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "sparkling_heart"
    });
});

app.message(/run/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say("why are you running?!?! :sob:");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "stop"
    });
});
app.event("reaction_added", async ({ event, client, logger }) => {
    try {
        if (event.item.type !== "message") return;
        const auth = await client.auth.test();
        if (event.item_user !== auth.user_id || event.user === auth.user_id) return;
        var text = "";
        switch (event.reaction) {
            case "heart":
            case "sparkling_heart":
                text = "I love you too!";
                break;
            case "cookie":
                text = "Cookie!?! Yum! :blobby-yum:";
                break;
            case "santa":
                text = "SANTAAAAA!!!!! WHERE ARE MY PRESENTS?!?! :sob:";
                break;
            case "ohneheart":
                text = "Thank you for participating in Atlantis! :ohneheart: ";
                break;
            case "im_fucking_sobbing":
            case "sob":
            case "sobspin":
                text = "Oh noes, why are you sobbing? :sob: ";
                break;
            default:
                text = "Ooooo A reaction! Thanks for that!!~ :sparkling_heart: ";
                break;
        }

        await client.chat.postMessage({
            channel: event.item.channel,
            thread_ts: event.item.ts,
            text: text
        });

    } catch (error) {
        logger.error("Reaction event error:", error);
    }
});

app.command("/tyohelp", async ({ command, ack, respond }) => {
    // Acknowledge the command
    await ack();

    // Respond to the user
    await respond({
        text: `Hello, <@${command.user_id}>! Here's what I can do!:\n
/tyowelcome [user]\n
/tyofight [rock/paper/scissor]`,
        response_type: "in_channel"
    });
});

function getRandomInt(min: number, max: number): number {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

app.command("/tyowelcome", async ({ command, ack, respond}) => {
    await ack();

    const input = command.text.trim().replace(/^@/, "");

    await respond({
        text: `<@${command.user_id}> welcomes you, <@${input}>! ${command.user_id}`,
        response_type: "in_channel",
        
    });
});
app.command("/tyofight", async ({ command, ack, respond}) => {
    await ack();
    var choices = ["rock", "paper", "scissors"];
    var botChoice = choices[getRandomInt(0, 2)];
    var userChoice = command.text.trim().toLowerCase();
    const input = command.text.trim()
    await respond({
        text: `<@${command.user_id}>, I choose ${botChoice}! You chose ${userChoice}!\n So ${botChoice === userChoice ? "we tie!" : (botChoice === "rock" && userChoice === "scissors") || (botChoice === "paper" && userChoice === "rock") || (botChoice === "scissors" && userChoice === "paper") ? "I win! :3" : "I lost!?!? ;-;"}`,
        response_type: "in_channel",
        
    });
});
app.event(`member_joined_channel`, async ({ event, say, logger }) => {
    logger.info("Member joined event received!");
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`Welcome to the channel, <@${event.user}>!`);
    }
    })

export default {fetch: receiver.fetch}
