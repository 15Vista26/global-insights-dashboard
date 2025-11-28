import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL + "/api";

export const fetchMeta = () => axios.get(`${API_BASE}/meta`);

export const fetchInsights = (filters) =>
  axios.get(`${API_BASE}/insights`, { params: filters });
