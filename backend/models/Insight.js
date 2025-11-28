const mongoose = require("mongoose");

const InsightSchema = new mongoose.Schema(
  {
    end_year: { type: String },       // kabhi "" bhi ho sakta
    intensity: { type: Number },
    sector: { type: String },
    topic: { type: String },
    insight: { type: String },
    url: { type: String },
    region: { type: String },
    start_year: { type: String },
    impact: { type: String },
    added: { type: String },
    published: { type: String },
    country: { type: String },
    relevance: { type: Number },
    pestle: { type: String },         // PEST filter ke liye
    source: { type: String },
    title: { type: String },
    likelihood: { type: Number },
    city: { type: String },           // kuch rows mein ho sakta hai empty
    swot: { type: String },           // agar dataset mein field ho to; optional
  },
  { collection: "insights" }
);

module.exports = mongoose.model("Insight", InsightSchema);
