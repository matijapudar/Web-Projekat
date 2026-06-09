import { useState } from "react";
import { useNavigate } from "react-router-dom";

function KorisnikForma() {
    const navigate = useNavigate();
    const [ime, setIme] = useState("");
    const [prezime, setPrezime] = useState("");
    const [email, setEmail] = useState("");
    const [lozinka, setLozinka] = useState("");
    const [lozinka2, setLozinka2] = useState("");
    const [tip, setTip] = useState("kreator");
    const [greska, setGreska] = useState("");

    function handleSubmit() {
        if (!ime || !prezime || !email || !lozinka) {
            setGreska("Sva polja su obavezna!");
            return;
        }
        if (lozinka !== lozinka2) {
            setGreska("Lozinke se ne poklapaju!");
            return;
        }
        fetch("http://localhost:8080/korisnici", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "authorization": localStorage.getItem("token")
            },
            body: JSON.stringify({ ime, prezime, email, lozinka, tip })
        })
        .then(res => res.json())
        .then(data => {
            if (data.message) {
                setGreska(data.message);
                return;
            }
            navigate('/cms/admin/korisnici');
        });
    }

    return (
        <div>
            <h1>Dodaj korisnika</h1>
            {greska && <p style={{color: 'red'}}>{greska}</p>}
            <input type="text" placeholder="Ime" value={ime} onChange={(e) => setIme(e.target.value)} />
            <br/>
            <input type="text" placeholder="Prezime" value={prezime} onChange={(e) => setPrezime(e.target.value)} />
            <br/>
            <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <br/>
            <select value={tip} onChange={(e) => setTip(e.target.value)}>
                <option value="kreator">Kreator sadržaja</option>
                <option value="admin">Administrator</option>
            </select>
            <br/>
            <input type="password" placeholder="Lozinka" value={lozinka} onChange={(e) => setLozinka(e.target.value)} />
            <br/>
            <input type="password" placeholder="Potvrda lozinke" value={lozinka2} onChange={(e) => setLozinka2(e.target.value)} />
            <br/>
            <button onClick={handleSubmit}>Sačuvaj</button>
            <button onClick={() => navigate('/cms/admin/korisnici')}>Otkaži</button>
        </div>
    );
}

export default KorisnikForma;