import React, { useEffect, useState, useMemo } from "react";
import axiosClient from "../api/AxiosClient";
import { useSearchParams, useNavigate } from 'react-router-dom';

import {
    Box,
    Typography,
    Button,
    Grid,
    Card,
    CardMedia,
    CardContent,
    CardActions,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextField,
    RadioGroup,
    FormControlLabel,
    Radio,
    Divider,
    Chip,
    Paper,
    InputAdornment
} from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TranslateIcon from '@mui/icons-material/Translate';

import "../css/KurseviPage.css"; 

const safeNumber = (value) => {
    if (value === null || value === undefined || value === "") return 0;
    const num = Number(value);
    if (Number.isNaN(num)) return 0;
    return num;
};

const getFallbackImage = (jezikId, nazivKursa) => {
    const naziv = nazivKursa.toLowerCase();
    
    if (naziv.includes("engleski") || jezikId === 1) {
        return "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"; 
    }
    if (naziv.includes("francuski") || jezikId === 2) {
        return "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"; 
    }
    if (naziv.includes("nemački") || naziv.includes("nemacki") || jezikId === 3) {
        return "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80"; 
    }
    if (naziv.includes("italijanski") || jezikId === 4) {
        return "https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?auto=format&fit=crop&w=600&q=80"; 
    }
    if (naziv.includes("španski") || naziv.includes("spanski") || jezikId === 5) {
        return "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=600&q=80"; 
    
    // Opšta  slika 
    return "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80";
};
}

