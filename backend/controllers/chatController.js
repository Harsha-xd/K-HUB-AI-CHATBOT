import axios from "axios";
import Conversation from "../models/Conversation.js";

export const chatWithAI = async (req, res) => {

  try {
    const { message, conversationId } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );


    const aiReply = response.data.choices[0].message.content;


    let conversation;

    if (conversationId) {
      conversation = await Conversation.findById(conversationId);

      conversation.messages.push({
        role: "user",
        content: message,
      });

      conversation.messages.push({
        role: "assistant",
        content: aiReply,
      });

    } else {
        conversation = new Conversation({
          title: message.length > 40
          ? message.substring(0, 40) + "..."
          : message,
          messages: [
          {
            role: "user",
            content: message,
          },
          {
            role: "assistant",
            content: aiReply,
          },
        ],
      });
    }

await conversation.save();

    res.status(200).json({
      success: true,
      conversation,
      reply: aiReply,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

      export const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find()
      .sort({ updatedAt: -1 });

    res.json(conversations);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to load conversations",
    });
  }
};
    export const getConversationById = async (req, res) => {
    try {

        const conversation =
            await Conversation.findById(req.params.id);

        res.json(conversation);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};
export const deleteConversation = async (req, res) => {
  try {
    await Conversation.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Conversation deleted",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};