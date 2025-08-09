// controllers/messageController.js
const Message = require('../models/Message');

// Get list of unique users (wa_id)
const getAllUsers = async (req, res) => {
  const users = await Message.aggregate([
    {
      $group: {
        _id: '$wa_id',
        name: { $first: '$name' },
        number: { $first: '$number' },
      },
    },
  ]);
  res.json(users);
};

// Get all messages by wa_id
const getMessagesByUser = async (req, res) => {
  const { wa_id } = req.params;
  const messages = await Message.find({ wa_id }).sort({ timestamp: 1 });
  res.json(messages);
};

// Send a message (simulation)
const sendMessage = async (req, res) => {
  const { wa_id, name, number, message } = req.body;
  const newMessage = await Message.create({
    wa_id,
    name,
    number,
    message,
    timestamp: new Date(),
    status: 'sent',
    meta_msg_id: 'demo_' + Date.now(),
  });
  res.status(201).json(newMessage);
};

module.exports = {
  getAllUsers,
  getMessagesByUser,
  sendMessage,
};
