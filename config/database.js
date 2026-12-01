const { MongoClient } = require("mongodb");

// Configure MONGODB_URI in your shell. Never commit database credentials.
async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Set MONGODB_URI before running the database demo.");
    return;
  }

  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
  try {
    await client.connect();
    const collection = client.db(process.env.MONGODB_DB || "test").collection("users");
    const { insertedId } = await collection.insertOne({ name: "John", age: 30 });
    // Restrict the demo's updates and deletion to the document it just created.
    const filter = { _id: insertedId };
    console.log("Inserted demo document.");
    console.log("Found:", await collection.findOne(filter));
    await collection.updateOne(filter, { $set: { age: 31 } });
    console.log("Updated demo document.");
    await collection.deleteOne(filter);
    console.log("Deleted demo document.");
  } catch {
    // Driver errors can contain connection details; do not print credentials.
    console.error("Database demo failed. Check your connection settings and database access.");
  } finally {
    await client.close();
  }
}

module.exports = connectDb;
