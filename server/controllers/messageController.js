import Message from "../models/Message.js";
import User from "../models/User.js";

export const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;
    const messages = await Message.find({
      $or: [{ sender: userId }, { receiver: userId }],
    })
      .sort({ createdAt: -1 })
      .populate("sender", "name profileImage role isVerifiedExpert")
      .populate("receiver", "name profileImage role isVerifiedExpert");

    const map = new Map();
    for (const msg of messages) {
      const other =
        msg.sender._id.toString() === userId.toString() ? msg.receiver : msg.sender;
      const key = other._id.toString();
      if (!map.has(key)) {
        const unread = await Message.countDocuments({
          sender: other._id,
          receiver: userId,
          read: false,
        });
        map.set(key, {
          user: other,
          lastMessage: msg.text,
          lastAt: msg.createdAt,
          unread,
        });
      }
    }

    res.json(Array.from(map.values()));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMessagesWithUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const me = req.user._id;

    const other = await User.findById(userId).select(
      "name profileImage role isVerifiedExpert village"
    );
    if (!other) return res.status(404).json({ message: "User not found" });

    const messages = await Message.find({
      $or: [
        { sender: me, receiver: userId },
        { sender: userId, receiver: me },
      ],
    })
      .sort({ createdAt: 1 })
      .populate("sender", "name profileImage");

    await Message.updateMany(
      { sender: userId, receiver: me, read: false },
      { read: true }
    );

    res.json({ other, messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { receiverId, text } = req.body;
    if (!receiverId || !text?.trim()) {
      return res.status(400).json({ message: "Receiver and message text required" });
    }

    const receiver = await User.findById(receiverId);
    if (!receiver) return res.status(404).json({ message: "Receiver not found" });

    const isExpert =
      receiver.role === "expert" || receiver.isVerifiedExpert;
    if (!isExpert && receiver.role !== "farmer") {
      return res.status(400).json({ message: "Invalid recipient" });
    }

    const message = await Message.create({
      sender: req.user._id,
      receiver: receiverId,
      text: text.trim(),
    });

    const populated = await Message.findById(message._id).populate(
      "sender",
      "name profileImage"
    );

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
