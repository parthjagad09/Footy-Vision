import axios from "axios";

const API = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Set Auth Token header dynamically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("footy_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchMatches = (params) => API.get("/matches", { params });
export const fetchMatchById = (id) => API.get(`/matches/${id}`);
export const fetchTeams = () => API.get("/teams");
export const compareTeams = (team1Id, team2Id) => API.get("/teams/compare", { params: { team1Id, team2Id } });
export const fetchPlayers = (params) => API.get("/players", { params });
export const fetchPlayerById = (id) => API.get(`/players/${id}`);
export const fetchStandings = (league, season) => API.get("/standings", { params: { league, season } });
export const fetchShotMap = () => API.get("/analytics/shotmap");
export const fetchTrends = () => API.get("/analytics/trends");
export const sendAIQuery = (prompt) => API.post("/ai/ask", { prompt });
export const loginUser = (credentials) => API.post("/auth/login", credentials);
export const registerUser = (userData) => API.post("/auth/register", userData);
export const fetchProfile = () => API.get("/auth/profile");
export const fetchTransfers = (params) => API.get("/transfers", { params });
export const fetchTransferStats = () => API.get("/transfers/stats");
export const fetchClubNetSpend = () => API.get("/transfers/net-spend");
export const fetchTransferRumours = () => API.get("/transfers/rumours");
export const simulateTransfer = (data) => API.post("/transfers/simulate", data);

export default API;
