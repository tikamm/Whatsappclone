require('dotenv').config();
const { MongoClient } = require('mongodb');

async function main() {
  const uri = process.env.MONGO_URI;
  const dbName = process.env.DB_NAME;
  const collectionName = process.env.COLLECTION_NAME;

  if (!uri || !dbName || !collectionName) {
    console.error("❌ Missing environment variables.");
    return;
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // Insert a test message
    const message = {
      name: "Tikam",
      message: "Hello from processor.js",
      timestamp: new Date(),
    };

    const result = await collection.insertOne(message);
    console.log("✅ Message inserted:", result.insertedId);

    // Optional: Show all messages
    const allMessages = await collection.find().toArray();
    console.log("📩 All Messages:", allMessages);

  } catch (err) {
    console.error("❌ Error connecting to MongoDB:", err);
  } finally {
    await client.close();
    console.log("🔌 Connection closed.");
  }
}

main();
