import React, { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

const Select = ({ label, name, value, options, onChange }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold dark:text-slate-200 text-slate-700">
      {label}
    </label>

    <select
      name={name}
      value={value || ""}
      onChange={onChange}
      className="
        rounded-2xl px-3 py-2 text-sm outline-none cursor-pointer
        transition-all duration-300 ease-out
        
        dark:bg-white/10 dark:text-slate-100 dark:border-white/10 dark:backdrop-blur-xl
        bg-white text-slate-800 border border-gray-300 shadow-sm
        
        focus:ring-2 focus:ring-pink-500 focus:border-transparent
        hover:scale-[1.02]
      "
    >
      <option value="">All</option>

      {options.map((opt) => (
        <option key={opt} value={opt} className="dark:bg-slate-900 bg-white">
          {opt}
        </option>
      ))}
    </select>
  </div>
);

const Filters = ({ meta, filters, setFilters }) => {
  const { theme } = useContext(ThemeContext);

  const handleChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value || undefined,
    }));
  };

  return (
    <div
      className="
      rounded-3xl shadow-xl p-6 space-y-6 transition-all duration-300
      
      /* DARK THEME */
      dark:bg-white/10 dark:border-white/10 dark:backdrop-blur-xl
      
      /* LIGHT THEME */
      bg-white border border-gray-200
    "
    >
      {/* HEADER */}
      <div>
        <h2 className="text-lg font-bold dark:text-white text-slate-800">
          Filters
        </h2>
        <p className="text-xs dark:text-slate-300 text-slate-500 mt-1">
          Narrow down the dataset with advanced filtering.
        </p>
      </div>

      {/* FILTER GRID */}
      <div className="grid grid-cols-1 gap-4">
        <Select
          label="End Year"
          name="end_year"
          value={filters.end_year}
          options={meta.endYears}
          onChange={handleChange}
        />
        <Select
          label="Topic"
          name="topic"
          value={filters.topic}
          options={meta.topics}
          onChange={handleChange}
        />
        <Select
          label="Sector"
          name="sector"
          value={filters.sector}
          options={meta.sectors}
          onChange={handleChange}
        />
        <Select
          label="Region"
          name="region"
          value={filters.region}
          options={meta.regions}
          onChange={handleChange}
        />
        <Select
          label="PEST (pestle)"
          name="pestle"
          value={filters.pestle}
          options={meta.pestles}
          onChange={handleChange}
        />
        <Select
          label="Source"
          name="source"
          value={filters.source}
          options={meta.sources}
          onChange={handleChange}
        />
        <Select
          label="SWOT"
          name="swot"
          value={filters.swot}
          options={meta.swots}
          onChange={handleChange}
        />
        <Select
          label="Country"
          name="country"
          value={filters.country}
          options={meta.countries}
          onChange={handleChange}
        />
        <Select
          label="City"
          name="city"
          value={filters.city}
          options={meta.cities}
          onChange={handleChange}
        />
      </div>

      {/* INTENSITY SLIDER */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs dark:text-slate-200 text-slate-700">
          <span className="font-semibold">Min Intensity:</span>
          <span>{filters.minIntensity || 0}</span>
        </div>

        <input
          type="range"
          min="0"
          max="80"
          value={filters.minIntensity || 0}
          name="minIntensity"
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, minIntensity: e.target.value }))
          }
          className="
            w-full cursor-pointer accent-pink-500 
            dark:accent-pink-400
            transition-all
          "
        />
      </div>

      {/* RESET BUTTON */}
      <button
        onClick={() => setFilters({})}
        className="
        w-full py-2 mt-3 text-xs font-semibold rounded-2xl shadow
        
        /* DARK MODE BUTTON */
        dark:bg-gradient-to-r dark:from-pink-500 dark:to-red-500 
        dark:text-white dark:hover:opacity-80
        
        /* LIGHT MODE BUTTON */
        bg-gradient-to-r from-pink-400 to-red-400 
        text-white hover:opacity-90
        
        transition-all duration-300 hover:scale-[1.03]
      "
      >
        Reset Filters
      </button>
    </div>
  );
};

export default Filters;
