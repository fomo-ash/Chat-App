import axios from "axios";

export const axiosInstance= axios.create({
    baseURLL:"http://localhost:5001/api",
    withCredentials: true
})