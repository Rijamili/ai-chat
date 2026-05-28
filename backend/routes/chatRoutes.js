const express = require("express");

const router = express.Router();

const Chat = require("../models/Chat");

const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey:
    process.env.GROQ_API_KEY,
});

// SEND MESSAGE

router.post("/", async (req, res) => {

  try {

    const {
      message,
      userEmail,
    } = req.body;

    const completion =
      await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
        model:
         
       "llama-3.1-8b-instant",
      });

    const aiReply =
      completion.choices[0]
        ?.message?.content;

    // SAVE TO DB

    const newChat =
      await Chat.create({
        userId: userEmail,
        message,
        response: aiReply,
      });

    res.json({
      response: aiReply,
      chat: newChat,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// GET USER CHAT HISTORY

router.get(
  "/:userEmail",
  async (req, res) => {

    try {

      const chats =
        await Chat.find({
          userId:
            req.params.userEmail,
        }).sort({
          createdAt: 1,
        });

      res.json(chats);

    } catch (error) {

      res.status(500).json({
        message: "Server Error",
      });
    }
  }
);

module.exports = router;