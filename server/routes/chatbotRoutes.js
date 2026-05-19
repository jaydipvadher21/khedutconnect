import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/", async (req, res) => {

  try {

    const { messages, systemPrompt } = req.body;

    const userMessage =
      messages[messages.length - 1]?.content || "";

    const response = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {
        model: "openai/gpt-3.5-turbo",
        // model: "mistralai/mistral-7b-instruct:free",

        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: userMessage,
          },
        ],
      },

      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const text =
      response.data.choices[0].message.content;

    res.json({
      content: [
        {
          type: "text",
          text,
        },
      ],
    });

  } catch (error) {

    console.log(
      error.response?.data ||
      error.message
    );

    res.status(500).json({
      message: "Chatbot Error",
    });

  }

});

export default router;