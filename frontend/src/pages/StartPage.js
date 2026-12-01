import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 
import axiosClient from '../api/AxiosClient'; 
import '../css/StartPage.css';

const HERO_IMAGE_PATH = "/photos/startpage.jpg";

const StartPage = () => {
    const [kursevi, setKursevi] = useState([]);
    const [prikaziLogoutPoruku, setPrikaziLogoutPoruku] = useState(false);
    const navigate = useNavigate();
    
    const { isLoggedIn, currentUser, logout } = useAuth();

    const jezici = [
        { id: 1, name: "Engleski jezik", img: "/photos/engleski.jpg", opis: "Usavršite najkorišćeniji jezik na svetu uz izvorne govornike." },
        { id: 4, name: "Nemački jezik", img: "/photos/nemacki.jpg", opis: "Otvorite vrata karijere u Evropi uz sertifikovane nivoe (A1-C2)." },
        { id: 5, name: "Španski jezik", img: "/photos/spanski.jpg", opis: "Naučite jezik kulture, muzike i strasti kroz interaktivne radionice." },
        { id: 3, name: "Ruski jezik", img: "/photos/ruski.jpg", opis: "Uživajte u melodiji ruskog jezika i savladajte ga sa lakoćom." },
        { id: 2, name: "Francuski jezik", img: "/photos/francuski.jpg", opis: "Osetite šarm francuskog jezika i progovorite jezikom ljubavi, umetnosti i svetske kulture." }

    ];

    useEffect(() => {
        const ucitajKurseve = async () => {
            try {
                const response = await axiosClient.get('/kursevi');
                setKursevi(response.data);
            } catch (err) {
                console.error("Greška pri dobavljanju kurseva sa bekenda:", err);
            }
        };
        ucitajKurseve();
    }, []);

    const handleLogout = () => {
    logout(); 
    
    setPrikaziLogoutPoruku(true);
    
    setTimeout(() => {
        setPrikaziLogoutPoruku(false);
        navigate('/'); // Osvežavamo navigaciju na početnu
    }, 2500);
};

    const handleLoginClick = () => { navigate('/login'); };
    const handleRegisterClick = () => { navigate('/register'); }; 
    const handleViewAllKursevi = () => { navigate('/kursevi'); };
    const handleNoviUpis = () => { navigate('/novi-upis'); };

    // Pomoćne varijable za proveru uloga (Profesor nam je ujedno i Agent/Admin)
    const isProfesor = currentUser?.uloga === 'PROFESOR';
    const isStudent = currentUser?.uloga === 'STUDENT';

    return (
        <>
            {/* HERO SEKCIJA SA SLIKOM U POZADINI */}
            <section className="hero">
                <div className="hero-container">
                    <img
                        src={HERO_IMAGE_PATH}
                        alt="Pozadina škole jezika"
                        className="hero-image"
                    />
                    <div className="hero-content">

                        {isLoggedIn ? (
                            <>
                                {isProfesor ? (
                                    <>
                                        <h1>Profesor panel: {currentUser?.username || 'Profesor'}!</h1>
                                        <p>Upravljajte upisima studenata i pregledajte kurseve.</p>
                                    </>
                                ) : (
                                    <>
                                        <h1>Dobrodošli nazad, {currentUser?.username || 'Studente'}!</h1>
                                        <p>Spremni da naučite nešto novo danas?</p>
                                    </>
                                )}
                            </>
                        ) : (
                            <>
                                <h1>Govorite Jezikom Sveta.</h1>
                                <p>Istražite naše najpopularnije kurseve stranih jezika i obezbedite sertifikat.</p>
                            </>
                        )}

                        {/* DUGMICI ZA PRIJAVU I ODJAVU */}
                        <div className="auth-controls" style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                            {isLoggedIn ? (
                                <button onClick={handleLogout} className="hero-button" style={{ backgroundColor: '#dc3545' }}>
                                    Odjavi se
                                </button>
                            ) : (
                                <>
                                    <button onClick={handleLoginClick} className="hero-button">
                                        Prijavi se
                                    </button>
                                    <p style={{ marginTop: '10px', color: '#fff', fontSize: '0.9em', marginBottom: '0' }}>Nemaš još nalog?</p>
                                    <button onClick={handleRegisterClick} className="hero-button" style={{ backgroundColor: '#6c757d', padding: '10px 30px', fontSize: '1em' }}>
                                        Registruj se
                                    </button>
                                </>
                            )}
                        </div>

                        {/* DUGMADI SPECIFIČNA ZA ULOGE */}
                        <div style={{ display: 'flex', gap: '15px', marginTop: '15px' }}>
                            {isLoggedIn && isProfesor && (
                                <>
                                    <button onClick={handleNoviUpis} className="hero-button" style={{ backgroundColor: '#28a745', fontSize: '1.1em' }}>
                                        📋 Izvrši Novi Upis
                                    </button>
                                    <button onClick={handleViewAllKursevi} className="hero-button" style={{ backgroundColor: '#007bff', fontSize: '1.1em' }}>
                                        📚 Svi Kursevi
                                    </button>
                                </>
                            )}

                            {isLoggedIn && isStudent && (
                                <>
                                    <button onClick={handleViewAllKursevi} className="hero-button" style={{ backgroundColor: '#28a745', fontSize: '1.1em' }}>
                                        📖 Pregledaj Kurseve
                                    </button>
                                </>
                            )}
                        </div>

                    </div>
                </div>
            </section>

            {/* SEKCIJA TIPOVI JEZIKA (KARTICE) */}
            <section className="type-section-container">
                <h2>Istražite Naše Programe Jezika</h2>

                <div className="type-list">
                    {jezici.map((jezik) => (
                        <div key={jezik.id} className="type-card card">
                            <img src={jezik.img} alt={jezik.name} className="type-image" />
                            <div className="type-info">
                                <h3>{jezik.name}</h3>
                                <p className="text-muted">{jezik.opis}</p>

                                <button
                                    className="btn btn-primary btn-small"
                                    onClick={() => navigate(`/jezik/${jezik.id}`)}
                                >
                                    Pogledaj ponudu
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>


            {/* FUTER STRANICE */}
            <footer className="app-footer">
                <div className="app-footer-content">
                    <div className="footer-logo">🌐 ŠkolaJezika</div>
                    <div className="footer-info">
                        <p>Kontaktirajte nas i progovorite tečno već ovog semestra!</p>
                        <p>Email: kontakt@skolajezika.rs | Telefon: +381 11 333-222</p>
                    </div>
                    <nav className="footer-nav">
                        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }}>Početna</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/kursevi'); }}>Svi Kursevi</a>
                    </nav>
                    <p className="footer-text">
                        &copy; {new Date().getFullYear()} ŠkolaJezika. Sva prava zadržana.
                    </p>
                </div>
            </footer>
            {prikaziLogoutPoruku && (
                <div style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    background: '#333',
                    color: '#fff',
                    padding: '15px 25px',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    zIndex: 2000
                }}>
                    <span style={{
                        background: '#555',
                        borderRadius: '50%',
                        width: '24px',
                        height: '24px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontSize: '14px',
                        fontWeight: 'bold'
                    }}>
                        ℹ
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: '500' }}>
                        Uspešno ste se odjavili sa sistema.
                    </span>
                </div>
            )}
        </>
    );
};

export default StartPage;