import React, { useState, useEffect } from 'react';
import axiosClient from '../api/AxiosClient';
import { 
    Box, 
    Typography, 
    Accordion, 
    AccordionSummary, 
    AccordionDetails, 
    List, 
    ListItem, 
    ListItemText, 
    TextField, 
    Button, 
    MenuItem, 
    Grid, 
    Paper, 
    Divider,
    ListItemIcon,
    Card,
    CardContent,
    FormControlLabel,
    Checkbox
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const ProfesorDashboardPage = () => {
    const [grupe, setGrupe] = useState([]);
    const [kursevi, setKursevi] = useState([]);
    const [profesori, setProfesori] = useState([]);
    
    const inicijalniKurs = { id: null, naziv: '', cena: '', trajanjeNedelja: '', maksPolaznika: '', online: true, jezikId: '' };
    const [noviKurs, setNoviKurs] = useState(inicijalniKurs);
    const [isEditing, setIsEditing] = useState(false); 
    const [noviTermin, setNoviTermin] = useState({ datumPocetka: '', kursId: '', profesorId: '' });

    useEffect(() => {
        ucitajSvePodatke();
    }, []);

    const ucitajSvePodatke = async () => {
        try {
            const grupeRes = await axiosClient.get('/termini-kurseva/pregled-grupa');
            setGrupe(grupeRes.data);
            const kurseviRes = await axiosClient.get('/kursevi');
            setKursevi(kurseviRes.data);
            
            try {
                const profesoriRes = await axiosClient.get('/profesori');
                setProfesori(profesoriRes.data);
            } catch (profErr) {
                console.error("Greška pri učitavanju profesora", profErr);
            }
        } catch (err) {
            console.error("Greška pri učitavanju administratorskih podataka", err);
        }
    };

    const grupisaniKursevi = grupe.reduce((acc, trenutniTermin) => {
        const kljuc = trenutniTermin.nazivKursa;
        if (!acc[kljuc]) {
            acc[kljuc] = [];
        }
        acc[kljuc].push(trenutniTermin);
        return acc;
    }, {});

    const handleSpremiKurs = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                // ⚠️ НАПОМЕНА: Ако добијеш опет 405, замени .put са .post или .patch у зависности од бекенда!
                await axiosClient.put(`/kursevi/${noviKurs.id}`, noviKurs);
                alert("Kurs uspešno ažuriran!");
            } else {
                await axiosClient.post('/kursevi', noviKurs);
                alert("Kurs uspešno kreiran!");
            }
            setNoviKurs(inicijalniKurs);
            setIsEditing(false);
            ucitajSvePodatke(); 
        } catch (err) {
            alert(err.response?.data?.message || "Greška pri čuvanju kursa.");
        }
    };

    const pokreniIzmenuKursa = (kursNaziv) => {
        const izabraniKursGrupa = grupe.find(g => g.nazivKursa === kursNaziv);
        const originalniKurs = kursevi.find(k => k.naziv === kursNaziv || k.id === izabraniKursGrupa?.kursId);

        if (originalniKurs) {
            setNoviKurs({
                id: originalniKurs.id,
                naziv: originalniKurs.naziv,
                cena: originalniKurs.cena,
                trajanjeNedelja: originalniKurs.trajanjeNedelja,
                maksPolaznika: originalniKurs.maksPolaznika,
                online: originalniKurs.online,
                jezikId: originalniKurs.jezikId || ''
            });
            setIsEditing(true);
            window.scrollTo({ top: 0, behavior: 'smooth' }); 
        } else {
            alert("Podaci o izabranom kursu nisu dostupni у систему.");
        }
    };

    const handleObrisiKurs = async (kursNaziv) => {
        const izabraniKursGrupa = grupe.find(g => g.nazivKursa === kursNaziv);
        const originalniKurs = kursevi.find(k => k.naziv === kursNaziv || k.id === izabraniKursGrupa?.kursId);

        if (!originalniKurs) {
            alert("Nemoguće pronaći ID kursa za brisanje.");
            return;
        }

        if (window.confirm(`Da li ste sigurni da želite da obrišete kurs "${kursNaziv}"? Ovo će ukloniti kurs iz svih istorija i uplatnih stavki studenata.`)) {
            try {
                await axiosClient.delete(`/kursevi/${originalniKurs.id}`);
                alert("Kurs uspešno obrisan i očišćen iz baze podataka!");
                if (isEditing && noviKurs.id === originalniKurs.id) {
                    setNoviKurs(inicijalniKurs);
                    setIsEditing(false);
                }
                ucitajSvePodatke();
            } catch (err) {
                alert(err.response?.data?.message || "Greška pri brisanju kursa. Proverite da li je u toku.");
            }
        }
    };

    const handleKreirajTermin = async (e) => {
        e.preventDefault();
        try {
            await axiosClient.post('/termini-kurseva', noviTermin);
            alert("Termin uspešno dodat!");
            setNoviTermin({ datumPocetka: '', kursId: '', profesorId: '' });
            ucitajSvePodatke(); 
        } catch (err) {
            const porukaGreske = err.response?.data?.message || "Greška pri dodavanju termina.";
            alert(porukaGreske);
        }
    };

    return (
        <Box sx={{ p: { xs: 2, md: 5 }, backgroundColor: '#f8fafc', minHeight: '100vh', maxWidth: '1250px', margin: '0 auto' }}>
            
            {/* NASLOV PANELA */}
            <Box sx={{ mb: 5, borderBottom: '2px solid #e2e8f0', pb: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', letterSpacing: '-0.5px' }}>
                    👨‍🏫 Profesorski & Admin Panel
                </Typography>
                <Typography variant="body1" color="textSecondary">
                    Grupisani pregled nastave, brisanje, ažuriranje i kreiranje novih entiteta škole.
                </Typography>
            </Box>

            <Grid container spacing={4}>
                
                {/* LEVA STRANA: KATALOG */}
                <Grid item xs={12} md={6}>
                    <Typography variant="h5" sx={{ mb: 3, fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 1 }}>
                        <SchoolIcon color="primary" /> Katalog aktivnih kurseva
                    </Typography>
                    
                    {Object.keys(grupisaniKursevi).length === 0 ? (
                        <Paper sx={{ p: 3, textAlign: 'center', color: '#64748b', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
                            Trenutno nema aktivnih kurseva i raspoređenih termina.
                        </Paper>
                    ) : (
                        Object.keys(grupisaniKursevi).map(nazivKursa => (
                            <Accordion 
                                key={nazivKursa} 
                                sx={{ 
                                    mb: 2, 
                                    borderRadius: '12px !important', 
                                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                                    border: '1px solid #e2e8f0',
                                    '&:before': { display: 'none' },
                                    overflow: 'hidden'
                                }}
                            >
                                {/* РЕШЕН ХИДРАТАЦИОНИ ПРОБЛЕМ: Избачен је IconButton из Summary дела */}
                                <AccordionSummary 
                                    expandIcon={<ExpandMoreIcon sx={{ color: '#ff8c00', fontSize: '1.8rem' }} />}
                                    sx={{ backgroundColor: '#ffffff', px: 3, py: 1.5 }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Box sx={{ p: 1, backgroundColor: '#fff3e0', borderRadius: '8px', display: 'flex' }}>
                                            <SchoolIcon sx={{ color: '#ff8c00' }} />
                                        </Box>
                                        <Box>
                                            <Typography sx={{ fontWeight: 800, color: '#1e293b', fontSize: '1.1rem' }}>
                                                {nazivKursa}
                                            </Typography>
                                            <Typography variant="body2" color="textSecondary">
                                                Ukupno termina: <strong>{grupisaniKursevi[nazivKursa].length}</strong>
                                            </Typography>
                                        </Box>
                                    </Box>
                                </AccordionSummary>
                                
                                <AccordionDetails sx={{ backgroundColor: '#f8fafc', p: 3, borderTop: '1px solid #e2e8f0' }}>
                                    
                                    {/* УПРАВЉАЊЕ КУРСОМ: Дугмићи су сада овде, потпуно безбедни од HTML грешака */}
                                    <Box sx={{ display: 'flex', gap: 2, mb: 3, backgroundColor: '#ffffff', p: 1.5, borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                        <Button 
                                            size="small" 
                                            variant="outlined" 
                                            startIcon={<EditIcon />} 
                                            onClick={() => pokreniIzmenuKursa(nazivKursa)}
                                        >
                                            Izmeni podatke kursa
                                        </Button>
                                        <Button 
                                            size="small" 
                                            variant="outlined" 
                                            color="error" 
                                            startIcon={<DeleteIcon />} 
                                            onClick={() => handleObrisiKurs(nazivKursa)}
                                        >
                                            Obriši kurs
                                        </Button>
                                    </Box>

                                    <Typography variant="subtitle2" sx={{ mb: 2, textTransform: 'uppercase', color: '#64748b', fontWeight: 700, letterSpacing: '0.5px' }}>
                                        Aktivne grupe / rokovi za ovaj kurs:
                                    </Typography>

                                    {grupisaniKursevi[nazivKursa].map((termin) => (
                                        <Card key={termin.terminId} sx={{ mb: 2, borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: 'none' }}>
                                            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#334155' }}>
                                                        <CalendarTodayIcon sx={{ fontSize: 16, color: '#64748b' }} />
                                                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                                            Termin od: {termin.datumPocetka}
                                                        </Typography>
                                                    </Box>
                                                    
                                                    <Box sx={{ 
                                                        backgroundColor: termin.trenutnoPolaznika >= termin.maksPolaznika ? '#fee2e2' : '#e0f2fe',
                                                        color: termin.trenutnoPolaznika >= termin.maksPolaznika ? '#991b1b' : '#0369a1',
                                                        px: 1.5, py: 0.3, borderRadius: '12px', fontWeight: 700, fontSize: '0.75rem'
                                                    }}>
                                                        Popunjenost: {termin.trenutnoPolaznika} / {termin.maksPolaznika}
                                                    </Box>
                                                </Box>

                                                <Typography variant="body2" sx={{ color: '#ff8c00', fontWeight: 600, mb: 1.5 }}>
                                                    👨‍🏫 Profesor: <span style={{ color: '#475569', fontWeight: 700 }}>{termin.profesorImePrezime}</span>
                                                </Typography>

                                                <Divider sx={{ my: 1 }} />

                                                <Typography variant="caption" sx={{ fontWeight: 700, color: '#94a3b8', display: 'block', mt: 1 }}>
                                                    Upisani studenti u ovoj grupi:
                                                </Typography>

                                                <List dense sx={{ pt: 0.5 }}>
                                                    {termin.studenti.length === 0 ? (
                                                        <Typography variant="body2" sx={{ fontStyle: 'italic', color: '#94a3b8', pl: 1 }}>
                                                            Nema upisanih studenata za ovu grupu.
                                                        </Typography>
                                                    ) : (
                                                        termin.studenti.map((student, idx) => (
                                                            <ListItem key={idx} sx={{ py: 0.2, px: 1, backgroundColor: '#f1f5f9', borderRadius: '4px', mb: 0.5 }}>
                                                                <ListItemIcon sx={{ minWidth: 24 }}><PersonIcon sx={{ fontSize: 15, color: '#64748b' }} /></ListItemIcon>
                                                                <ListItemText primary={student} primaryTypographyProps={{ style: { fontSize: '0.85rem', fontWeight: 500 } }} />
                                                            </ListItem>
                                                        ))
                                                    )}
                                                </List>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </AccordionDetails>
                            </Accordion>
                        ))
                    )}
                </Grid>

                {/* DESNA STRANA: FORME */}
                <Grid item xs={12} md={6}>
                    
                    {/* FORMA ZA KURS */}
                    <Paper sx={{ p: 4, mb: 4, borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }} elevation={0}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 1 }}>
                            {isEditing ? "📝 Izmeni i Ažuriraj Kurs" : "✨ Dodaj Novi Kurs"}
                        </Typography>
                        <form onSubmit={handleSpremiKurs}>
                            <TextField fullWidth size="small" label="Naziv kursa" sx={{ mb: 2 }} value={noviKurs.naziv} onChange={e => setNoviKurs({...noviKurs, naziv: e.target.value})} required />
                            <Grid container spacing={2} sx={{ mb: 2 }}>
                                <Grid item xs={6}>
                                    <TextField fullWidth size="small" type="number" label="Cena (RSD)" value={noviKurs.cena} onChange={e => setNoviKurs({...noviKurs, cena: e.target.value})} required />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField fullWidth size="small" type="number" label="Trajanje (nedelje)" value={noviKurs.trajanjeNedelja} onChange={e => setNoviKurs({...noviKurs, trajanjeNedelja: e.target.value})} required />
                                </Grid>
                            </Grid>
                            <TextField fullWidth size="small" type="number" label="Maksimalno polaznika" sx={{ mb: 2 }} value={noviKurs.maksPolaznika} onChange={e => setNoviKurs({...noviKurs, maksPolaznika: e.target.value})} required />
                            
                            <Box sx={{ mb: 2, pl: 0.5 }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox 
                                            checked={noviKurs.online} 
                                            onChange={e => setNoviKurs({...noviKurs, online: e.target.checked})}
                                            color="primary"
                                        />
                                    }
                                    label="Kurs se održava isključivo Online"
                                />
                            </Box>
                            
                            <TextField fullWidth size="small" select label="Izaberi jezik kursa" sx={{ mb: 3 }} value={noviKurs.jezikId} onChange={e => setNoviKurs({...noviKurs, jezikId: e.target.value})} required>
                                <MenuItem value={1}>Engleski</MenuItem>
                                <MenuItem value={2}>Francuski</MenuItem>
                                <MenuItem value={3}>Ruski</MenuItem>
                                <MenuItem value={4}>Nemački</MenuItem>
                                <MenuItem value={5}>Španski</MenuItem>
                            </TextField>
                            
                            <Grid container spacing={2}>
                                {isEditing && (
                                    <Grid item xs={5}>
                                        <Button 
                                            fullWidth 
                                            variant="outlined" 
                                            color="inherit" 
                                            onClick={() => { setNoviKurs(inicijalniKurs); setIsEditing(false); }}
                                            sx={{ py: 1.2, fontWeight: 600, borderRadius: '8px' }}
                                        >
                                            Otkaži
                                        </Button>
                                    </Grid>
                                )}
                                <Grid item xs={isEditing ? 7 : 12}>
                                    <Button type="submit" variant="contained" fullWidth sx={{ py: 1.2, fontWeight: 600, backgroundColor: isEditing ? '#3b82f6' : '#2c3e50', borderRadius: '8px', '&:hover': { backgroundColor: isEditing ? '#2563eb' : '#1a252f' } }}>
                                        {isEditing ? "Sačuvaj izmene" : "Kreiraj Kurs"}
                                    </Button>
                                </Grid>
                            </Grid>
                        </form>
                    </Paper>

                    {/* FORMA ZA NOVI TERMIN */}
                    <Paper sx={{ p: 4, borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }} elevation={0}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CalendarTodayIcon color="secondary" /> Otvori Novi Termin za Kurs
                        </Typography>
                        <form onSubmit={handleKreirajTermin}>
                            
                            {/* РЕШЕНО ПРЕКЛАПАЊЕ ТЕКСТА: Експлицитан наслов изнад инпута, избрисан збуњујући лабел из самог датума */}
                            <Box sx={{ mb: 2 }}>
                                <Typography variant="body2" sx={{ mb: 0.5, fontWeight: 600, color: '#475569' }}>
                                    Datum početka kursa:
                                </Typography>
                                <TextField 
                                    fullWidth 
                                    size="small" 
                                    type="date" 
                                    InputLabelProps={{ shrink: true }}
                                    value={noviTermin.datumPocetka} 
                                    onChange={e => setNoviTermin({...noviTermin, datumPocetka: e.target.value})} 
                                    required 
                                />
                            </Box>
                            
                            <TextField fullWidth size="small" select label="Izaberi Kurs" sx={{ mb: 2 }} value={noviTermin.kursId} onChange={e => setNoviTermin({...noviTermin, kursId: e.target.value})} required>
                                {kursevi.map(k => (
                                    <MenuItem key={k.id} value={k.id}>{k.naziv}</MenuItem>
                                ))}
                            </TextField>

                            <TextField fullWidth size="small" select label="Izaberi Profesora" sx={{ mb: 3 }} value={noviTermin.profesorId} onChange={e => setNoviTermin({...noviTermin, profesorId: e.target.value})} required>
                                {profesori.length === 0 ? (
                                    <MenuItem disabled>Učitavanje profesora...</MenuItem>
                                ) : (
                                    profesori.map(p => (
                                        <MenuItem key={p.id} value={p.id}>
                                            {p.ime} {p.prezime}
                                        </MenuItem>
                                    ))
                                )}
                            </TextField>
                            
                            <Button type="submit" variant="contained" fullWidth sx={{ py: 1.2, fontWeight: 600, backgroundColor: '#ff8c00', borderRadius: '8px', '&:hover': { backgroundColor: '#e07b00' } }}>
                                Otvori novi Termin
                            </Button>
                        </form>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ProfesorDashboardPage;