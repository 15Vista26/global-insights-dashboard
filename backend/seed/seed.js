const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Insight = require("../models/Insight");
const connectDB = require("../config/db");

const run = async () => {
  await connectDB();

  const filePath = path.join(__dirname, "..", "jsondata.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(raw);

  // optional: purana data clear karna ho to
  await Insight.deleteMany({});

  await Insight.insertMany(data);
  console.log("Data seeded successfully");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
