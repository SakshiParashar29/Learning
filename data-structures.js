const redis = require('redis');

const client = redis.createClient({
    host: "localhost",
    port: 6379
});

client.on('error', (error) => console.log("Redis client error occured!", error));

async function redisDataStructures() {
    try {
       await client.connect();

       await client.mSet(['user:name', "sangam", 'user:age', '25']);

       const [name, age] = await client.mGet(['user:name', 'user:age']);

       console.log(name, age);
       
       // lists
    
       // SETS

       // SORTED SET


    } catch (error) {
        console.log(error);
    } finally {
        client.quit();
    }
}

redisDataStructures();