import axios from "axios";

const api = axios.create({
    baseURL: "https://mern-bookstore-f6yw.onrender.com",
})
export default api
