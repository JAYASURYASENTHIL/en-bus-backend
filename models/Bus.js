const mongoose = require("mongoose");

const BusSchema = new mongoose.Schema({
  serialNo: Number,
  source: String,
  destination: String,
  vehicleNo: String,
  displayTag: String,
  operatorType: String,
  arrivalTime: String,
  departureTime: String,
  startsFromErode: Boolean
});

module.exports = mongoose.model("Bus", BusSchema);