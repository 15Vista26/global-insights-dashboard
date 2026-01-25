const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Insight = require("./models/Insight");

dotenv.config();

const app = express();
app.use(cors());
// app.use(cors({
//   origin: [
//     "http://localhost:5173",
//     "https://global-insights-dashboard.vercel.app/"
//   ],
//   methods: ["GET", "POST"],
//   credentials: true
// }));

app.use(express.json());

connectDB();

// Build filters object from query params
const buildFilters = (query) => {
  const filters = {};

  if (query.end_year) filters.end_year = query.end_year;
  if (query.topic) filters.topic = query.topic;
  if (query.sector) filters.sector = query.sector;
  if (query.region) filters.region = query.region;
  if (query.pestle) filters.pestle = query.pestle;
  if (query.source) filters.source = query.source;
  if (query.swot) filters.swot = query.swot;
  if (query.country) filters.country = query.country;
  if (query.city) filters.city = query.city;

  // Example: minIntensity, maxIntensity additional filter
  if (query.minIntensity || query.maxIntensity) {
    filters.intensity = {};
    if (query.minIntensity) filters.intensity.$gte = Number(query.minIntensity);
    if (query.maxIntensity) filters.intensity.$lte = Number(query.maxIntensity);
  }

  return filters;
};

// GET /api/insights?topic=oil&region=World&end_year=2018 ...
app.get(`/api/insights`, async (req, res) => {
  try {
    const filters = buildFilters(req.query);
    const docs = await Insight.find(filters).limit(1000); // limit for safety
    res.json(docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Distinct values for filters
app.get("/api/meta", async (req, res) => {
  try {
    const [topics, sectors, regions, pestles, sources, swots, countries, cities, endYears] =
      await Promise.all([
        Insight.distinct("topic"),
        Insight.distinct("sector"),
        Insight.distinct("region"),
        Insight.distinct("pestle"),
        Insight.distinct("source"),
        Insight.distinct("swot"),
        Insight.distinct("country"),
        Insight.distinct("city"),
        Insight.distinct("end_year"),
      ]);

    res.json({
      topics: topics.filter(Boolean),
      sectors: sectors.filter(Boolean),
      regions: regions.filter(Boolean),
      pestles: pestles.filter(Boolean),
      sources: sources.filter(Boolean),
      swots: swots.filter(Boolean),
      countries: countries.filter(Boolean),
      cities: cities.filter(Boolean),
      endYears: endYears.filter(Boolean),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
