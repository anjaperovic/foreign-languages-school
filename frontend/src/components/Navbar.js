import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
    AppBar, 
    Toolbar, 
    Typography, 
    Button, 
    Box,
    Badge
} from '@mui/material';

const Navbar = () => {
    const { currentUser, logout, isLoggedIn } = useAuth();
    const navigate = useNavigate();

    // 🎯 SKLAPAMO DINAMIČKI KLJUČ KAO I U OSTALIM STRANICAMA
    const korpaKljuc = currentUser ? `korpa_stavke_${currentUser.username}` : 'korpa_stavke_gost';
    
    // Držimo broj stavki u state-u da bi React znao kada da ga osveži
    const [brojStavki, setBrojStavki] = useState(0);

    const [stavkeUKorpi, setStavkeUKorpi] = useState([]);

    // Funkcija koja čita stanje iz localStorage-a za trenutnog korisnika
    const osveziBrojacKorpe = () => {
            const podaci = localStorage.getItem(korpaKljuc);
            if (podaci) {
                const nizStavaka = JSON.parse(podaci);
                
                // OVO JE KLJUČNO: Moraš ažurirati oba stanja!
                setBrojStavki(nizStavaka.length); // Zbog ovoga ti raste broj
                setStavkeUKorpi(nizStavaka);      // OVO ti verovatno fali da bi se videli artikli!
            } else {
                setBrojStavki(0);
                setStavkeUKorpi([]);
            }
        };

            // Prati promene ključa i osluškuje 'storage' događaj koji okidamo iz stranica
        useEffect(() => {
            // 1. Osveži odmah pri učitavanju ili promeni korisnika
            osveziBrojacKorpe();

            // 2. Slušaj standardni storage event (za druge tabove)
            window.addEventListener('storage', osveziBrojacKorpe);
            
            // 3. SREĆA NAŠA: Slušaj naš prilagođeni event za ISTI tab!
            window.addEventListener('korpaOsvezena', osveziBrojacKorpe);

            // Čišćenje event listener-a kada se komponenta uništi
            return () => {
                window.removeEventListener('storage', osveziBrojacKorpe);
                window.removeEventListener('korpaOsvezena', osveziBrojacKorpe);
            };
        }, [korpaKljuc]);

    const isProfesor = isLoggedIn && currentUser && (currentUser.role === 'PROFESOR' || currentUser.uloga === 'PROFESOR' || currentUser.role === 'ADMIN');
    const isStudent = isLoggedIn && currentUser && (currentUser.role === 'STUDENT' || currentUser.uloga === 'STUDENT');

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <AppBar position="static" sx={{ backgroundColor: '#2c3e50', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
                
                {/* Logo / Naziv Škole */}
                <Typography 
                    variant="h6" 
                    component={Link} 
                    to="/" 
                    sx={{ 
                        textDecoration: 'none', 
                        color: '#fff', 
                        fontWeight: 800, 
                        letterSpacing: '1px',
                        '&:hover': { color: '#ff8c00' }
                    }}
                >
                    🌐 ŠKOLA JEZIKA
                </Typography>

                {/* Navigacioni Linkovi */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Button component={Link} to="/" sx={{ color: '#fff', fontWeight: 600 }}>
                        Početna
                    </Button>

                    {/* 🎯 KORPA SA BROJAČEM: Prikazuje se samo ulogovanim studentima */}
                    {isStudent && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Button component={Link} to="/novi-upis" sx={{ color: '#fff', fontWeight: 600 }}>
                            <Badge badgeContent={brojStavki} color="error" sx={{ '& .MuiBadge-badge': { right: -3, top: 3 } }}>
                                🛒 Korpa
                            </Badge>
                        </Button>

                        <Button 
                                component={Link} 
                                to="/moj-profil" // Proveri da li ti se ruta na App.js zove baš ovako!
                                sx={{ color: '#fff', fontWeight: 600 }}
                            >
                                👤 Moj Profil
                            </Button>
                        </Box>
                    )}

                    

                    {/* Ako je korisnik PROFESOR ili ADMIN */}
                    {isProfesor && (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button component={Link} to="/profesor-panel" variant="contained" sx={{ backgroundColor: '#34495e', color: '#fff', fontWeight: 600, borderRadius: '20px' }}>
                                👨‍🏫 Panel
                            </Button>
                            <Button component={Link} to="/pregled-studenata" variant="contained" sx={{ backgroundColor: '#34495e', color: '#fff', fontWeight: 600, borderRadius: '20px' }}>
                                👥 Studenti
                            </Button>
                            <Button component={Link} to="/profesor-profil" variant="contained" sx={{ backgroundColor: '#2c3e50', color: '#fff', fontWeight: 600, borderRadius: '20px', border: '1px solid #ff8c00' }}>
                                👤 Profil
                            </Button>
                        </Box>
                    )}

                    {/* Autentifikacija desno (Login / Logout) */}
                    {isLoggedIn ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Typography variant="body2" sx={{ color: '#cbd5e1', fontStyle: 'italic' }}>
                                {currentUser?.username}
                            </Typography>
                            <Button onClick={handleLogout} variant="outlined" sx={{ color: '#ff8c00', borderColor: '#ff8c00', '&:hover': { backgroundColor: 'rgba(255,140,0,0.1)', borderColor: '#ff8c00' } }}>
                                Odjava
                            </Button>
                        </Box>
                    ) : (
                        <Button component={Link} to="/login" variant="contained" sx={{ backgroundColor: '#ff8c00', '&:hover': { backgroundColor: '#e07b00' } }}>
                            Prijava
                        </Button>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;