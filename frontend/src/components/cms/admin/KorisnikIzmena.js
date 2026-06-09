import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function KorisnikIzmena() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [ime, setIme] = useState("");
    const [prezime, setPrezime] = useState("");
    const [email, setEmail] = useState("");
    const [tip, setTip] = useState("kreator");

    useEffect(() => {
        fetch("http://localhost:8080/korisnici/" + id, {
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(data => {
            setIme(data.ime);
            setPrezime(data.prezime);
            setEmail(data.email);
            setTip(data.tip);
        });
    }, [id]);

    function handleSubmit() {
        fetch("http://localhost:8080/korisnici/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "authorization": localStorage.getItem("token")
            },
            body: JSON.stringify({ ime, prezime, email, tip })
        })
        .then(res => res.json())
        .then(() => navigate('/cms/admin/korisnici'));
    }

    return (
        <div>
            <h1>Izmeni korisnika</h1>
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
            <button onClick={handleSubmit}>Sačuvaj</button>
            <button onClick={() => navigate('/cms/admin/korisnici')}>Otkaži</button>
        </div>
    );
}

export default KorisnikIzmena;