import React, { useMemo, useContext } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { ThemeContext } from "../../ThemeContext";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const LikelihoodByYearChart = ({ data }) => {
  const { theme } = useContext(ThemeContext);

  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && systemDark);

  const axisColor = isDark ? "#e2e8f0" : "#1e293b";
  const gridColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const lineColor = isDark ? "#38bdf8" : "#2563eb";

  const chartData = useMemo(() => {
    const map = new Map();

    data.forEach((d) => {
      const year = d.end_year || d.start_year;
      if (!year) return;

      const c = map.get(year) || { s: 0, c: 0 };
      c.s += Number(d.likelihood) || 0;
      c.c += 1;
      map.set(year, c);
    });

    const sortedYears = Array.from(map.keys()).sort((a, b) => a - b);

    return {
      labels: sortedYears,
      datasets: [
        {
          label: "Avg Likelihood",
          data: sortedYears.map((y) => map.get(y).s / map.get(y).c),
          borderColor: lineColor,
          backgroundColor: lineColor,
          borderWidth: 2,
          pointRadius: 2,
          tension: 0.35,
        },
      ],
    };
  }, [data, theme]);

  const options = {
    animation: { duration: 1000, easing: "easeOutQuart" },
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
      <h3 className="font-semibold mb-3 text-sm">Likelihood Trend by Year</h3>
      <Line data={chartData} options={options} />
    </div>
  );
};
export default LikelihoodByYearChart;
