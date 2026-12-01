import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/AxiosClient';
import {
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    IconButton
} from '@mui/material';

const NoviUpisPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [stavke, setStavke] = useState([]);

    const korpaKljuc = currentUser ? `korpa_stavke_${currentUser.username}` : 'korpa_stavke_gost';

    // 1. Učitavanje stavki iz localStorage čim se stranica otvori ili se PROMENI KORISNIK
useEffect(() => {
        const ucitajKorpu = () => {
            // Ponovo računamo ključ unutar funkcije da bismo bili sigurni da imamo svežu vrednost
            const aktuelniKljuc = currentUser ? `korpa_stavke_${currentUser.username}` : 'korpa_stavke_gost';
            
            const sacuvaneStavke = JSON.parse(localStorage.getItem(aktuelniKljuc)) || [];
            console.log(`Stranica Korpe je učitala stavke za korisnika [${currentUser?.username || 'gost'}]:`, sacuvaneStavke);
            setStavke(sacuvaneStavke);
        };

        // Učitaj odmah
        ucitajKorpu();

        // Osluškujemo događaje
        window.addEventListener('storage', ucitajKorpu);
        window.addEventListener('korpaOsvezena', ucitajKorpu);

        return () => {
            window.removeEventListener('storage', ucitajKorpu);
            window.removeEventListener('korpaOsvezena', ucitajKorpu);
        };
    }, [currentUser, korpaKljuc]); 

    // Brisanje pojedinačnog kursa iz korpe
    const handleObrisiStavku = (kursId) => {
        const filtriraneStavke = stavke.filter(s => Number(s.kursId) !== Number(kursId));
        setStavke(filtriraneStavke);
        localStorage.setItem(korpaKljuc, JSON.stringify(filtriraneStavke));        
        // Slanje custom događaja da Navbar odmah osveži brojač
        window.dispatchEvent(new Event('storage'));
    };

    // Slanje kompletnog upisa na bekand 
    const handleZavrsiKupovinu = async () => {
        if (!currentUser) {
            alert("Morate biti prijavljeni da biste izvršili upis.");
            navigate('/login');
            return;
        }

        const noviUpis = {
            studentId: currentUser.id || currentUser.studentId,
            datumUpisa: new Date().toISOString().split('T')[0], // YYYY-MM-DD
            
            // Stavke se mapiraju tako da odgovaraju klasi StavkaUpisaDto na bekendu
            stavke: stavke.map(s => ({
                terminKursaId: Number(s.terminKursaId) 
            }))
        };

        try {
            console.log("ŠALJEMO STRUKTURU NA BEKAND:", noviUpis);
            
            await axiosClient.post('/upisi', noviUpis);
            
            alert("Uspešno ste potvrdili upis! Podaci su sačuvani u bazi.");
            
            // Čišćenje korpe tek NAKON što bekand potvrdi uspešno čuvanje (200 OK)
            localStorage.removeItem(korpaKljuc);
            setStavke([]);
            window.dispatchEvent(new Event('storage')); // Osvežava Navbar brojač
            
            navigate('/');
        } catch (error) {
            console.error("Greška pri slanju upisa:", error);
            
            // Ako bekand baci grešku (npr. "Grupa za kurs je već popunjena!"), prikazaće se tačna poruka ovde
            if (error.response && error.response.data) {
                alert(`Greška pri upisu: ${error.response.data}`);
            } else {
                alert("Došlo je do greške prilikom čuvanja upisa na serveru.");
            }
        }
    };
    
    if (stavke.length === 0) {
        return (
            <Box sx={{ p: 5, textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <Typography variant="h5" color="textSecondary" gutterBottom sx={{ fontWeight: 600 }}>
                    Vaša korpa je trenutno prazna. 🛒
                </Typography>
                <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
                    Dodajte kurseve sa početne stranice ili preko detalja kursa.
                </Typography>
                <Button variant="contained" sx={{ backgroundColor: '#2c3e50', '&:hover': { backgroundColor: '#34495e' } }} onClick={() => navigate('/')}>
                    Nazad na izbor kurseva
                </Button>
            </Box>
        );
    }

    // Ako ima stavki, renderuj tabelu
    return (
        <Box sx={{ padding: '40px 20px', maxWidth: '900px', margin: '0 auto', minHeight: '80vh' }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: '#2c3e50', textAlign: 'center' }}>
                📝 Pregled upisnog lista
            </Typography>

            <TableContainer component={Paper} elevation={4} sx={{ borderRadius: '16px', overflow: 'hidden', mb: 4 }}>
                <Table>
                    <TableHead sx={{ backgroundColor: '#f8f9fa' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', color: '#2c3e50' }}>Kurs</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: '#2c3e50' }}>Početak kursa</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: '#2c3e50' }}>Profesor</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', color: '#2c3e50' }}>Ukloni</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {stavke.map((stavka) => (
                            <TableRow key={stavka.kursId} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell sx={{ fontWeight: 500 }}>{stavka.kursNaziv}</TableCell>
                                <TableCell>{stavka.datumPocetka}</TableCell>
                                <TableCell sx={{ color: '#555' }}>{stavka.profesorImePrezime}</TableCell>
                                <TableCell align="center">
                                    <IconButton color="error" onClick={() => handleObrisiStavku(stavka.kursId)}>
                                        ❌
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                <Button variant="outlined" sx={{ color: '#2c3e50', borderColor: '#2c3e50', fontWeight: 600 }} onClick={() => navigate('/')}>
                    ➕ Dodaj još kurseva
                </Button>
                <Button 
                    variant="contained" 
                    size="large"
                    onClick={handleZavrsiKupovinu}
                    sx={{ 
                        backgroundColor: '#2ecc71', 
                        color: 'white', 
                        fontWeight: 'bold',
                        padding: '12px 35px',
                        borderRadius: '30px',
                        boxShadow: '0 4px 12px rgba(46, 204, 113, 0.2)',
                        '&:hover': { backgroundColor: '#27ae60' }
                    }}
                >
                    Završi upis 💳
                </Button>
            </Box>
        </Box>
    );
};

export default NoviUpisPage;