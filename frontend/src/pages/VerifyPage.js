import { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axiosClient from "../api/AxiosClient";

export default function VerifyPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState("Verifikacija u toku...");
    const [error, setError] = useState("");
    const hasRun = useRef(false); // Zastavica koja sprečava duplo okidanje u StrictMode-u

    useEffect(() => {
        if (hasRun.current) return; // Ako je već pokrenuto, prekini
        hasRun.current = true;

        const token = searchParams.get("token");
        if (token) {
            axiosClient.get(`/auth/verify?token=${token}`)
                .then((res) => {
                    setStatus(res.data || "Uspešno verifikovano!");
                    setTimeout(() => navigate("/login"), 3000);
                })
                .catch((err) => {
                    setError(err.response?.data?.message || "Greška pri verifikaciji. Token je nevažeći.");
                });
        } else {
            setError("Nedostaje verifikacioni token.");
        }
    }, [searchParams, navigate]);

    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f4f4f9" }}>
            <div style={{ padding: "30px", background: "#fff", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", textAlign: "center" }}>
                {error ? <h3 style={{ color: "red" }}>{error}</h3> : <h3 style={{ color: "green" }}>{status}</h3>}
            </div>
        </div>
    );
}