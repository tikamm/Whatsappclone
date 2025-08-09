// server.js
const express = require('express');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const { MongoClient } = require('mongodb');
const cors = require('cors');

dotenv.config();
const app = express();
const port = 3000;

// ✅ Place static middleware **AFTER** creating the app
app.use(express.static('public'));

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Config
const uri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;
const collectionName = process.env.COLLECTION_NAME;

// GET: Fetch all messages
app.get('/messages/all', async (req, res) => {
  try {
    const client = new MongoClient(uri);
    await client.connect();
    const collection = client.db(dbName).collection(collectionName);

    const messages = await collection.find().toArray();
    res.json(messages);

    await client.close();
  } catch (error) {
    console.error('❌ Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// POST: Insert a new message
app.post('/messages/new', async (req, res) => {
  try {
    const { name, message } = req.body;
    const client = new MongoClient(uri);
    await client.connect();
    const collection = client.db(dbName).collection(collectionName);

    const result = await collection.insertOne({
      name,
      message,
      timestamp: new Date()
    });

    res.status(201).json({ success: true, insertedId: result.insertedId });
    await client.close();
  } catch (error) {
    console.error('❌ Error inserting message:', error);
    res.status(500).json({ error: 'Failed to insert message' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
