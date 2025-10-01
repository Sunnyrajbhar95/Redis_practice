const redis = require("redis");

const client = redis.createClient({
  client: "localhost",
  port: 6379,
});
client.on("error", (err) => {
  console.log(err);
});

const connectRedis = async () => {
  try {
    await client.connect();

    console.log("redis connected successfully");

    //String data structure method->GET,SET,MSET, MGET
    //    await client.set("user:name","sunny rajbhar")
    //    const value=await client.get("user:name")

    //setting maltiple value in string data structure
    // await client.mSet(["user:email","rajbharssunny9598@gmail.com","user:age","23"])

    // const [email,age]= await client.mGet(["user:email","user:age"])

    // console.log(email,age)

    //setting the pub/sub mechainsm

    // const subscriber = client.duplicate(); //create teh same new client and share the same connections
    // await subscriber.connect(); //connect the redis server for the subscriber
    // await subscriber.subscribe("dummy-channel", (message) => {
    //   console.log(message);
    // });

    // pusbish the message to the dummy channel
    // await client.publish("dummy-channel", "hello sunny rajbhar how are");
    // await subscriber.unsubscribe("dummy-channel");
    // await subscriber.quit(); //for the closing the subscriber connection

   //pipeline and trasaction

   const pipeline=client.multi()
  await pipeline.set("key1","sunny")
  await pipeline.set("key2","rajbar")
  await pipeline.set("key3","vukas")
  pipeline.get("key1")
  pipeline.get("key2")
  pipeline.get("key3")

   const result= await pipeline.exec()

   console.log(result)

  } catch (err) {
    console.log(err);
  }
};

connectRedis();
