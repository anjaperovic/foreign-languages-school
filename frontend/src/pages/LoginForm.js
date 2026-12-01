import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // 

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [prikaziPopup, setPrikaziPopup] = useState(false);
    const { login } = useAuth(); 
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const uspesno = await login(username, password);
            if (uspesno) {
                setPrikaziPopup(true);
                
            }
        } catch (err) {
            setError(err.message || 'Netačno korisničko ime ili lozinka.');
        }
    };
    const zatvoriPopupIVodiDalje = () => {
        setPrikaziPopup(false);
        navigate('/'); // Tek kad klikne "U redu", vodimo je na početnu
    };

    return (
        <div style={{ position: 'relative', minHeight: '100vh' }}>
            <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', background: '#fff' }}>
                <h2>Prijava na sistem</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Korisničko ime:</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} required />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Lozinka:</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} required />
                    </div>
                    <button type="submit" style={{ width: '100%', padding: '10px', background: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                        Prijavi se
                    </button>
                </form>
            </div>

            {prikaziPopup && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        background: 'white', padding: '30px', borderRadius: '12px', textAlign: 'center',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.2)', maxWidth: '350px', width: '100%'
                    }}>
                        {/* Zeleni kružić sa kvačicom za uspeh */}
                        <div style={{
                            width: '60px', height: '60px', borderRadius: '50%', background: '#D4EDDA',
                            color: '#28A745', display: 'flex', justifyContent: 'center', alignItems: 'center',
                            fontSize: '30px', margin: '0 auto 15px auto', fontWeight: 'bold'
                        }}>
                            ✓
                        </div>
                        <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>Uspešna prijava!</h3>
                        <p style={{ color: '#666', margin: '0 0 20px 0' }}>Dobrodošli nazad na platformu.</p>
                        <button 
                            onClick={zatvoriPopupIVodiDalje}
                            style={{
                                background: '#28A745', color: 'white', border: 'none', padding: '10px 30px',
                                borderRadius: '6px', fontSize: '16px', cursor: 'pointer', fontWeight: '500',
                                width: '100%'
                            }}
                        >
                            U redu
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LoginForm;