import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import kursService from '../services/kursService';
import axiosClient from '../api/AxiosClient'; 
import '../css/JezikDetaljiPage.css';

import { 
    Box, 
    Typography, 
    Grid, 
    Card, 
    CardContent, 
    CardActions, 
    Button, 
    FormControl, 
    InputLabel, 
    Select, 
    MenuItem 
} from '@mui/material';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import SchoolIcon from '@mui/icons-material/School';

const JezikDetaljiPage = () => {
    const { jezikId } = useParams(); 
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [kursevi, setKursevi] = useState([]);
    const [termini, setTermini] = useState([]); 
    const [izabraniTermini, setIzabraniTermini] = useState({}); 
    const [loading, setLoading] = useState(true);

    const isStudent = currentUser && (currentUser.role === 'STUDENT' || currentUser.uloga === 'STUDENT');
    const isProfesor = currentUser && (currentUser.role === 'PROFESOR' || currentUser.uloga === 'PROFESOR' || currentUser.role === 'ADMIN');

    const korpaKljuc = currentUser ? `korpa_stavke_${currentUser.username}` : 'korpa_stavke_gost';

    const informacijeOJeziicma = {
        1: { 
            naziv: "Engleski jezik", 
            opis: "Engleski jezik je globalni alat savremenog poslovanja, tehnologije i međunarodne komunikacije. Naši programi su pažljivo strukturirani tako da vas u najkraćem roku oslobode u govoru, usavrše vaš poslovni vokabular i pruže vam stabilnu osnovu za polaganje međunarodno priznatih sertifikata." 
        },
        4: { 
            naziv: "Nemački jezik", 
            opis: "Nemački jezik je najrasprostranjeniji maternji jezik na teritoriji Evropske unije i ključni stub evropske ekonomije. Bilo da planirate karijeru u inostranstvu, saradnju sa DACH regionom ili nastavak školovanja, naši kursevi nude intenzivan rad na gramatici i konverzaciji." 
        },
        5: { 
            naziv: "Španski jezik", 
            opis: "Španski jezik je drugi najgovoreniji jezik na svetu i prozor u bogatu kulturu, umetnost i tradiciju preko dvadeset zemalja. Kroz interaktivne lekcije, analizu autentičnih materijala i stalni razgovor, brzo ćete ovladati melodičnošću i praktičnom upotrebom ovog prelepog jezika." 
        },
        3: { 
            naziv: "Ruski jezik", 
            opis: "Uživajte u melodiji i bogatstvu ruskog jezika, koji predstavlja most ka jednoj od najvećih svetskih književnosti i kultura. Kurs se fokusira na savremeni vokabular, pravilnu fonetiku i razbijanje jezičke barijere kroz simulacije realnih situacija iz svakodnevnog i poslovnog života." 
        },
        2: { 
            naziv: "Francuski jezik", 
            opis: "Francuski jezik je zvanični jezik diplomatije, visoke mode, kulinarstva i globalnih institucija. Naš program kombinuje tradicionalni pristup savladavanju prepoznatljive gramatike sa modernim konverzacijskim metodama, pripremajući vas za samouveren nastup u svakom okruženju." 
        }
    };

    const trenutniJezik = informacijeOJeziicma[Number(jezikId)] || { 
        naziv: "Pretraga kurseva", 
        opis: "Pregledajte trenutno aktivne termine i nivoe za odabrani jezički program." 
    };

    useEffect(() => {
        const ucitajPodatke = async () => {
            try {
                const sviKursevi = await kursService.getAllKursevi();
                const filtriraniKursevi = sviKursevi.filter(k => Number(k.jezikId) === Number(jezikId));
                setKursevi(filtriraniKursevi);

                try {
                    const terminiRes = await axiosClient.get('/termini-kurseva'); 
                    setTermini(terminiRes.data);
                } catch (termErr) {
                    console.error("Greška pri povlačenju termina:", termErr);
                    setTermini([]); 
                }
                
                setLoading(false);
            } catch (err) {
                console.error("Greška pri učitavanju podataka za jezik:", err);
                setLoading(false);
            }
        };

        ucitajPodatke();
    }, [jezikId]);

    const handleTerminChange = (kursId, terminId) => {
        setIzabraniTermini(prev => ({ ...prev, [kursId]: terminId }));
    };

    const handleDodajUStavke = (kurs) => {
        if (!currentUser) {
            alert(`Da biste upisali kurs "${kurs.naziv}", morate biti prijavljeni na sistem!`);
            navigate('/login');
            return;
        }

        if (!isStudent) {
            alert('Greška: Samo studenti mogu da vrše upis kurseva!');
            return;
        }

        const terminId = izabraniTermini[kurs.id];
        if (!terminId) {
            alert('Molimo vas da izaberete slobodan termin pre dodavanja kursa u upisni list.');
            return;
        }

        const nadjeniTermin = termini.find(t => t.id === parseInt(terminId));
        
        const postojeceStavke = JSON.parse(localStorage.getItem(korpaKljuc)) || [];

        const vecPostoji = postojeceStavke.find(s => s.terminKursaId === nadjeniTermin.id);
        if (vecPostoji) {
            alert('Ovaj termin kursa se već nalazi u vašem upisnom listu!');
            return;
        }

        const novaStavka = {
            kursId: parseInt(kurs.id),
            terminKursaId: nadjeniTermin.id,
            kursNaziv: kurs.naziv,
            datumPocetka: nadjeniTermin.datumPocetka,
            profesorImePrezime: nadjeniTermin.imePrezimeProfesora || "Neraspoređen"
        };

        postojeceStavke.push(novaStavka);
        
        localStorage.setItem(korpaKljuc, JSON.stringify(postojeceStavke));
        window.dispatchEvent(new Event('storage'));
        window.dispatchEvent(new Event('korpaOsvezena'));

        alert(`Uspešno dodato! Termin: ${novaStavka.datumPocetka} je dodat u upisni list.`);
        
        if (window.confirm('Želite li da otvorite vaš upisni list (korpu) i potvrdite upis?')) {
            navigate('/novi-upis');
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <Typography variant="h6" color="text.secondary">Učitavanje programa i slobodnih termina...</Typography>
            </Box>
        );
    }

    return (
        <Box className="jezik-detalji-container" sx={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh' }}>
            <Button 
                variant="outlined" 
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/')} 
                sx={{ 
                    borderColor: '#cbd5e1', 
                    color: '#475569', 
                    borderRadius: '8px', 
                    mb: 4, 
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': { backgroundColor: '#f8fafc', borderColor: '#94a3b8' } 
                }}
            >
                Nazad na jezike
            </Button>

            <Box sx={{ 
                background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)', 
                padding: { xs: '30px', md: '50px' }, 
                borderRadius: '16px', 
                color: '#ffffff',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                marginBottom: '40px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <Typography variant="h3" sx={{ fontWeight: 800, marginBottom: '20px', letterSpacing: '-0.5px' }}>
                    {trenutniJezik.naziv}
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1.15rem', lineHeight: '1.8', color: '#cbd5e1', maxWidth: '800px' }}>
                    {trenutniJezik.opis}
                </Typography>
            </Box>

            <Typography variant="h5" sx={{ marginBottom: '24px', fontWeight: 700, color: '#1e293b', letterSpacing: '-0.5px' }}>
                Dostupni nivoi i kursevi
            </Typography>

            {kursevi.length === 0 ? (
                <Box sx={{ p: 4, textAlign: 'center', bgcolor: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
                    <Typography sx={{ fontStyle: 'italic', color: '#64748b' }}>
                        Trenutno nema aktivnih kurseva za izabrani jezik. Pogledajte ponudu za neki drugi program.
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={4}>
                    {kursevi.map((kurs) => {
                        let finalImageUrl = "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80"; 

                        return (
                            <Grid item xs={12} sm={6} md={4} key={kurs.id}>
                                <Card className="arrangement-card" sx={{ display: 'flex', flexDirection: 'column', height: '100%', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                                    <Box sx={{ position: 'relative', height: '180px' }}>
                                        <img 
                                            src={finalImageUrl} 
                                            alt={kurs.naziv} 
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </Box>
                                    
                                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 2, minHeight: '56px', display: 'flex', alignItems: 'center' }}>
                                            {kurs.naziv}
                                        </Typography>
                                        
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5, color: '#64748b' }}>
                                            <AccessTimeIcon sx={{ fontSize: 18 }} />
                                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                Trajanje: {kurs.trajanjeUNedeljama || kurs.trajanjeNedelja} nedelja
                                            </Typography>
                                        </Box>

                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, color: '#0f172a' }}>
                                            <LocalAtmIcon sx={{ fontSize: 18, color: '#059669' }} />
                                            <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                                {(kurs.cena ?? 0).toLocaleString()} RSD
                                            </Typography>
                                        </Box>

                                        {!isProfesor && (
                                            <FormControl fullWidth size="small" sx={{ marginTop: 'auto' }}>
                                                <InputLabel id={`select-termin-label-${kurs.id}`}>Izaberite termin nastave</InputLabel>
                                                <Select
                                                    labelId={`select-termin-label-${kurs.id}`}
                                                    id={`select-termin-${kurs.id}`}
                                                    value={izabraniTermini[kurs.id] || ''}
                                                    label="Izaberite termin nastave"
                                                    onChange={(e) => handleTerminChange(kurs.id, e.target.value)}
                                                    sx={{ borderRadius: '8px' }}
                                                >
                                                    <MenuItem value=""><em>-- Odaberite datum i profesora --</em></MenuItem>
                                                    {termini
                                                        .filter(t => Number(t.kursId) === Number(kurs.id)) 
                                                        .filter(t => {
                                                                    const danas = new Date().toISOString().split('T')[0]; // Dobijamo trenutni datum kao "YYYY-MM-DD"
                                                                    return t.datumPocetka >= danas; // Zadržavamo samo današnje i buduće termine
                                                                })
                                                        .map(t => (
                                                            <MenuItem key={t.id} value={t.id}>
                                                                📅 {t.datumPocetka} ({t.imePrezimeProfesora || 'Zamenik'})
                                                            </MenuItem>
                                                        ))
                                                    }
                                                </Select>
                                            </FormControl>
                                        )}

                                        {isProfesor && (
                                            <Box sx={{ mt: 2, p: 2, bgcolor: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #475569', display: 'flex', gap: 1 }}>
                                                <SchoolIcon sx={{ fontSize: 18, color: '#475569', mt: 0.2 }} />
                                                <Typography variant="body2" sx={{ color: '#475569', fontSize: '0.85rem', lineHeight: '1.4' }}>
                                                    Pregledate kurseve kao profesor. Upravljanje je dostupno na administratorskom panelu.
                                                </Typography>
                                            </Box>
                                        )}
                                    </CardContent>

                                    {!isProfesor && (
                                        <CardActions sx={{ padding: '0 24px 24px' }}>
                                            <Button 
                                                variant="contained" 
                                                fullWidth
                                                onClick={() => handleDodajUStavke(kurs)}
                                                sx={{ 
                                                    backgroundColor: '#2563eb',
                                                    color: '#fff',
                                                    textTransform: 'none',
                                                    fontWeight: 600,
                                                    borderRadius: '8px',
                                                    padding: '10px',
                                                    boxShadow: 'none',
                                                    '&:hover': { backgroundColor: '#1d4ed8', boxShadow: 'none' }
                                                }}
                                            >
                                                🛒 Upiši se odmah
                                            </Button>
                                        </CardActions>
                                    )}
                                </Card>
                            </Grid>
                        );
                    })}
                </Grid>
            )}
        </Box>
    );
};

export default JezikDetaljiPage;