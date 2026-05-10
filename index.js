const express = require("express")
const axios = require("axios")

const app = express()

app.use(express.json())

const DISCORD_WEBHOOK = "https://discord.com/api/webhooks/1502870472025706558/kDWGgA7CKwWu0CIM4kQSL26fSvvaQf_9SQWUfbtXOXZHVJbRH37TZzmT8Mkb4Lfja5Vr"

let latestDonation = null

app.post("/donate", async (req, res) => {

    try {

        const data = req.body

        const name = data.name || "Unknown"
        const amount = data.amount || 0
        const message = data.message || "-"

        latestDonation = {
            name,
            amount,
            message,
            time: Date.now()
        }

        await axios.post(DISCORD_WEBHOOK, {

            content: "💸 DONASI BARU MASUK",

            embeds: [{

                author: {
                    name: "SOCIABUZZ DONATION",
                    icon_url: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
                },

                title: "UPDATE REALTIME DONASI",

                description:
`## 💸 Rp${amount}

> "${message}"`,

                color: 0x00ffcc,

                thumbnail: {
                    url: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                },

                image: {
                    url: "https://i.imgur.com/8Km9tLL.gif"
                },

                fields: [
                    {
                        name: "DONATUR MR BEWOK",
                        value: `**${name}**`,
                        inline: true
                    },
                    {
                        name: "STATUS",
                        value: "SUPPORTER",
                        inline: true
                    },
                    {
                        name: "TARGET DONASI",
                        value: "Rp1.250.000 / Rp50.000.000",
                        inline: false
                    }
                ],

                footer: {
                    text: "MR BEWOK STUDIO • THANK YOU FOR SUPPORTING ❤️"
                },

                timestamp: new Date()

            }]

        })

        res.sendStatus(200)

    } catch(err) {

        console.log(err)
        res.sendStatus(500)

    }

})

app.get("/latest-donation", (req, res) => {

    res.json(latestDonation || {})

})

app.listen(3000, () => {
    console.log("Server Running")
})