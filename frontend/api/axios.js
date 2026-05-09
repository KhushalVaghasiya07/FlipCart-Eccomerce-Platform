import axios from "axios";

const API = axios.create({
  baseURL: "https://flipcart-backend-0k5d.onrender.com/api",
});

export default API;