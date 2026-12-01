import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, dozvoljeneUloge }) => {
    const { currentUser, isLoggedIn } = useAuth();

    // 1. Ako korisnik uopšte nije ulogovan, šaljemo ga na login stranicu
    if (!isLoggedIn || !currentUser) {
        return <Navigate to="/login" replace />;
    }

    const korisnickaUloga = currentUser.role || currentUser.uloga;

    if (dozvoljeneUloge && !dozvoljeneUloge.includes(korisnickaUloga)) {
        // Preusmeravamo ga na početnu stranicu (ili neku stranicu sa obaveštenjem "Pristup odbijen")
        alert("Nemate privilegije za pristup ovoj stranici!");
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;