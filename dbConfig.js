const mongoose = require('mongoose');

async function connectToMongoDB() {
    const dbUri = process.env.MONGODB_URI?.trim();
    if (!dbUri) {
        throw new Error('MONGODB_URI is not set. Add it to the .env file before starting the server.');
    }

    await mongoose.connect(dbUri);
    console.log('Connected to MongoDB');
    return mongoose.connection;
}

async function disconnectFromMongoDB() {
    await mongoose.disconnect();
}

module.exports = { connectToMongoDB, disconnectFromMongoDB };

/*
 * Previous Mongoose connection form. These options are not needed in current
 * Mongoose versions; they are kept here only as a reference:
 *
 * await mongoose.connect(DB_URL, {
 *     useNewUrlParser: true,
 *     useUnifiedTopology: true
 * });
 *
 * Previous native MongoDB driver approach (replaced by Mongoose):
 *
 * const { MongoClient } = require('mongodb');
 * const client = new MongoClient(process.env.MONGODB_URI);
 *
 * async function connectToMongoDB() {
 *     await client.connect();
 *     console.log('Connected to MongoDB');
 *     return client;
 * }
 *
 * async function disconnectFromMongoDB() {
 *     await client.close();
 * }
 */
