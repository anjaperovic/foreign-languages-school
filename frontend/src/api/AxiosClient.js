import axios from 'axios';

const BASE_API_URL = "http://localhost:8080/api";
const TOKEN_KEY = 'jwtToken'; 

const axiosClient = axios.create({
    baseURL: BASE_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

console.log('--- DIAGNOSTIC: axiosClient.js loaded. BASE_API_URL:', BASE_API_URL);

axiosClient.interceptors.request.use(
    (config) => {
        console.log(`--- INTERCEPTOR START [${new Date().toLocaleTimeString()}] ---`);
        
        const token = localStorage.getItem(TOKEN_KEY);

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            console.log("DIAGNOSTIC: Token status: FOUND. Setting Authorization Header.");
        } else {
            console.log("DIAGNOSTIC: Token status: NOT FOUND. Skipping Authorization Header.");
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosClient;