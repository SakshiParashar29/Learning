const redis = require('redis');

const client = redis.createClient({
    host: 'localhost',
    port: 6379
}); // this client will be used to interact with redis server

// event listener for error handling

client.on('error', (error) => console.log("Redis client error occured! ", error));

async function testRedisConnection() {
    try {
        await client.connect();
        console.log("Connected to redis");

        await client.set('name', 'sangam');
        const extractName = await client.get('name');
        console.log(extractName);

        const deleteNameCnt = await client.del('name');

        console.log(deleteNameCnt);

        const nameAfterDeletion = await client.get('name');

        console.log(nameAfterDeletion);

        // can use incr, decr for increasing or decreasing the value.
        
        await client.set('count', 'sakshi');
        await client.set('count', '100');
        const value = await client.get('count');
        console.log(value);
        
    } catch (error) {
        console.log(error);
    } finally {
        await client.quit();
    }
}

testRedisConnection();