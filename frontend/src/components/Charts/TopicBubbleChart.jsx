import React, { useMemo, useContext } from "react";
import { Bar } from "react-chartjs-2";
import { ThemeContext } from "../../ThemeContext";

const TopicBubbleChart = ({ data }) => {
  const { theme } = useContext(ThemeContext);

  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && systemDark);

  const axisColor = isDark ? "#e2e8f0" : "#1e293b";
  const gridColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";

  const barIntensity = isDark ? "#f472b6" : "#db2777";
  const barRelevance = isDark ? "#38bdf8" : "#2563eb";

  const chartData = useMemo(() => {
    const map = new Map();

    data.forEach((d) => {
      const topic = d.topic || "Unknown";
      const cur = map.get(topic) || { i: 0, r: 0, c: 0 };
      cur.i += Number(d.intensity) || 0;
      cur.r += Number(d.relevance) || 0;
      cur.c += 1;
      map.set(topic, cur);
    });

    const top = Array.from(map.entries())
      .sort((a, b) => b[1].c - a[1].c)
      .slice(0, 8);

    return {
      labels: top.map((x) => x[0]),
      datasets: [
        {
          label: "Avg Intensity",
          data: top.map((x) => x[1].i / x[1].c),
          backgroundColor: barIntensity,
          borderRadius: 10,
        },
        {
          label: "Avg Relevance",
          data: top.map((x) => x[1].r / x[1].c),
          backgroundColor: barRelevance,
          borderRadius: 10,
        },
      ],
    };
  }, [data, theme]);

  const options = {
    animation: { duration: 1100, easing: "easeOutQuart" },
    plugins: { legend: { labels: { color: axisColor } } },
    scales: {
      x: { ticks: { color: axisColor }, grid: { color: gridColor } },
      y: { ticks: { color: axisColor }, grid: { color: gridColor } },
    },
  };

  return (
    <div
      className="
      rounded-3xl shadow-xl p-6 transition-all 
      dark:bg-white/10 dark:border-white/10 dark:backdrop-blur-xl
      bg-white border border-gray-200
    ">
      <h3 className="font-semibold mb-3 text-sm">Topic-wise Avg Intensity & Relevance</h3>
      <Bar data={chartData} options={options} />
    </div>
  );
};
export default TopicBubbleChart;
