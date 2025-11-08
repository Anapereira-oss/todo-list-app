import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // 👈 adiciona /api no final
});

export default api;
