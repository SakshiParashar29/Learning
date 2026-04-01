// Pub/Sub is a pattern where publishers send messages to a channel without knowing who receives them, and subscribers listen to channels without knowing who sent — they're completely decoupled.

/* 
  Think of a YouTube channel:

YouTuber (publisher) uploads a video
YouTube (channel) notifies everyone
Subscribers get notified automatically
*/

const redis = require('redis');

const client = redis.createClient({
    host: "localhost",
    port: 6379
});

client.on('error', (error) => console.log("Redis client error occured! ", error));

async function testAdditionalfeatures() {
    try {
        await client.connect(); // publisher

        const subscriber = client.duplicate(); // new client -> `duplicate()` creates a new client with the exact same configuration as the original, so you don't have to rewrite host/port again.

        // Always use client.duplicate() for subscribers because a subscribed connection is locked — it can't do anything else. Publisher and subscriber must be separate connections.
        await subscriber.connect();

        await subscriber.subscribe('dummy-channel', (message, channel) => {
           console.log(`Received "${message}" from channel "${channel}"`);
        });

        await client.publish('dummy-channel', 'Some message from publisher');

        await client.publish("dummy-channel", "new message from publisher");

        await new Promise((resolve) => setTimeout(resolve, 3000));
        
        await subscriber.unsubscribe('dummy-channel');

        await subscriber.quit(); // close the subscriber connection
        

        // Pipelining & transaction
        const pipeline = await client.multi();
        pipeline.set('transaction1', 'value1');
        pipeline.set('transaction2', 'value2');
        pipeline.get('transaction1');
        pipeline.get('transaction2');

        const res = await pipeline.exec(); // // sends all at once
        console.log(res);

        // client.multi() creates a pipeline
        // You queue up commands
        // exec() fires them all in one shot
        
    } catch (error) {
        console.log(error);
    } finally {
        client.quit();
    }
}

testAdditionalfeatures();