import axios from "axios"; 

const API_URL = "http://localhost:8080/api/auth/";
const TOKEN_KEY = "token"; 
const USER_KEY = "user";   

const authService = {
    login: async (username, password) => {
        const response = await axios.post(API_URL + "login", {
            username,
            password,
        });
        
        if (response.data.token && response.data.user) {
            localStorage.setItem(USER_KEY, JSON.stringify(response.data.user)); 
            localStorage.setItem(TOKEN_KEY, response.data.token);
        }
        return response.data; 
    },

    logout: () => {
        localStorage.removeItem(USER_KEY);
        localStorage.removeItem(TOKEN_KEY);
    },

    getCurrentUser: () => {
        const user = localStorage.getItem(USER_KEY);
        return user ? JSON.parse(user) : null;
    }
};

export default authService;