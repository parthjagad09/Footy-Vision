import axios from "axios";

const footballAPI = axios.create({
  baseURL: process.env.FOOTBALL_BASE_URL,

  headers: {
    "x-apisports-key": process.env.FOOTBALL_API_KEY
  }
});

export default footballAPI;