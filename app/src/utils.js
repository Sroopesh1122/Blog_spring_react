import axios from "axios";
export const API_URL = import.meta.env.VITE_API_URL;

export const getErrorMessage =(error)=>{

    return error?.response?.data?.error ? error?.response?.data?.error : "Something went Wrong";
}


const apiClient = axios.create({
    baseURL:API_URL
})

apiClient.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token'); 
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;  
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

export const axiosInstance = apiClient 