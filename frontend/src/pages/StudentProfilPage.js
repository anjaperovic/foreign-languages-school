import React, { useState, useEffect } from 'react';
import axiosClient from '../api/AxiosClient';
import { useAuth } from '../context/AuthContext';
import { 
    Box, Typography, TextField, Button, Grid, Card, CardContent, 
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip,
    Autocomplete, createFilterOptions, Alert
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DeleteIcon from '@mui/icons-material/Delete'; // Dodat import za ikonicu kante

const filter = createFilterOptions();

const StudentProfilPage = () => {
    const { currentUser } = useAuth();
    
    const isStudent = currentUser && (currentUser.role === 'STUDENT' || currentUser.uloga === 'STUDENT');

    // State za formu podataka - inicijalno prazno
    const [profileData, setProfileData] = useState({
        ime: '',
        prezime: '',
        korisnickoIme: '',
        email: '',
        grad: null, 
        trenutnaLozinka: '',
        novaLozinka: ''
    });

    const [gradoviIzBaze, setGradoviIzBaze] = useState([]); 
    const [upisaniKursevi, setUpisaniKursevi] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updateMessage, setUpdateMessage] = useState({ text: '', isError: false });

    // UČITAVANJE PODATAKA
    useEffect(() => {
        if (currentUser?.id) {
            ucitajPodatkeStudenta();
            fetchGradovi();
            fetchStudentKursevi();
        }
    }, [currentUser]);

    const ucitajPodatkeStudenta = async () => {
        try {
            const res = await axiosClient.get(`/studenti/${currentUser.id}`); 
            
            let selektovaniGrad = null;
            if (res.data.gradId || res.data.gradNaziv) {
                selektovaniGrad = {
                    id: res.data.gradId || null,
                    naziv: res.data.gradNaziv || res.data.grad?.naziv || ''
                };
            }

            setProfileData({
                ime: res.data.ime || '',
                prezime: res.data.prezime || '',
                korisnickoIme: res.data.korisnickoIme || res.data.username || '',
                email: res.data.email || '',
                grad: selektovaniGrad,
                trenutnaLozinka: '',
                novaLozinka: ''
            });
        } catch (err) {
            console.error("Greška pri učitavanju kompletnih podataka studenta:", err);
        }
    };

    const fetchGradovi = async () => {
        try {
            const res = await axiosClient.get('/gradovi'); 
            setGradoviIzBaze(res.data);
        } catch (err) {
            console.error("Greška pri dohvatanju gradova:", err);
        }
    };

    const fetchStudentKursevi = async () => {
        try {
            const res = await axiosClient.get('/upisi/moji-kursevi');
            setUpisaniKursevi(res.data);
        } catch (err) {
            console.error("Greška pri dohvatanju kurseva studenta:", err);
            setUpisaniKursevi([]);
        } finally {
            setLoading(false);
        }
    };

    // FUNKCIJA ZA ISPISIVANJE (BRISANJE STAVKE UPISA)
    const hendlujIspis = async (stavkaId) => {
        if (window.confirm("Da li ste sigurni da želite da se ispišete sa ovog kursa?")) {
            try {
                // Pozivamo DELETE rutu sa bekenda
                await axiosClient.delete(`/upisi/otkazi/${stavkaId}`);
                alert("Uspešno ste se ispisali sa kursa.");
                
                // Ponovo učitavamo listu kako bi nestala izbrisana stavka
                fetchStudentKursevi(); 
            } catch (err) {
                console.error("Greška pri ispisu:", err);
                alert("Nije uspelo otkazivanje kursa. " + (err.response?.data || ""));
            }
        }
    };

    const handleChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setUpdateMessage({ text: '', isError: false });

        if (profileData.trenutnaLozinka || profileData.novaLozinka) {
            if (!profileData.trenutnaLozinka || !profileData.novaLozinka) {
                setUpdateMessage({ 
                    text: 'Morate uneti i trenutnu i novu lozinku ukoliko želite izmenu.', 
                    isError: true 
                });
                return;
            }
            if (profileData.novaLozinka.length < 6) {
                setUpdateMessage({ 
                    text: 'Nova lozinka mora imati najmanje 6 karaktera.', 
                    isError: true 
                });
                return;
            }
        }

        const dataZaSlanje = {
            ime: profileData.ime,
            prezime: profileData.prezime,
            korisnickoIme: profileData.korisnickoIme, 
            email: profileData.email,
            trenutnaLozinka: profileData.trenutnaLozinka,
            novaLozinka: profileData.novaLozinka,
            gradId: profileData.grad?.isNew ? null : profileData.grad?.id || null,
            gradNaziv: profileData.grad?.isNew ? profileData.grad.naziv : profileData.grad?.naziv || null
        };

        try {
            await axiosClient.put(`/studenti/${currentUser.id}`, dataZaSlanje); 
            setUpdateMessage({ text: 'Uspešno ste ažurirali svoje podatke!', isError: false });
            
            setProfileData(prev => ({
                ...prev,
                trenutnaLozinka: '',
                novaLozinka: ''
            }));
            
            ucitajPodatkeStudenta(); 
        } catch (err) {
            console.error("Greška pri ažuriranju profila:", err);
            const greskaSaBekenda = err.response?.data || 'Došlo je do greške pri čuvanju podataka!';
            setUpdateMessage({ 
                text: typeof greskaSaBekenda === 'string' ? greskaSaBekenda : 'Greška na serveru!', 
                isError: true 
            });
        }
    };

    const getStatusChip = (status) => {
        const statusUpper = status ? status.toUpperCase() : 'PRIJAVLJEN';
        switch (statusUpper) {
            case 'ZAVRSEN':
                return <Chip label="Završen" size="small" sx={{ bgcolor: '#e2e8f0', color: '#475569', fontWeight: 700 }} />;
            case 'AKTIVAN':
                return <Chip label="Aktivan" size="small" sx={{ bgcolor: '#dcfce7', color: '#15803d', fontWeight: 700 }} />;
            case 'PRIJAVLJEN':
            default:
                return <Chip label="Prijavljen" size="small" sx={{ bgcolor: '#e0f2fe', color: '#0369a1', fontWeight: 700 }} />;
        }
    };

    if (!isStudent) {
        return (
            <Box sx={{ p: 5, textAlign: 'center' }}>
                <Typography variant="h6" color="error">
                    Pristup odbijen: Ova stranica je namenjena isključivo studentima.
                </Typography>
            </Box>
        );
    }

    if (loading) return <Typography sx={{ p: 5, textAlign: 'center' }}>Učitavanje profila studenta...</Typography>;

    return (
        <Box sx={{ padding: '30px', maxWidth: '1300px', margin: '0 auto', minHeight: '100vh' }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 4, letterSpacing: '-0.5px' }}>
                Moj Studentski Profil
            </Typography>

            <Grid container spacing={4}>
                
                {/* LEVA STRANA: LIČNI PODACI (FORMA) */}
                <Grid item xs={12} md={4}>
                    <Card sx={{ borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
                        <CardContent sx={{ p: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                                <PersonIcon sx={{ color: '#2563eb' }} />
                                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                                    Lični podaci
                                </Typography>
                            </Box>

                            {updateMessage.text && (
                                <Alert severity={updateMessage.isError ? "error" : "success"} sx={{ mb: 2, borderRadius: '8px' }}>
                                    {updateMessage.text}
                                </Alert>
                            )}

                            <form onSubmit={handleProfileSubmit}>
                                <TextField
                                    label="Korisničko ime"
                                    name="korisnickoIme"
                                    value={profileData.korisnickoIme}
                                    onChange={handleChange}
                                    fullWidth
                                    size="small"
                                    sx={{ mb: 2 }}
                                    required
                                    InputProps={{
                                        startAdornment: <AccountCircleIcon sx={{ color: '#94a3b8', mr: 1, fontSize: 18 }} />
                                    }}
                                />

                                <TextField
                                    label="Ime"
                                    name="ime"
                                    value={profileData.ime}
                                    onChange={handleChange}
                                    fullWidth
                                    size="small"
                                    sx={{ mb: 2 }}
                                    required
                                />

                                <TextField
                                    label="Prezime"
                                    name="prezime"
                                    value={profileData.prezime}
                                    onChange={handleChange}
                                    fullWidth
                                    size="small"
                                    sx={{ mb: 2 }}
                                    required
                                />

                                <TextField
                                    label="Email adresa"
                                    name="email"
                                    type="email"
                                    value={profileData.email}
                                    onChange={handleChange}
                                    fullWidth
                                    size="small"
                                    sx={{ mb: 2 }}
                                    required
                                />

                                <Autocomplete
                                    value={profileData.grad}
                                    onChange={(event, newValue) => {
                                        if (typeof newValue === 'string') {
                                            setProfileData({ ...profileData, grad: { naziv: newValue, isNew: true } });
                                        } else if (newValue && newValue.inputValue) {
                                            setProfileData({ ...profileData, grad: { naziv: newValue.inputValue, isNew: true } });
                                        } else {
                                            setProfileData({ ...profileData, grad: newValue });
                                        }
                                    }}
                                    filterOptions={(options, params) => {
                                        const filtered = filter(options, params);
                                        const { inputValue } = params;
                                        const isExisting = options.some((option) => inputValue.toLowerCase() === option.naziv.toLowerCase());
                                        if (inputValue !== '' && !isExisting) {
                                            filtered.push({
                                                inputValue,
                                                naziv: `Dodaj "${inputValue}"`,
                                            });
                                        }
                                        return filtered;
                                    }}
                                    selectOnFocus
                                    clearOnBlur
                                    handleHomeEndKeys
                                    options={gradoviIzBaze}
                                    getOptionLabel={(option) => {
                                        if (typeof option === 'string') return option;
                                        if (option.inputValue) return option.inputValue;
                                        return option.naziv || '';
                                    }}
                                    isOptionEqualToValue={(option, value) => {
                                        if (!value) return false;
                                        return option.id === value.id || option.naziv === value.naziv;
                                    }}
                                    renderOption={(props, option) => (
                                        <li {...props} key={option.id || option.naziv}>{option.naziv}</li>
                                    )}
                                    freeSolo
                                    size="small"
                                    sx={{ mb: 3 }}
                                    renderInput={(params) => (
                                        <TextField {...params} label="Grad" placeholder="Izaberite ili upišite grad" />
                                    )}
                                />

                                <Typography variant="subtitle2" sx={{ color: '#64748b', mb: 1.5, fontWeight: 600 }}>
                                    Izmena lozinke (opciono)
                                </Typography>
                                <TextField
                                    label="Trenutna lozinka"
                                    name="trenutnaLozinka"
                                    type="password"
                                    value={profileData.trenutnaLozinka}
                                    onChange={handleChange}
                                    fullWidth
                                    size="small"
                                    sx={{ mb: 2 }}
                                />
                                <TextField
                                    label="Nova lozinka"
                                    name="novaLozinka"
                                    type="password"
                                    value={profileData.novaLozinka}
                                    onChange={handleChange}
                                    fullWidth
                                    size="small"
                                    sx={{ mb: 3 }}
                                />

                                <Button 
                                    type="submit" 
                                    variant="contained" 
                                    startIcon={<SaveIcon />}
                                    fullWidth
                                    sx={{ backgroundColor: '#2563eb', textTransform: 'none', fontWeight: 600, borderRadius: '8px' }}
                                >
                                    Sačuvaj izmene
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </Grid>

                {/* DESNA STRANA: MOJI KURSEVI */}
                <Grid item xs={12} md={8}>
                    <Card sx={{ borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', height: '100%' }}>
                        <CardContent sx={{ p: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                                <SchoolIcon sx={{ color: '#2563eb' }} />
                                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                                    Moji upisani kursevi i termini
                                </Typography>
                            </Box>

                            {upisaniKursevi.length === 0 ? (
                                <Box sx={{ p: 4, textAlign: 'center', bgcolor: '#f8fafc', borderRadius: '8px', border: '1px dashed #cbd5e1' }}>
                                    <Typography sx={{ fontStyle: 'italic', color: '#64748b' }}>
                                        Trenutno niste upisani ni na jedan kurs nastave.
                                    </Typography>
                                </Box>
                            ) : (
                                <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                    <Table>
                                        <TableHead sx={{ bgcolor: '#f8fafc' }}>
                                            <TableRow>
                                                <TableCell sx={{ fontWeight: 700, color: '#475569' }}>Kurs</TableCell>
                                                <TableCell sx={{ fontWeight: 700, color: '#475569' }}>Profesor</TableCell>
                                                <TableCell sx={{ fontWeight: 700, color: '#475569' }}>Početak</TableCell>
                                                <TableCell sx={{ fontWeight: 700, color: '#475569', textAlign: 'center' }}>Status</TableCell>
                                                <TableCell sx={{ fontWeight: 700, color: '#475569', textAlign: 'center' }}>Akcija</TableCell> {/* Nova kolona */}
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {upisaniKursevi.map((item) => (
                                                <TableRow key={item.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                                    <TableCell sx={{ fontWeight: 600, color: '#1e293b' }}>
                                                        {item.nazivKursa || (item.terminKursa && item.terminKursa.kurs.naziv)}
                                                    </TableCell>
                                                    
                                                    {/* Usaglašeno sa nazivom polja iz StavkaUpisaDto */}
                                                    <TableCell sx={{ color: '#475569' }}>
                                                        {item.imePrezimeProfesora || "Neraspoređen"}
                                                    </TableCell>
                                                    
                                                    {/* Usaglašeno sa nazivom polja iz StavkaUpisaDto */}
                                                    <TableCell sx={{ color: '#475569' }}>
                                                        {item.datumPocetkaKursa || "—"}
                                                    </TableCell>
                                                    
                                                    <TableCell sx={{ textAlign: 'center' }}>
                                                        {getStatusChip(item.status)}
                                                    </TableCell>

                                                    {/* Novo dugme za ispis */}
                                                    <TableCell sx={{ textAlign: 'center' }}>
                                                        <Button
                                                            variant="outlined"
                                                            color="error"
                                                            size="small"
                                                            startIcon={<DeleteIcon />}
                                                            onClick={() => hendlujIspis(item.id)}
                                                            sx={{ textTransform: 'none', borderRadius: '6px', fontWeight: 600 }}
                                                        >
                                                            Ispiši se
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

            </Grid>
        </Box>
    );
};

export default StudentProfilPage;