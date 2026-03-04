import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});


API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      alert(error.response.data.detail || "Something went wrong");
    } else {
      alert("Server not reachable");
    }
    return Promise.reject(error);
  }
);

export default API;