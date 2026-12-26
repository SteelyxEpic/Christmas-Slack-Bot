import { App } from "@slack/bolt";
import { WebClient } from "@slack/web-api";
import { config } from "dotenv"; 
import { VercelReceiver } from "@vercel/slack-bolt";
import { initializeApp } from 'firebase/app';
import {
    push,
  getDatabase,
  ref,
  get,
  onValue,
  onChildAdded,
  type DatabaseReference,
  type DataSnapshot,
} from "firebase/database";

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY!,
    authDomain: "chrihmahtree.firebaseapp.com",
    databaseURL: "https://chrihmahtree-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "chrihmahtree",
    storageBucket: "chrihmahtree.firebasestorage.app",
    messagingSenderId: "386765378588",
    appId: "1:386765378588:web:e0e8eceb8748f09eeb7bd9",
    measurementId: "G-B3VMCYM2L5"
};

const firebaseapp = initializeApp(firebaseConfig);
const db = getDatabase(firebaseapp);

const giftsRef: DatabaseReference = ref(db, "gifts");

config();

const receiver = new VercelReceiver();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
  receiver,
  deferInitialization: true,
});

const giftOptions = [
  { text: { type: "plain_text" as const, text: "Blue Gift" }, value: "blue.png" },
  { text: { type: "plain_text" as const, text: "Green Gift" }, value: "green.png" },
  { text: { type: "plain_text" as const, text: "Purple Gift" }, value: "purple.png" },
  { text: { type: "plain_text" as const, text: "Red Firecracker" }, value: "redfirecracker.png" },
  { text: { type: "plain_text" as const, text: "Yellow Firecracker" }, value: "yellowfirecracker.png" },
  { text: { type: "plain_text" as const, text: "Blue Firecracker" }, value: "bluefirecracker.png" },
  { text: { type: "plain_text" as const, text: "Miffy Gift" }, value: "miffy.png" },
];


async function getJoinedChannelIds(): Promise<string[]> {
  const ids: string[] = [];

  for await (const page of app.client.paginate("users.conversations", {
    types: "public_channel,private_channel",
    exclude_archived: true,
  })) {
    const channels = (page as { channels?: Array<{ id?: string }> }).channels ?? [];
    for (const channel of channels) {
      if (channel.id) ids.push(channel.id);
    }
  }

  return ids;
}

export async function broadcastToJoinedChannels(text: string) {
  const channelIds = await getJoinedChannelIds();

  for (const channelId of channelIds) {
    try {
      await app.client.chat.postMessage({ channel: channelId, text });
    } catch (err) {
      console.error(`Failed to post in ${channelId}:`, err);
    }
  }
}

async function getGifts() {
  const snapshot = await get(giftsRef);
  return snapshot.exists() ? snapshot.val() : null;
}

app.message(/christmas tree/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    const gifts = await getGifts();
    const giftamount = Object.keys(gifts).length
    await say(`Currently there's ${giftamount} gifts on the tree!: `);
  for (const [id, gift] of Object.entries(gifts)) {
        const giftName = (gift as { name?: string })?.name ?? "Unknown";
        const giftMessage = (gift as { message?: string })?.message ?? "Unknown";
    await say(`${giftName}:\n${giftMessage}`);
  }
    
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
app.message(/new years/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say("Happy New Years! :firecracker:");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "firecracker"
    });
});
app.message(/halloween/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say("Happy Halloween! :jack_o_lantern:");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "jack_o_lantern"
    });
});
app.message(/easter/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say("Happy Easter! :nest_egg:");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "nest_egg"
    });
});
app.message(/easter bunny/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say("OMG IT'S THE EASTER BUNNY, I WANT MY CHOCHY EGGS");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "nest_egg"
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

app.message(/ping/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say("pong!");
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "table_tennis_paddle_and_ball"
    });
});

app.message(/tyo/i, async ({ message, say, client }) => {
    if (message.subtype !== undefined) return;
    await say(`That's me! :sparkling_heart:.....\n orrrrrrr you mean my creator <@U0A3SHP6HLH>? :blobby-sob:`);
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
            case "firecracker":
              text = ":firecracker: Pew Pew! Boom! HAHAHA :firecracker:"
              break;
            case "wave":
              text = ":wave: Hi there!~"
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
/tyofight [rock/paper/scissors]`,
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
        text: `<@${command.user_id}> welcomes you, <@${input}>!`,
        response_type: "in_channel",
        
    });
});

app.command("/tyobroadcast", async ({ command, ack}) => {
    await ack();

    const input = command.text.trim();

    await broadcastToJoinedChannels(`<@${command.user_id}> has spoken!\n${input}`)
});
app.command("/tyogift", async ({ack, client, body}) => {
    await ack();


     await client.views.open({
    trigger_id: body.trigger_id,
    view: {
      type: 'modal',
      callback_id: 'gift_modal',
      title: { type: 'plain_text', text: 'Create new gift' },
      submit: { type: 'plain_text', text: 'Submit' },
      blocks: [
        {
          type: 'input',
          block_id: 'gift_block',
          label: { type: 'plain_text', text: 'Select Gift' },
          element: {
            type: 'static_select',
            action_id: 'gift_select',
            placeholder: { type: 'plain_text', text: 'Choose a gift' },
            options: giftOptions
          }
        },
        {
          type: 'input',
          block_id: 'name_block',
          label: { type: 'plain_text', text: 'Name' },
          element: { type: 'plain_text_input', action_id: 'name_input' }
        },
        {
          type: 'input',
          block_id: 'message_block',
          label: { type: 'plain_text', text: 'Message' },
          element: { type: 'plain_text_input', action_id: 'message_input', multiline: true }
        }
      ]
    }
  });
});
function randInt(min: number, max: number): number {
  // Inclusive min and max; avoid Math.round() for bias reasons
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
app.view('gift_modal', async ({ ack, view }) => {
  await ack();

  const name = view.state.values.name_block?.name_input?.value ?? '';
  const message = view.state.values.message_block?.message_input?.value ?? '';
  const gift = view.state.values.gift_block?.gift_select?.selected_option?.value ?? "purple.png";
        await broadcastToJoinedChannels(
          `Yippeee!!! *A new ${gift} just came from ${name || "Anonymous"}!~*\n${message || ""}`
        );
    await push(giftsRef, {
  name: name,
  message: message,
        picture: gift,
        x: randInt(1, 100),
        y: randInt(1, 100)
});

});
app.command("/tyofight", async ({ command, ack, respond}) => {
    await ack();
    var choices = ["rock", "paper", "scissors"];
    var botChoice = choices[getRandomInt(0, 2)];
    var userChoice = command.text.trim().toLowerCase();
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

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://steelyxepic.github.io",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);

    if (req.method === "OPTIONS" && url.pathname.endsWith("/gift")) {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (req.method === "POST" && url.pathname.endsWith("/gift")) {
      try {
        const body = (await req.json()) as { name?: string; message?: string; picture?: string  };
        const label = giftOptions.find((g) => g.value === body.picture)?.text.text;
        await broadcastToJoinedChannels(
          `Yippeee!!! *A new ${label} just came from ${body.name || "Anonymous"}!~*\n${body.message || ""}`
        );
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      } catch (err) {
        console.error("Gift webhook error:", err);
        return new Response("Bad request", { status: 400, headers: corsHeaders });
      }
    }

    return receiver.fetch(req);
  },
};
