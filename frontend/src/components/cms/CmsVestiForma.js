import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function CmsVestiForma() {
    const navigate = useNavigate();
    const [naslov, setNaslov] = useState("");
    const [tekst, setTekst] = useState("");
    const [kategorija_id, setKategorija_id] = useState("");
    const [tagovi, setTagovi] = useState("");
    const [kategorije, setKategorije] = useState([]);
    const [greska, setGreska] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/kategorije", {
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(data => setKategorije(data.kategorije || data));
    }, []);

    function handleSubmit() {
        if (!naslov || !tekst || !kategorija_id) {
            setGreska("Sva polja su obavezna!");
            return;
        }
        setGreska("");
        fetch("http://localhost:8080/vesti", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "authorization": localStorage.getItem("token")
            },
            body: JSON.stringify({ naslov, tekst, kategorija_id, korisnik_id: localStorage.getItem("korisnik_id") })
        })
        .then(res => res.json())
        .then(data => {
            if (data.message) {
                setGreska(data.message);
                return;
            }
            let vestId = data.insertId;
            let tagoviNiz = tagovi.split(',').map(t => t.trim()).filter(t => t !== '');
            
            let promises = tagoviNiz.map(naziv => 
                fetch("http://localhost:8080/tagovi", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "authorization": localStorage.getItem("token")
                    },
                    body: JSON.stringify({ naziv, vest_id: vestId })
                })
            );

            Promise.all(promises).then(() => navigate('/cms/vesti'));
        });
    }

    return (
        <div>
            <h1>Dodaj vest</h1>
            {greska && <p style={{color: 'red'}}>{greska}</p>}
            <input type="text" placeholder="Naslov" value={naslov} onChange={(e) => setNaslov(e.target.value)} />
            <br/>
            <textarea placeholder="Tekst vesti" value={tekst} onChange={(e) => setTekst(e.target.value)} />
            <br/>
            <select value={kategorija_id} onChange={(e) => setKategorija_id(e.target.value)}>
                <option value="">Izaberi kategoriju</option>
                {kategorije.map(k => (
                    <option key={k.id} value={k.id}>{k.ime}</option>
                ))}
            </select>
            <br/>
            <input type="text" placeholder="Tagovi (odvojeni zarezom)" value={tagovi} onChange={(e) => setTagovi(e.target.value)} />
            <br/>
            <button onClick={handleSubmit}>Sačuvaj</button>
            <button onClick={() => navigate('/cms/vesti')}>Otkaži</button>
        </div>
    );
}

export default CmsVestiForma;