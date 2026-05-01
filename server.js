const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Bus = require("./models/Bus");

const app = express();

app.use(cors());
app.use(express.json());

// REPLACE THIS WITH YOUR ATLAS URL
const MONGO_URL =
"mongodb+srv://jayasurya:Usyka1720@cluster0.80tscap.mongodb.net/busapp?appName=Cluster0";

mongoose.connect(MONGO_URL)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));


// SEARCH ROUTE
app.get("/api/buses/search", async (req, res) => {

    const { destination } = req.query;

    const buses = await Bus.find({
        destination: { $regex: destination, $options: "i" }
    }).sort({ departureTime: 1 });

    res.json(buses);
});


// GET ALL
app.get("/api/buses", async (req,res)=>{
    const buses = await Bus.find();
    res.json(buses);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});