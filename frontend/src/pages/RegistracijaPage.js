import { useState } from "react"; 
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/AxiosClient"; 
import "../css/RegistracijaPage.css"; 

export default function RegistracijaPage() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        surname: "",
        email: "", // Polje je već super definisano ovde
        username: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);

        try {
            const res = await axiosClient.post(`/auth/register`, form); 

            // Menjamo poruku jer nalog nije odmah aktivan – mora prvo na Mailtrap!
            setMessage("Registracija uspešna! Molimo proverite Vaš email kako biste verifikovali nalog.");
            
            // Čistimo formu nakon uspešnog slanja
            setForm({ name: "", surname: "", email: "", username: "", password: "" });

            // SKLONJENO: setTimeout i navigate u /login su sklonjeni jer korisnik prvo mora da klikne link iz mejla!
        } catch (err) {
            console.error("Greška sa bekenda:", err.response?.data);

            // Podrazumevana poruka ako ništa drugo ne upali
            let msg = "Greška prilikom registracije. Proverite podatke.";
            
            if (err.response?.data) {
                const backendData = err.response.data;

                // 1. Slučaj: Klasične Spring @Valid anotacije (Validacija DTO-a)
                if (backendData.errors && Array.isArray(backendData.errors) && backendData.errors.length > 0) {
                    msg = backendData.errors[0].defaultMessage || msg;
                }
                // 2. Slučaj: Ako backend vraća objekat koji ima direktno polje 'message' (npr. Custom Exception ili bačen IllegalArgumentException)
                else if (typeof backendData === 'object' && backendData.message) {
                    // Ako je u pitanju opšta Spring validation poruka, daj lepši opis, inače uzmi tačnu poruku sa bekenda
                    if (backendData.message.includes("Validation failed")) {
                        msg = "Podaci nisu u ispravnom formatu (proverite dužinu lozinke, korisničkog imena ili format email adrese).";
                    } else {
                        msg = backendData.message; // Ovde će upasti "Korisničko ime je već u upotrebi."
                    }
                } 
                // 3. Slučaj: Ako backend vraća čist string (npr. ResponseEntity.badRequest().body("Poruka"))
                else if (typeof backendData === 'string') {
                    msg = backendData;
                }
            }

            setError(msg); 
        } finally {
                    setLoading(false);
                }
            };

    const backgroundStyle = {
        backgroundImage: `url(${process.env.PUBLIC_URL}/photos/background.jpg)`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
    };

    return (
        <div className="register-wrapper" style={backgroundStyle}>
            <div className="form-container">
                <h2 className="form-title">
                    Registracija studenta
                </h2>

                {message && (
                    <div className="message-box message-success">
                        {message}
                    </div>
                )}
                {error && (
                    <div className="message-box message-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="form-spacing">
                    
                    {/* Ime */}
                    <div>
                        <label className="input-label">Ime</label>
                        <input type="text" name="name" value={form.name} onChange={handleChange} className="input-field" required />
                    </div>

                    {/* Prezime */}
                    <div>
                        <label className="input-label">Prezime</label>
                        <input type="text" name="surname" value={form.surname} onChange={handleChange} className="input-field" required />
                    </div>

                    {/* Email - NOVO DODATO POLJE */}
                    <div>
                        <label className="input-label">Email</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} className="input-field" required />
                    </div>

                    {/* Korisničko ime */}
                    <div>
                        <label className="input-label">Korisničko ime</label>
                        <input type="text" name="username" value={form.username} onChange={handleChange} className="input-field" required />
                    </div>

                    {/* Lozinka */}
                    <div>
                        <label className="input-label">Lozinka</label>
                        <input type="password" name="password" value={form.password} onChange={handleChange} className="input-field" required />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="submit-button"
                    >
                        {loading ? "Registracija..." : "Registruj se"}
                    </button>
                </form>

                <p className="login-text">
                    Već imate nalog?  
                    <span
                        onClick={() => navigate("/login")}
                        className="login-link"
                    >
                        Prijavite se
                    </span>
                </p>
            </div>
        </div>
    );
}