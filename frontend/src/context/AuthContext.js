import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { jwtDecode } from 'jwt-decode';
import axiosClient from '../api/AxiosClient';

const AuthContext = createContext();

const TOKEN_KEY = 'jwtToken';

const getUserIdFromToken = (decodedToken) => {
    return decodedToken.id || decodedToken.userId || decodedToken.clientId;
};

export const AuthProvider = ({ children }) => {
    const [authState, setAuthState] = useState({
        isLoggedIn: false,
        currentUser: null,
        isAuthReady: false, 
    });

    const getAuthDataFromToken = (token) => {
        if (!token) {
            return { isLoggedIn: false, currentUser: null, isValid: false };
        }
        try {
            const decodedToken = jwtDecode(token);
            const userId = getUserIdFromToken(decodedToken);
            
            if (decodedToken.exp * 1000 > Date.now()) {
                const user = {
                    username: decodedToken.sub,
                    role: decodedToken.role,
                    id: userId
                };
                return { isLoggedIn: true, currentUser: user, isValid: true };
            } else {
                console.warn("AuthContext: Token je istekao. Brisanje tokena.");
                localStorage.removeItem(TOKEN_KEY);
                return { isLoggedIn: false, currentUser: null, isValid: null };
            }
        } catch (error) {
            console.error("AuthContext: Greška pri dekodiranju tokena. Brisanje tokena:", error);
            localStorage.removeItem(TOKEN_KEY);
            return { isLoggedIn: false, currentUser: null, isValid: false };
        }
    };
    
    useEffect(() => {
        console.log("AuthContext: Inicijalizacija autentifikacije pri startu...");
        const token = localStorage.getItem(TOKEN_KEY);
        const { isLoggedIn, currentUser, isValid } = getAuthDataFromToken(token);
        
        // Ako je token validan
        if (isValid) {
            axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            // Ako nije validan ili ne postoji, osiguraj da header ne stoji
            delete axiosClient.defaults.headers.common['Authorization'];
        }


        setAuthState({
            isLoggedIn,
            currentUser,
            isAuthReady: true,
        });
        
        console.log(`AuthContext: Početna autentifikacija završena. Ulogovan: ${isLoggedIn}`);
    }, []);

    const login = async (username, password) => {
        try {
            const response = await axiosClient.post('/auth/login', { username, password });
            const { token } = response.data;
            
            localStorage.setItem(TOKEN_KEY, token);
            
            axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            
            const { isLoggedIn, currentUser } = getAuthDataFromToken(token); 
            
            setAuthState(prev => ({
                ...prev,
                isLoggedIn, 
                currentUser
            }));
            
            console.log("AuthContext: Uspešan login.");
            return true;

        } catch (e) {
            let errorMessage = e.message; 
            if (e.response && (e.response.status === 403 || e.response.status === 401)) {
                errorMessage = 'Netačno korisničko ime ili lozinka.';
            }
            throw new Error(errorMessage);
        }
    };

    const logout = useCallback(() => {
        console.log("AuthContext: Odjavljujem korisnika.");
        localStorage.removeItem(TOKEN_KEY);
        
        // uklanja se na odjavi
        delete axiosClient.defaults.headers.common['Authorization'];
        
        setAuthState(prev => ({
            ...prev,
            isLoggedIn: false,
            currentUser: null,
        }));
    }, []);

    const hasRole = useCallback((roles) => {
        if (!authState.currentUser || !authState.currentUser.role) return false;
        if (roles.length === 0) return true;
        return roles.includes(authState.currentUser.role);
    }, [authState.currentUser]);

    const authContextValue = useMemo(() => ({
        isLoggedIn: authState.isLoggedIn,
        currentUser: authState.currentUser,
        isAuthReady: authState.isAuthReady,
        login, 
        logout, 
        hasRole
    }), [authState, login, logout, hasRole]);

    return (
        <AuthContext.Provider value={authContextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);