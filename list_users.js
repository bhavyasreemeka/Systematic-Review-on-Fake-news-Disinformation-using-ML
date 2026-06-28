const { MongoClient } = require('mongodb');

async function listUsers() {
    const uri = "mongodb+srv://hemanthjanapana:hemu4125@cluster0.fsdukc9.mongodb.net/fake_news_db";
    const client = new MongoClient(uri);


    try {
        await client.connect();
        const database = client.db('fake_news_db');
        const users = database.collection('users');

        const userList = await users.find({}).toArray();
        console.log("--- Database Users ---");
        userList.forEach(u => {
            console.log(`Email: ${u.email}, Name: ${u.fullName}, Roles: ${JSON.stringify(u.roles)}`);
        });
    } catch (e) {
        console.error("Error connecting to MongoDB:", e);
    } finally {
        await client.close();
    }
}

listUsers();
