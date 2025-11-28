import React, { useMemo, useContext, useEffect, useRef } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { ThemeContext } from "../../ThemeContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const IntensityByCountryChart = ({ data }) => {
  const { theme } = useContext(ThemeContext);
  const chartRef = useRef(null);

  // THEME DETECTION
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && systemDark);

  const axisColor = isDark ? "#e2e8f0" : "#1e293b";
  const gridColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";

  // GRADIENT COLOR
  const getGradient = (ctx) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    if (isDark) {
      gradient.addColorStop(0, "rgba(244,114,182,1)");
      gradient.addColorStop(1, "rgba(244,114,182,0.2)");
    } else {
      gradient.addColorStop(0, "rgba(219,39,119,1)");
      gradient.addColorStop(1, "rgba(219,39,119,0.2)");
    }
    return gradient;
  };

  // PROCESS DATA
  const chartData = useMemo(() => {
    const map = new Map();

    data.forEach((d) => {
      const c = d.country || "Unknown";
      const cur = map.get(c) || { s: 0, c: 0 };
      cur.s += Number(d.intensity) || 0;
      cur.c += 1;
      map.set(c, cur);
    });

    const sorted = Array.from(map.entries()).sort(
      (a, b) => b[1].s / b[1].c - a[1].s / a[1].c
    );

    const top = sorted.slice(0, 10);

    return {
      labels: top.map((x) => x[0]),
      datasets: [
        {
          label: "Avg Intensity",
          data: top.map((x) => x[1].s / x[1].c),
          backgroundColor: (ctx) => getGradient(ctx.chart.ctx),
          borderRadius: 12,
        },
      ],
    };
  }, [data, theme]);

  // OPTIONS
  const options = {
    animation: {
      duration: 900,
      easing: "easeOutQuart",
    },
    plugins: {
      legend: { labels: { color: axisColor } },
    },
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
      <h3 className="font-semibold mb-3 text-sm">Average Intensity by Country (Top 10)</h3>
      <Bar ref={chartRef} data={chartData} options={options} />
    </div>
  );
};
export default IntensityByCountryChart;
