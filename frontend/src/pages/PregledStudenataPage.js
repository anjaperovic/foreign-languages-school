import React, { useState, useEffect } from 'react';
import axiosClient from '../api/AxiosClient';
import { Box, Typography, Paper, List, ListItem, ListItemButton, ListItemText, Black, ListItemIcon, Divider, Card, CardContent, Chip, CircularProgress } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import BadgeIcon from '@mui/icons-material/Badge';
import EmailIcon from '@mui/icons-material/Email';

const PregledStudenataPage = () => {
    const [studenti, setStudenti] = useState([]);
    const [selektovaniStudent, setSelektovaniStudent] = useState(null);
    const [istorijaUpisa, setIstorijaUpisa] = useState([]);
    const [loadingIstorija, setLoadingIstorija] = useState(false);

    useEffect(() => {
        ucitajSveStudente();
    }, []);

    const ucitajSveStudente = async () => {
        try {
            const res = await axiosClient.get('/studenti');
            setStudenti(res.data);
        } catch (err) {
            console.error("Greška pri učitavanju studenata", err);
        }
    };

    const handleIzaberiStudenta = async (student) => {
        setSelektovaniStudent(student);
        setLoadingIstorija(true);
        try {
            const res = await axiosClient.get(`/stavke-upisa/student/${student.id}`);
            setIstorijaUpisa(res.data);
        } catch (err) {
            console.error("Greška pri učitavanju istorije upisa", err);
            setIstorijaUpisa([]);
        } finally {
            setLoadingIstorija(false);
        }
    };

    const renderStatusChip = (status) => {
        let config = { label: 'Prijavljen', color: '#0284c7', bgColor: '#e0f2fe' };
        if (status === 'AKTIVAN') {
            config = { label: 'Aktivan', color: '#16a34a', bgColor: '#dcfce7' };
        } else if (status === 'ZAVRSEN') {
            config = { label: 'Završen', color: '#4b5563', bgColor: '#f3f4f6' };
        }

        return (
            <Chip 
                label={config.label} 
                sx={{ 
                    fontWeight: 700, 
                    fontSize: '0.75rem', 
                    color: config.color, 
                    backgroundColor: config.bgColor,
                    borderRadius: '6px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                }} 
                size="small" 
            />
        );
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, backgroundColor: '#f8fafc', minHeight: '100vh', maxWidth: '1400px', margin: '0 auto' }}>
            
            {/* NASLOVNA LINIJA */}
            <Box sx={{ mb: 4, pb: 3, borderBottom: '1px solid #e2e8f0' }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', letterSpacing: '-0.5px', mb: 1 }}>
                    Studentski Kartoni
                </Typography>
                <Typography variant="body1" sx={{ color: '#64748b', fontSize: '0.95rem' }}>
                    Sistem za administraciju polaznika. Izaberite studenta iz baze radi uvida u istoriju upisa, rasporede nastave i dodeljene predavače.
                </Typography>
            </Box>

            {/* ROBUSTNA FLEX STURKTURA (Sprečava prelamanje na desktopu) */}
            <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', md: 'row' }, 
                gap: 3, 
                alignItems: 'stretch',
                height: '75vh' // Fiksirana visina radnog prostora
            }}>
                
                {/* LEVA KOLONA: LISTA STUDENATA (Uvek drži tačno 33% širine na desktopu) */}
                <Paper 
                    sx={{ 
                        flex: { xs: 'none', md: '0 0 33.333%' },
                        p: 2.5, 
                        borderRadius: '12px', 
                        border: '1px solid #e2e8f0', 
                        overflowY: 'auto',
                        backgroundColor: '#ffffff',
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
                        height: { xs: '40vh', md: '100%' }
                    }} 
                    elevation={0}
                >
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AccountCircleIcon sx={{ color: '#64748b' }} /> Registrovani polaznici ({studenti.length})
                    </Typography>
                    
                    <List sx={{ pt: 0 }}>
                        {studenti.map((student) => (
                            <ListItem key={student.id} disablePadding sx={{ mb: 1 }}>
                                <ListItemButton 
                                    selected={selektovaniStudent?.id === student.id}
                                    onClick={() => handleIzaberiStudenta(student)}
                                    sx={{ 
                                        borderRadius: '8px', 
                                        p: 1.5,
                                        border: '1px solid transparent',
                                        transition: 'all 0.2s ease',
                                        '&.Mui-selected': { 
                                            backgroundColor: '#f0f9ff', 
                                            borderColor: '#0284c7',
                                            '&:hover': { backgroundColor: '#e0f2fe' } 
                                        },
                                        '&:hover': { backgroundColor: '#f1f5f9' }
                                    }}
                                Dino-Admin-Look>
                                    <ListItemIcon sx={{ minWidth: 40 }}>
                                        <PersonIcon sx={{ color: selektovaniStudent?.id === student.id ? '#0284c7' : '#94a3b8' }} />
                                    </ListItemIcon>
                                    <ListItemText 
                                        primary={`${student.ime} ${student.prezime}`} 
                                        secondary={student.email}
                                        primaryTypographyProps={{ style: { fontWeight: 600, color: '#1e293b', fontSize: '0.9rem' } }}
                                        secondaryTypographyProps={{ style: { color: '#64748b', fontSize: '0.8rem' } }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Paper>

                {/* DESNA KOLONA: DETALJI O STUDENTU (Uvek zauzima preostali prostor i ima svoj scroll) */}
                <Box sx={{ flex: 1, height: '100%' }}>
                    {selektovaniStudent ? (
                        <Paper 
                            sx={{ 
                                p: 4, 
                                borderRadius: '12px', 
                                border: '1px solid #e2e8f0', 
                                backgroundColor: '#ffffff',
                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column'
                            }} 
                            elevation={0}
                        >
                            {/* Student Info Panel */}
                            <Box sx={{ mb: 3, p: 2.5, backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                <Typography variant="h5" sx={{ fontWeight: 800, color: '#0f172a', mb: 1.5 }}>
                                    {selektovaniStudent.ime} {selektovaniStudent.prezime}
                                </Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <BadgeIcon sx={{ fontSize: 18, color: '#94a3b8' }} />
                                        <Typography variant="body2" sx={{ color: '#475569', fontWeight: 500 }}>
                                             ID: #{selektovaniStudent.id}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <EmailIcon sx={{ fontSize: 18, color: '#94a3b8' }} />
                                        <Typography variant="body2" sx={{ color: '#475569', fontWeight: 500 }}>
                                            {selektovaniStudent.email}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                            
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Evidentirani upisi i dosije pohađanja
                            </Typography>

                            {/* CONTAINER SA SKROLOVIMA SAMO ZA LISTU KURSEVA */}
                            <Box sx={{ flex: 1, overflowY: 'auto', pr: 1 }}>
                                {loadingIstorija ? (
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 4, justifyContent: 'center' }}>
                                        <CircularProgress size={24} sx={{ color: '#0284c7' }} />
                                        <Typography variant="body2" sx={{ color: '#64748b', fontStyle: 'italic' }}>Učitavanje dosijea...</Typography>
                                    </Box>
                                ) : istorijaUpisa.length === 0 ? (
                                    <Box sx={{ textAlign: 'center', py: 6, px: 2, border: '1px dashed #cbd5e1', borderRadius: '8px', backgroundColor: '#f8fafc' }}>
                                        <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                                            Ovaj polaznik trenutno nema aktivnih ili istorijskih upisa kurseva u sistemu.
                                        </Typography>
                                    </Box>
                                ) : (
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        {istorijaUpisa.map((stavka) => (
                                            <Card 
                                                key={stavka.id}
                                                sx={{ 
                                                    border: '1px solid #e2e8f0', 
                                                    boxShadow: 'none', 
                                                    borderRadius: '8px', 
                                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                                    '&:hover': { 
                                                        boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                                                        transform: 'translateY(-1px)'
                                                    } 
                                                }}
                                            >
                                                <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: '20px !important' }}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                        <Box sx={{ p: 1.2, backgroundColor: '#f0f9ff', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                            <SchoolIcon sx={{ color: '#0284c7', fontSize: 22 }} />
                                                        </Box>
                                                        <Box>
                                                            <Typography sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1rem', mb: 0.5 }}>
                                                                {stavka.nazivKursa || "Kurs stranog jezika"}
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: 0.8, fontSize: '0.85rem', flexWrap: 'wrap' }}>
                                                                <CalendarTodayIcon sx={{ fontSize: 14, color: '#94a3b8' }} /> 
                                                                Početak: <strong>{stavka.datumPocetkaKursa || "Nije definisan"}</strong>
                                                                <Box component="span" sx={{ mx: 0.5, color: '#cbd5e1', display: { xs: 'none', sm: 'inline' } }}>|</Box>
                                                                Predavač: <strong>{stavka.imePrezimeProfesora || "Neraspoređen"}</strong>
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                    <Box>
                                                        {renderStatusChip(stavka.status)}
                                                    </Box>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </Box>
                                )}
                            </Box>
                        </Paper>
                    ) : (
                        <Paper 
                            sx={{ 
                                p: 4, 
                                borderRadius: '12px', 
                                border: '1px dashed #cbd5e1', 
                                display: 'flex', 
                                justifyContent: 'center', 
                                alignItems: 'center', 
                                height: '100%', 
                                backgroundColor: '#ffffff' 
                            }} 
                            elevation={0}
                        >
                            <Typography sx={{ color: '#94a3b8', fontSize: '0.95rem', fontStyle: 'italic' }}>
                                Selektujte profil polaznika iz leve kolone radi učitavanja evidencije.
                            </Typography>
                        </Paper>
                    )}
                </Box>

            </Box>
        </Box>
    );
};

export default PregledStudenataPage;