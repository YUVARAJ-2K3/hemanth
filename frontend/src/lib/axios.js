import axios from "axios";//im

export const axiosInstance=axios.create({
    baseURL:"https://hemanthbackend.onrender.com/api/",
    withCredentials:true,//to send cookies with requests
});