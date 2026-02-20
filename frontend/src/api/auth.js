import axios from "axios";

export const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
});

// REGISTER
export const register = (data) => API.post("/auth/register", data);

// LOGIN
export const login = (data) => API.post("/auth/login", data);