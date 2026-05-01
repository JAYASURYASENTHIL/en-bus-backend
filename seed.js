const mongoose = require("mongoose");
const Bus = require("./models/Bus");
const buses = require("./perunduraiSchedules");

mongoose.connect(
  "mongodb+srv://jayasurya:Usyka1720@cluster0.80tscap.mongodb.net/busapp?appName=Cluster0"
);

async function run() {
  try {
    await Bus.deleteMany({});
    console.log("Old data deleted");

    await Bus.insertMany(buses);
    console.log("New data inserted");

    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}

run();