import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export const fetchMeta = () => axios.get(`${API_BASE}/meta`);

export const fetchInsights = (filters) =>
  axios.get(`${API_BASE}/insights`, { params: filters });
