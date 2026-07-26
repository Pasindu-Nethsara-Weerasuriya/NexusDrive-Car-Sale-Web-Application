import axios, { AxiosInstance } from "axios";

const axiosInstance: AxiosInstance = axios.create({

    ///get the public axios and create the custom axios configuration for our project, so that we dont have to write again and again these content

    baseURL:"/", ///we call this base url every place want to connect backend

    withCredentials:true,

    timeout:10000,
    
    headers:{

        "Content-Type":"application/json",
        "Accept":"application/json",

    },

})

export default axiosInstance;