export default function KurseviPage() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const [rows, setRows] = useState([]);
    const [jezici, setJezici] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedJezikId, setSelectedJezikId] = useState(() => {
        const jezikIdFromUrl = Number(searchParams.get('jezikId'));
        return jezikIdFromUrl > 0 ? jezikIdFromUrl : '';
    });
    
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('none');

    useEffect(() => {
        axiosClient.get('/jezici') 
            .then(res => {
                setJezici(Array.isArray(res.data) ? res.data : []);
            })
            .catch(err => console.error("Greška pri dohvatanju jezika:", err));
    }, []);

    const handleJezikChange = (event) => {
        const newJezikId = event.target.value;
        setSelectedJezikId(newJezikId);
        if (newJezikId) {
            setSearchParams(prev => {
                prev.set('jezikId', newJezikId);
                return prev;
            });
        } else {
            setSearchParams(prev => {
                prev.delete('jezikId');
                return prev;
            });
        }
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleSortChange = (event) => {
        setSortBy(event.target.value);
    };

    const handleViewDetails = (id) => {
        navigate(`/kursevi/${id}`);
    };

    const filteredAndSortedKursevi = useMemo(() => {
        let currentKursevi = [...rows];

        if (selectedJezikId) {
            currentKursevi = currentKursevi.filter(kurs => kurs.jezikId === selectedJezikId);
        }

        if (searchTerm) {
            const lowerCaseSearchTerm = searchTerm.toLowerCase();
            currentKursevi = currentKursevi.filter(kurs =>
                kurs.naziv.toLowerCase().includes(lowerCaseSearchTerm) ||
                kurs.opis.toLowerCase().includes(lowerCaseSearchTerm)
            );
        }

        if (sortBy !== 'none') {
            currentKursevi.sort((a, b) => {
                if (sortBy === 'priceAsc') return a.cena - b.cena;
                if (sortBy === 'priceDesc') return b.cena - a.cena;
                return 0;
            });
        }

        return currentKursevi;
    }, [rows, selectedJezikId, searchTerm, sortBy]);

    useEffect(() => {
        setLoading(true);
        axiosClient
            .get(`/kursevi`)
            .then((res) => {
                const data = Array.isArray(res.data) ? res.data : [];

                const safe = data
                    .filter((x) => x && (x.id !== undefined && x.id !== null))
                    .map((x) => {
                        // Postavljanje pametne i atraktivne slike
                        let finalImageUrl = getFallbackImage(safeNumber(x.jezikId), x.naziv ?? "");
                        if (x.imageUrl && x.imageUrl !== "") {
                            finalImageUrl = `/photos/${x.imageUrl}`;
                        }

                        return {
                            id: x.id,
                            naziv: x.naziv ?? "Nepoznat kurs",
                            opis: x.opis ?? "",
                            imageUrl: finalImageUrl,
                            //nivo: x.nivo ?? "N/A", 
                            cena: safeNumber(x.cena),
                            trajanjeNedelja: safeNumber(x.trajanjeNedelja),
                            kapacitet: safeNumber(x.kapacitet),
                            jezikId: safeNumber(x.jezikId),
                        };
                    });

                setRows(safe);
            })
            .catch((e) => {
                console.error("Failed to fetch courses:", e);
                setError("Greška pri učitavanju kurseva. Proverite da li je API server pokrenut.");
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%', backgroundColor: '#f8fafc' }}>
            
            {/* 🎯 NOVO: MODERNA HERO SEKCIJA SA SLIKOM NA VRHU */}
            <Box className="hero-banner">
                <Box className="hero-overlay" />
                <Box className="hero-text-container">
                    <Typography variant="h2" className="hero-title">
                        Investirajte u svoje znanje
                    </Typography>
                    <Typography variant="h6" className="hero-subtitle">
                        Odaberite proverene kurseve stranih jezika prilagođene vašem tempu i ciljevima.
                    </Typography>
                </Box>
            </Box>

            {/* GLAVNI SADRŽAJ (Filteri + Kartice) */}
            <Box className="arrangements-page-wrapper" sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, flex: 1, width: '100%', gap: 4, pt: 4 }}>
                
                {/* LEVI MENI - FILTERI (Pretvoren u prelepu plutajuću karticu) */}
                <Paper className="filter-sidebar" elevation={0}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TranslateIcon color="primary" /> Filteri
                    </Typography>
                    <Divider sx={{ my: 2 }} />

                    <FormControl fullWidth size="small" sx={{ mb: 3 }}>
                        <InputLabel id="select-jezik-label">Izaberi Jezik</InputLabel>
                        <Select
                            labelId="select-jezik-label"
                            id="select-jezik"
                            value={selectedJezikId}
                            label="Izaberi Jezik"
                            onChange={handleJezikChange}
                            sx={{ borderRadius: '8px' }}
                        >
                            <MenuItem value=""><em>Svi jezici</em></MenuItem>
                            {jezici.map((j) => (
                                <MenuItem key={j.id} value={j.id}>{j.naziv || j.name}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <TextField
                        fullWidth
                        size="small"
                        label="Pretraži kurseve..."
                        variant="outlined"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: '#94a3b8' }} />
                                </InputAdornment>
                            ),
                        }}
                    />

                    <Divider sx={{ my: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b', mb: 1 }}>Sortiraj po ceni</Typography>
                    <FormControl component="fieldset" sx={{ mb: 1 }}>
                        <RadioGroup aria-label="sort-by" name="sort-by-group" value={sortBy} onChange={handleSortChange}>
                            <FormControlLabel value="none" control={<Radio size="small" />} label="Bez sortiranja" />
                            <FormControlLabel value="priceAsc" control={<Radio size="small" />} label="Cena (rastuće)" />
                            <FormControlLabel value="priceDesc" control={<Radio size="small" />} label="Cena (opadajuće)" />
                        </RadioGroup>
                    </FormControl>
                </Paper>

                {/* DESNI SADRŽAJ - KARTICE */}
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 3 }}>Dostupni programi učenja</Typography>

                    {loading ? (
                        <Typography sx={{ mt: 5, textAlign: 'center', color: '#64748b' }}>Učitavanje kurseva...</Typography>
                    ) : error ? (
                        <Typography color="error" sx={{ mt: 5, textAlign: 'center', fontWeight: 600 }}>{error}</Typography>
                    ) : filteredAndSortedKursevi.length === 0 ? (
                        <Typography sx={{ mt: 5, textAlign: 'center', color: '#64748b', fontStyle: 'italic' }}>
                            Nema dostupnih kurseva prema zadatim kriterijumima.
                        </Typography>
                    ) : (
                        <Grid container spacing={3}>
                            {filteredAndSortedKursevi.map((kurs) => (
                                <Grid item xs={12} sm={6} lg={4} key={kurs.id}>
                                    <Card className="arrangement-card">
                                        
                                        {/* POZICIJA ZA PROFI SLIKU */}
                                        <Box sx={{ position: 'relative' }}>
                                            <CardMedia
                                                component="img"
                                                image={kurs.imageUrl}
                                                alt={kurs.naziv}
                                                style={{ height: '200px', width: '100%', objectFit: 'cover' }}
                                            />
                                            {/* Mali profi bedž za status upisa */}
                                            <Chip 
                                                label={kurs.maksPolaznika <= 5 ? `Samo još ${kurs.maksPolaznika} mesta!` : "Upis u toku"} 
                                                size="small"
                                                sx={{ 
                                                    position: 'absolute', 
                                                    top: 12, 
                                                    right: 12, 
                                                    fontWeight: 700, 
                                                    fontSize: '0.75rem',
                                                    // Ako ima malo mesta svetliće crvenkasto, inače je lepa plava/zelena boja
                                                    backgroundColor: kurs.kapacitet <= 5 ? '#ef4444' : '#10b981', 
                                                    color: '#fff',
                                                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                                                }} 
                                            />
                                        </Box>

                                        <CardContent className="arrangement-card-content" sx={{ p: 3 }}>
                                            <Typography className="arrangement-card-title" variant="h6">
                                                {kurs.naziv}
                                            </Typography>
                                            
                                            {/* Trajanje kursa sa ikonicom */}
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2, color: '#64748b' }}>
                                                <AccessTimeIcon sx={{ fontSize: 16 }} />
                                                <Typography variant="body2">
                                                    Trajanje: {kurs.trajanjeNedelja} nedelja
                                                </Typography>
                                            </Box>

                                            <Typography variant="body2" sx={{ color: '#475569', mb: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '40px' }}>
                                                {kurs.opis || "Kompletan program sa fokusom na konverzaciju, gramatiku i vokabular uz sertifikovane mentore."}
                                            </Typography>
                                            
                                            <Box sx={{ mt: 'auto', pt: 1 }}>
                                                <Typography variant="caption" sx={{ color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>
                                                    Cena investicije
                                                </Typography>
                                                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1e293b' }}>
                                                    {kurs.cena.toLocaleString()} RSD
                                                </Typography>
                                            </Box>
                                        </CardContent>
                                        
                                        <CardActions sx={{ padding: '0 24px 24px' }}>
                                            <Button
                                                className="details-button"
                                                variant="contained"
                                                onClick={() => handleViewDetails(kurs.id)}
                                                fullWidth
                                                disableElevation
                                            >
                                                Saznaj više o kursu
                                            </Button>
                                        </CardActions>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    )}
                </Box>
            </Box>

            {/* MODERAN FOOTER */}
            <footer className="app-footer">
                <div className="app-footer-content">
                    <div className="footer-logo">LanguageSchool</div>
                    <div className="footer-info">
                        <p style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 500 }}>Naučite novi jezik već danas i otvorite vrata celom svetu.</p>
                        <p>Email: info@languageschool.rs &nbsp;|&nbsp; Telefon: +381 11 555-444</p>
                    </div>
                </div>
            </footer>

        </Box>
    );
}