import React from "react";

const KpiCard = ({ label, value, sub }) => (
//   <div
//     className="bg-glass/70 backdrop-blur-xl rounded-3xl border border-white/20 
//                shadow-xl p-5 flex flex-col gap-1 hover:shadow-2xl 
//                hover:-translate-y-1 transition-all duration-300"
//   >
     <div
        className="
        rounded-3xl shadow-xl p-6 transition-all 
        dark:bg-white/10 dark:border-white/10 dark:backdrop-blur-xl
        bg-white border border-gray-200
        "
        >
        <p className="text-xs uppercase tracking-wide text-slate-300">{label}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
        {sub && <p className="text-[11px] text-slate-400">{sub}</p>}
     </div>
);

const KpiCards = ({ data }) => {
  const total = data.length;

  const avg = (field) =>
    total === 0
      ? 0
      : (
          data.reduce((sum, d) => sum + (Number(d[field]) || 0), 0) / total
        ).toFixed(1);

  const unique = (field) =>
    new Set(data.map((d) => d[field]).filter(Boolean)).size;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <KpiCard
        label="Total Records"
        value={total}
        sub="Filtered data ke hisaab se"
      />
      <KpiCard
        label="Avg Intensity"
        value={avg("intensity")}
        sub="Overall risk/impact strength"
      />
      <KpiCard
        label="Avg Likelihood"
        value={avg("likelihood")}
        sub="Event occur hone ki probability"
      />
      <KpiCard
        label="Countries"
        value={unique("country")}
        sub="Geographic coverage"
      />
    </div>
  );
};

export default KpiCards;
