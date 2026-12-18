import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";
config();
const receiver = new VercelReceiver();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
    receiver,
    deferInitialization: true,
});
app.message(/merry christmas/i, async ({ message, say }) => {
    if (message.subtype !== undefined)
        return;
    await say("Merry Christmas!");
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
function getRandomInt(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}
app.command("/tyowelcome", async ({ command, ack, respond }) => {
    await ack();
    const input = command.text.trim().replace(/^@/, "");
    await respond({
        text: `<@${command.user_id}> welcomes you, <@${input}>!`,
        response_type: "in_channel",
    });
});
app.command("/tyofight", async ({ command, ack, respond }) => {
    await ack();
    var choices = ["rock", "paper", "scissors"];
    var botChoice = choices[getRandomInt(0, 2)];
    var userChoice = command.text.trim().toLowerCase();
    const input = command.text.trim();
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
});
export default { fetch: receiver.fetch };
//# sourceMappingURL=index.js.map