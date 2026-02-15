import axios from "axios";

const API = axios.create({
  baseURL: "https://spacekart.onrender.com/api",
  withCredentials: true,  
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
