import React, { useEffect, useState, useContext } from "react";
import { fetchMeta, fetchInsights } from "./api";
import Filters from "./components/Filters";
import KpiCards from "./components/KpiCards";
import IntensityByCountryChart from "./components/Charts/IntensityByCountryChart";
import LikelihoodByYearChart from "./components/Charts/LikelihoodByYearChart";
import TopicBubbleChart from "./components/Charts/TopicBubbleChart";
import { ThemeContext } from "./ThemeContext";

const App = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const [meta, setMeta] = useState({
    topics: [],
    sectors: [],
    regions: [],
    pestles: [],
    sources: [],
    swots: [],
    countries: [],
    cities: [],
    endYears: [],
  });

  const [filters, setFilters] = useState({});
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Meta load
  useEffect(() => {
    fetchMeta()
      .then((res) => setMeta(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Insights load
  useEffect(() => {
    setLoading(true);
    fetchInsights(filters)
      .then((res) => setData(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div
      className="
      min-h-screen 
      dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-black dark:text-white
      bg-lightBg text-lightText
      transition-all duration-300
    "
    >
      {/* HEADER */}
      <header
        className="
        backdrop-blur-md border-b 
        dark:bg-white/5 dark:border-white/10
        bg-white border-gray-200
        px-8 py-4 sticky top-0 z-40
      "
      >
        {/* TOP ROW */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Title */}
          <div>
            <h1
              className="
              text-3xl font-bold 
              bg-gradient-to-r from-indigo-400 via-pink-400 to-amber-300 
              bg-clip-text text-transparent
            "
            >
              Global Insights Data Visualization
            </h1>

            <p className="text-sm opacity-80">
              Intensity • Likelihood • Relevance • Year • Country • Topic • Region • City
            </p>
          </div>

          {/* THEME SWITCHER */}
          <div className="flex items-center gap-2 text-xs font-semibold">

            <button
              onClick={() => setTheme("light")}
              className={`
                px-3 py-1 rounded-full border transition-all
                ${theme === "light"
                  ? "border-pink-400 text-pink-400 dark:bg-white/10"
                  : "border-slate-500 text-slate-400"}
              `}
            >
              ☀️ Light
            </button>

            <button
              onClick={() => setTheme("dark")}
              className={`
                px-3 py-1 rounded-full border transition-all
                ${theme === "dark"
                  ? "border-blue-400 text-blue-400 dark:bg-white/10"
                  : "border-slate-500 text-slate-400"}
              `}
            >
              🌙 Dark
            </button>

            <button
              onClick={() => setTheme("system")}
              className={`
                px-3 py-1 rounded-full border transition-all
                ${theme === "system"
                  ? "border-green-400 text-green-400 dark:bg-white/10"
                  : "border-slate-500 text-slate-400"}
              `}
            >
              💻 System
            </button>
          </div>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <main className="px-4 md:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[330px,1fr] gap-6 items-start">

          {/* Filter Sidebar */}
          <aside className="lg:sticky lg:top-24">
            <Filters meta={meta} filters={filters} setFilters={setFilters} />
          </aside>

          {/* Charts Area */}
          <section className="space-y-6">
            {loading && (
              <div className="text-xs opacity-70">Loading data...</div>
            )}

            <KpiCards data={data} />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <IntensityByCountryChart data={data} />
              <LikelihoodByYearChart data={data} />
              <TopicBubbleChart data={data} />
            </div>

            <p className="text-[11px] opacity-70">
              Showing <b>{data.length}</b> records from MongoDB after applying filters.
            </p>
          </section>

        </div>
      </main>
    </div>
  );
};

export default App;
