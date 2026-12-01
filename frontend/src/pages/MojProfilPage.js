import React, { useState, useEffect } from 'react';
import axiosClient from '../api/AxiosClient';
import { useAuth } from '../context/AuthContext';
import { 
    Box, 
    Typography, 
    TextField, 
    Button, 
    Paper, 
    Grid, 
    Alert, 
    Divider,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    MenuItem
} from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LockIcon from '@mui/icons-material/Lock';
import CardMembershipIcon from '@mui/icons-material/CardMembership';
import BadgeIcon from '@mui/icons-material/Badge';

const MojProfilPage = () => {
    const { currentUser } = useAuth();
    
    // Podaci sa Spring Boot-a
    const [sviSertifikati, setSviSertifikati] = useState([]); 
    const [mojiSertifikati, setMojiSertifikati] = useState([]); 
    
    // Forme i poruke
    const [profil, setProfil] = useState({ ime: '', prezime: '', korisnickoIme: '' });
    const [lozinkaPodaci, setLozinkaPodaci] = useState({ novaLozinka: '', potvrdaLozinke: '' });
    const [izabraniSertifikatId, setIzabraniSertifikatId] = useState(''); 

    const [porukaProfil, setPorukaProfil] = useState({ tip: '', tekst: '' });
    const [porukaLozinka, setPorukaLozinka] = useState({ tip: '', tekst: '' });
    const [porukaSertifikat, setPorukaSertifikat] = useState({ tip: '', tekst: '' });

    useEffect(() => {
        if (currentUser?.id) {
            ucitajPodatkeProfila();
            ucitajSveSertifikate();
            ucitajMojeSertifikate();
        }
    }, [currentUser]);

    const ucitajPodatkeProfila = async () => {
        try {
            // Sređeno: Sklonjen dupli /api
            const res = await axiosClient.get(`/profesori/${currentUser.id}`);
            setProfil({
                ime: res.data.ime || '',
                prezime: res.data.prezime || '',
                korisnickoIme: res.data.korisnickoIme || ''
            });
        } catch (err) {
            console.error("Greška pri učitavanju profila", err);
        }
    };

    // Učitava sve sertifikate
    const ucitajSveSertifikate = async () => {
        try {
            
            const res = await axiosClient.get('/sertifikati');
            setSviSertifikati(res.data);
        } catch (err) {
            console.error("Greška pri učitavanju svih sertifikata", err);
        }
    };

    // Učitava sertifikate koje profesor poseduje
    const ucitajMojeSertifikate = async () => {
        try {
            const res = await axiosClient.get(`/profesori/${currentUser.id}/sertifikati`);
            setMojiSertifikati(res.data);
        } catch (err) {
            console.error("Greška pri učitavanju profesorovih sertifikata", err);
        }
    };

    // 1. UPDATE OSNOVNIH PODATAKA
    const handleOsveziProfil = async (e) => {
        e.preventDefault();
        setPorukaProfil({ tip: '', tekst: '' });
        try {
            await axiosClient.put(`/profesori/${currentUser.id}`, profil);
            setPorukaProfil({ tip: 'success', tekst: 'Podaci i korisničko ime su uspešno ažurirani!' });
        } catch (err) {
            const greska = err.response?.data || 'Korisničko ime je već zauzeto!';
            setPorukaProfil({ tip: 'error', tekst: typeof greska === 'string' ? greska : 'Greška pri ažuriranju.' });
        }
    };

    // 2. PROMENA LOZINKE
    const handlePromeniLozinku = async (e) => {
        e.preventDefault();
        setPorukaLozinka({ tip: '', tekst: '' });

        if (lozinkaPodaci.novaLozinka !== lozinkaPodaci.potvrdaLozinke) {
            setPorukaLozinka({ tip: 'error', tekst: 'Lozinke se ne podudaraju!' });
            return;
        }

        try {
            await axiosClient.put(`/profesori/${currentUser.id}/promena-lozinke`, {
                novaLozinka: lozinkaPodaci.novaLozinka
            });
            setPorukaLozinka({ tip: 'success', tekst: 'Lozinka je uspešno promenjena!' });
            setLozinkaPodaci({ novaLozinka: '', potvrdaLozinke: '' });
        } catch (err) {
            setPorukaLozinka({ tip: 'error', tekst: 'Greška pri promeni lozinke.' });
        }
    };

    // 3. DODAVANJE SELEKTOVANOG SERTIFIKATA SEBI
    const handleDodajSertifikatSebi = async (e) => {
        e.preventDefault();
        setPorukaSertifikat({ tip: '', tekst: '' });

        try {
            await axiosClient.put(`/profesori/${currentUser.id}/dodaj-sertifikat/${izabraniSertifikatId}`);
            setPorukaSertifikat({ tip: 'success', tekst: 'Sertifikat je uspešno dodat na Vaš profil!' });
            setIzabraniSertifikatId('');
            ucitajMojeSertifikate(); 
        } catch (err) {
            const greskaPoruka = err.response?.data || 'Greška pri dodavanju sertifikata.';
            setPorukaSertifikat({ tip: 'error', tekst: typeof greskaPoruka === 'string' ? greskaPoruka : 'Greška pri dodavanju.' });
        }
    };

    // FILTRIRANJE: Izbacujemo one koje profesor već ima, ostaju samo oni koje NEMA
    const sertifikatiKojeNema = sviSertifikati.filter(sertifikat => 
        !mojiSertifikati.some(moj => moj.id === sertifikat.id)
    );

    return (
        <Box sx={{ p: { xs: 2, md: 5 }, backgroundColor: '#f8fafc', minHeight: '100vh', maxWidth: '1250px', margin: '0 auto' }}>
            
            {/* GLAVNI NASLOV */}
            <Box sx={{ mb: 5, borderBottom: '2px solid #e2e8f0', pb: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b' }}>
                    ⚙️ Podešavanja Profila i Kompetencije
                </Typography>
                <Typography variant="body1" color="textSecondary">
                    Upravljajte svojim nalogom, sigurnošću i sertifikatima na jednom mestu.
                </Typography>
            </Box>

            <Grid container spacing={4}>
                
                {/* LEVA KOLONA */}
                <Grid item xs={12} md={6}>
                    
                    {/* OSNOVNI PODACI */}
                    <Paper sx={{ p: 4, borderRadius: '16px', border: '1px solid #e2e8f0', mb: 4 }} elevation={0}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 1 }}>
                            <AccountCircleIcon color="primary" /> Osnovni podaci
                        </Typography>
                        {porukaProfil.tekst && <Alert severity={porukaProfil.tip} sx={{ mb: 2, borderRadius: '8px' }}>{porukaProfil.tekst}</Alert>}
                        
                        <form onSubmit={handleOsveziProfil}>
                            <TextField fullWidth size="small" label="Korisničko ime" value={profil.korisnickoIme} onChange={e => setProfil({...profil, korisnickoIme: e.target.value})} required sx={{ mb: 2 }} />
                            <Grid container spacing={2} sx={{ mb: 3 }}>
                                <Grid item xs={6}>
                                    <TextField fullWidth size="small" label="Ime" value={profil.ime} onChange={e => setProfil({...profil, ime: e.target.value})} required />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField fullWidth size="small" label="Prezime" value={profil.prezime} onChange={e => setProfil({...profil, prezime: e.target.value})} required />
                                </Grid>
                            </Grid>
                            <Button type="submit" variant="contained" sx={{ fontWeight: 600, backgroundColor: '#2c3e50', borderRadius: '8px' }}>
                                Sačuvaj osnovne izmene
                            </Button>
                        </form>
                    </Paper>

                    {/* PROMENA LOZINKE */}
                    <Paper sx={{ p: 4, borderRadius: '16px', border: '1px solid #e2e8f0' }} elevation={0}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LockIcon sx={{ color: '#e056fd' }} /> Sigurnost (Promena lozinke)
                        </Typography>
                        {porukaLozinka.tekst && <Alert severity={porukaLozinka.tip} sx={{ mb: 2, borderRadius: '8px' }}>{porukaLozinka.tekst}</Alert>}
                        
                        <form onSubmit={handlePromeniLozinku}>
                            <TextField fullWidth size="small" type="password" label="Nova lozinka" value={lozinkaPodaci.novaLozinka} onChange={e => setLozinkaPodaci({...lozinkaPodaci, novaLozinka: e.target.value})} required sx={{ mb: 2 }} />
                            <TextField fullWidth size="small" type="password" label="Potvrdi novu lozinku" value={lozinkaPodaci.potvrdaLozinke} onChange={e => setLozinkaPodaci({...lozinkaPodaci, potvrdaLozinke: e.target.value})} required sx={{ mb: 3 }} />
                            <Button type="submit" variant="contained" sx={{ fontWeight: 600, backgroundColor: '#e056fd', borderRadius: '8px', '&:hover': { backgroundColor: '#b832d4' } }}>
                                Izmeni lozinku
                            </Button>
                        </form>
                    </Paper>
                </Grid>

                {/* DESNA KOLONA */}
                <Grid item xs={12} md={6}>
                    
                    {/* SELEKCIJA SERTIFIKATA KOJE NEMA */}
                    <Paper sx={{ p: 4, borderRadius: '16px', border: '1px solid #e2e8f0', mb: 4 }} elevation={0}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 1 }}>
                            <BadgeIcon color="secondary" /> Dodaj novi sertifikat na svoj profil
                        </Typography>
                        {porukaSertifikat.tekst && <Alert severity={porukaSertifikat.tip} sx={{ mb: 2, borderRadius: '8px' }}>{porukaSertifikat.tekst}</Alert>}
                        
                        <form onSubmit={handleDodajSertifikatSebi}>
                            <TextField 
                                fullWidth 
                                size="small" 
                                select 
                                label="Izaberi sertifikat koji poseduješ" 
                                value={izabraniSertifikatId} 
                                onChange={e => setIzabraniSertifikatId(e.target.value)} 
                                required 
                                sx={{ mb: 3 }}
                            >
                                {sertifikatiKojeNema.length === 0 ? (
                                    <MenuItem disabled>Posedujete sve dostupne sertifikate iz sistema</MenuItem>
                                ) : (
                                    sertifikatiKojeNema.map(s => (
                                        <MenuItem key={s.id} value={s.id}>
                                            {s.naziv}
                                        </MenuItem>
                                    ))
                                )}
                            </TextField>
                            
                            <Button 
                                type="submit" 
                                variant="contained" 
                                disabled={sertifikatiKojeNema.length === 0}
                                sx={{ fontWeight: 600, backgroundColor: '#ff8c00', borderRadius: '8px', '&:hover': { backgroundColor: '#e07b00' } }}
                            >
                                Dodaj na profil
                            </Button>
                        </form>
                    </Paper>

                    {/* AKTIVNI SERTIFIKATI PROFESORA */}
                    <Paper sx={{ p: 4, borderRadius: '16px', border: '1px solid #e2e8f0' }} elevation={0}>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CardMembershipIcon sx={{ color: '#ff8c00' }} /> Vaši aktivni sertifikati
                        </Typography>
                        
                        {mojiSertifikati.length === 0 ? (
                            <Typography variant="body2" sx={{ fontStyle: 'italic', color: '#94a3b8', py: 2 }}>
                                Trenutno nemate dodatih sertifikata na svom profilu.
                            </Typography>
                        ) : (
                            <List dense>
                                {mojiSertifikati.map((s, idx) => (
                                    <React.Fragment key={s.id || idx}>
                                        <ListItem sx={{ py: 1.5, px: 0 }}>
                                            <ListItemIcon sx={{ minWidth: 32 }}>
                                                <CardMembershipIcon sx={{ color: '#ff8c00', fontSize: 20 }} />
                                            </ListItemIcon>
                                            <ListItemText 
                                                primary={s.naziv} 
                                                secondary={`ID Sertifikata: ${s.id}`}
                                                primaryTypographyProps={{ style: { fontWeight: 600, color: '#334155', fontSize: '1rem' } }}
                                            />
                                        </ListItem>
                                        {idx < mojiSertifikati.length - 1 && <Divider />}
                                    </React.Fragment>
                                ))}
                            </List>
                        )}
                    </Paper>
                </Grid>

            </Grid>
        </Box>
    );
};

export default MojProfilPage;