import { parseArgs } from "node:util"
import { Client, Events, GatewayIntentBits } from "discord.js"

const { values } = parseArgs({
  args: Bun.argv,
  options: {
    token: {
      type: "string",
      short: "t",
    },
  },
  allowPositionals: true,
})

const token = Bun.env.DISCORD_TOKEN ?? values.token

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent,
  ],
})

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Client is ready: ${readyClient.user.displayName}`)
})

client.on(Events.MessageCreate, async (message) => {
  const content = message.content
  const contentLower = content.toLowerCase()
  const starter = "i'm"

  if (contentLower.startsWith(starter)) {
    const rest = content.substring(starter.length).trim()
    console.log(rest)

    if (rest.length <= 32 && rest.length !== 0) {
      try {
        message.member?.setNickname(rest)
      } catch (error) {
        console.log(error)
      }
    }
  }
})

await client.login(token)
