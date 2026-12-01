import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosClient from '../api/AxiosClient';
import { useAuth } from '../context/AuthContext';
import '../css/KursDetailsPage.css';

const KursDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { currentUser, isLoggedIn } = useAuth();

    const isClient = isLoggedIn && (currentUser?.role === 'STUDENT' || currentUser?.uloga === 'STUDENT');

    const [kurs, setKurs] = useState(null);
    const [dostupniTermini, setDostupniTermini] = useState([]); 
    const [izabraniTerminId, setIzabraniTerminId] = useState(''); 
    const [loadingDetails, setLoadingDetails] = useState(true);
    const [error, setError] = useState(null);
    const [reservationError, setReservationError] = useState(null);

    // DINAMIČKI KLJUČ ZA KORPU
    const korpaKljuc = currentUser ? `korpa_stavke_${currentUser.username}` : 'korpa_stavke_gost';

    const opisiKurseva = {
        "Engleski jezik za početnike (A2)": "Ovaj kurs je idealan za sve koji imaju osnovno predznanje engleskog jezika i žele da obogate svoj rečnik, savladaju prošlo i buduće vreme, i oslobode se u svakodnevnoj komunikaciji.",
        "Engleski - napredni nivo (C1)": "Unapredite svoje jezičke veštine do profesionalnog nivoa. Kurs je fokusiran na kompleksne gramatičke strukture, akademsko pisanje i tečnu konverzaciju o stručnim i poslovnim temama.",
        "Francuski B2 - Srednji nivo": "Pripremite se za samostalnu komunikaciju na francuskom. Naučićete kako da iznesete svoje mišljenje, pratite vesti i filmove, i savladate specifične idiome francuske kulture.",
        "Francuski C1 - Napredni nivo": "Kurs namenjen onima koji žele da govore francuski poput izvornog govornika. Fokus je na nijansama u izražavanju, analizi tekstova i pripremi za zvanične DELF/DALF sertifikate.",
        "Intenzivni nemački za početnike (A1)": "Najbrži način da progovorite nemački od nule! Kroz dinamične lekcije savladaćete osnove gramatike, predstavljanje, snalaženje u gradu i osnovnu komunikaciju potrebnu za život i rad.",
        "Poslovni nemački B2": "Usmerite svoje znanje nemačkog ka karijeri. Kurs obuhvata poslovnu korespondenciju, simulacije sastanaka, pregovaranje i savladavanje terminologije iz oblasti menadžmenta i IT-ja.",
        "Brzi španski za turiste (A1)": "Planirate putovanje? Naučite kako da naručite hranu, rezervišete smeštaj, pitate za smer i ćaskate sa lokalnim stanovništvom na španskom jeziku u rekordnom roku.",
        "Srednji španski kroz kulturu i film (B1)": "Učite španski na zabavan način! Kroz analizu poznatih španskih i latinoameričkih filmova, serija i muzike, prirodno ćete usvojiti gramatiku i proširiti rečnik.",
        "Intenzivni konverzacijski ruski (B1)": "Maksimalan fokus na govor! Ovaj kurs je osmišljen da razbije jezičku barijeru kroz stalne diskusije, simulacije stvarnih situacija i usvajanje savremenog ruskog vokabulara."
    };

    useEffect(() => {
        const loadData = async () => {
            setLoadingDetails(true);
            setError(null);
            try {
                console.log(`Učitavam kurs sa ID-jem: ${id}`);
                const res = await axiosClient.get(`/kursevi/${id}`);
                
                if (!res.data) {
                    setError("Bekend je vratio prazne podatke za ovaj kurs.");
                    setLoadingDetails(false);
                    return;
                }

                const preuzetiKurs = res.data;
                setKurs(preuzetiKurs);

                try {
                    const terminiRes = await axiosClient.get(`/termini-kurseva`); 
                    
                    const filtriraniTermini = terminiRes.data.filter(t => {
                        const kId = t.kursId || t.idKursa || (t.kurs && t.kurs.id);
                        return Number(kId) === Number(id);
                    });
                    
                    setDostupniTermini(filtriraniTermini);

                } catch (termErr) {
                    console.error("Greška pri povlačenju termina, učitavam backup:", termErr);
                    setDostupniTermini([
                        { id: 101, datumPocetka: "2026-09-01", profesorImePrezime: "Marko Marković" },
                        { id: 102, datumPocetka: "2026-10-15", profesorImePrezime: "Jelena Janković" }
                    ]);
                }

            } catch (err) {
                console.error("Greška pri dohvatanju podataka:", err);
                setError(err.response?.data?.message || "Kurs nije pronađen u bazi podataka.");
            } finally {
                setLoadingDetails(false);
            }
        };

        if (id) loadData();
    }, [id]);

    const handleAddToBasket = () => {
        if (!isLoggedIn) {
            setReservationError("Morate biti prijavljeni na sistem da biste se upisali.");
            return;
        }

        if (!isClient) {
            setReservationError("Morate imati ulogu Studenta da biste se upisali na kurs.");
            return;
        }

        if (!izabraniTerminId) {
            setReservationError("Molimo vas da izaberete termin pre dodavanja u upisni list.");
            return;
        }

        const izabraniTermin = dostupniTermini.find(t => t.id === parseInt(izabraniTerminId));
        
        // UČITAVANJE IZ SPECIFIČNE KORPE STUDENTA
        const postojeceStavke = JSON.parse(localStorage.getItem(korpaKljuc)) || [];

        const vecPostoji = postojeceStavke.find(s => s.terminKursaId === izabraniTermin.id);
        if (vecPostoji) {
            alert('Ovaj termin kursa se već nalazi u vašem upisnom listu!');
            return;
        }

        const novaStavka = {
            kursId: parseInt(id),
            terminKursaId: izabraniTermin.id,
            kursNaziv: kurs.naziv || kurs.title,
            datumPocetka: izabraniTermin.datumPocetka,
            profesorImePrezime: izabraniTermin.profesor 
                ? `${izabraniTermin.profesor.ime} ${izabraniTermin.profesor.prezime}` 
                : (izabraniTermin.profesorImePrezime || izabraniTermin.imePrezimeProfesora || "Neraspoređen")
        };

        postojeceStavke.push(novaStavka);
        
        localStorage.setItem(korpaKljuc, JSON.stringify(postojeceStavke));
        window.dispatchEvent(new Event('storage'));
        window.dispatchEvent(new Event('korpaOsvezena'));

        alert(`Uspešno dodato! Kurs: ${novaStavka.kursNaziv} je dodat za termin ${novaStavka.datumPocetka}.`);
        
        if (window.confirm('Želite li da otvorite vaš upisni list (korpu) i potvrdite upis?')) {
            navigate('/novi-upis');
        }
    };

    if (loadingDetails) return <div className="arrangement-detail-page detail-loading">Učitavanje detalja kursa...</div>;
    if (error || !kurs) return <div className="arrangement-detail-page detail-error"><h1>Greška</h1><p>{error}</p></div>;

    const slikaKursa = kurs.imageUrl 
        ? (kurs.imageUrl.startsWith('http') ? kurs.imageUrl : `/photos/${kurs.imageUrl}`)
        : "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80";

    return (
        <div className="arrangement-detail-page">
            <button className="back-button" onClick={() => navigate(-1)}>← Nazad</button>

            <div className="detail-card">
                <header className="detail-header" style={{ backgroundImage: `url(${slikaKursa})` }}>
                    <div className="header-overlay">
                        <h1 className="arrangement-title">{kurs.naziv || "Kurs jezika"}</h1>
                    </div>
                </header>

                <main className="detail-main-content">
                    <div className="detail-info">
                        <section className="detail-description">
                            <div className="info-badge-list">
                                <div className="info-badge">
                                    <span className="badge-label">Maks polaznika:</span>
                                    <span className="badge-value">{kurs.maksPolaznika || 0}</span>
                                </div>
                                <div className="info-badge">
                                    <span className="badge-label">Trajanje:</span>
                                    <span className="badge-value">{kurs.trajanjeNedelja || kurs.trajanje || kurs.trajanjeUNedeljama || 0} nedelja</span>
                                </div>
                            </div>
                            <h3>O kursu</h3>
                            <p className="description-text">
                                {opisiKurseva[kurs.naziv] || "Dobrodošli na naš intenzivni kurs jezika. Program je prilagođen savremenim metodama učenja kroz stalnu konverzaciju i interaktivne vežbe sa predavačima."}
                            </p>
                        </section>

                        <aside className="detail-sidebar">
                            <div className="price-box">
                                <span className="from-text">Cena kursa:</span>
                                <div className="price-value">{kurs.cena || 0} RSD</div>

                                {isClient && (
                                    <div style={{ marginTop: '15px', marginBottom: '15px', textAlign: 'left' }}>
                                        <label htmlFor="select-termin" style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px', color: '#2c3e50' }}>
                                            Izaberite termin nastave:
                                        </label>
                                        <select
                                            id="select-termin"
                                            value={izabraniTerminId}
                                            onChange={(e) => setIzabraniTerminId(e.target.value)}
                                            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
                                        >
                                            <option value="">-- Odaberite datum i profesora --</option>
                                            {dostupniTermini
                                            .filter(t => {
                                                const danas = new Date().toISOString().split('T')[0];
                                                const datumTermina = t.datumPocetka || t.datum;
                                                return datumTermina >= danas;
                                            })
                                            .map(t => {
                                                const imeProfesora = t.profesorImePrezime || t.imePrezimeProfesora || 
                                                    (t.profesor ? `${t.profesor.ime} ${t.profesor.prezime}` : 'Neraspoređen');
                                                    
                                                return (
                                                    <option key={t.id} value={t.id}>
                                                        Početak: {t.datumPocetka || t.datum} ({imeProfesora})
                                                    </option>
                                                );
                                            })}
                                        </select>
                                    </div>
                                )}

                                {reservationError && (
                                    <div className="reservation-error-box">
                                        ⚠️ {reservationError}
                                    </div>
                                )}

                                <button className="reserve-button" onClick={handleAddToBasket}>
                                    🛒 Upiši se odmah
                                </button>
                            </div>
                        </aside>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default KursDetailsPage;