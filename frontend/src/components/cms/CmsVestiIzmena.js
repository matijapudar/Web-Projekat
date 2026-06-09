import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function CmsVestiIzmena() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [naslov, setNaslov] = useState("");
    const [tekst, setTekst] = useState("");
    const [kategorija_id, setKategorija_id] = useState("");
    const [kategorije, setKategorije] = useState([]);
    const [tagovi, setTagovi] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/kategorije", {
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(data => setKategorije(data.kategorije || data));

        fetch("http://localhost:8080/vesti/" + id, {
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(data => {
            setNaslov(data.naslov);
            setTekst(data.tekst);
            setKategorija_id(data.kategorija_id);
        });

        fetch("http://localhost:8080/tagovi/" + id)
        .then(res => res.json())
        .then(data => {
            if (Array.isArray(data)) {
                setTagovi(data.map(t => t.naziv).join(', '));
            }
        });
    }, [id]);

    function handleSubmit() {
        fetch("http://localhost:8080/vesti/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "authorization": localStorage.getItem("token")
            },
            body: JSON.stringify({ naslov, tekst, kategorija_id: parseInt(kategorija_id) })
        })
        .then(res => res.json())
        .then(() => {
            fetch("http://localhost:8080/tagovi/" + id, {
                method: "DELETE",
                headers: { "authorization": localStorage.getItem("token") }
            })
            .then(() => {
                let tagoviNiz = tagovi.split(',').map(t => t.trim()).filter(t => t !== '');
                let promises = tagoviNiz.map(naziv =>
                    fetch("http://localhost:8080/tagovi", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "authorization": localStorage.getItem("token")
                        },
                        body: JSON.stringify({ naziv, vest_id: id })
                    })
                );
                Promise.all(promises).then(() => navigate('/cms/vesti'));
            });
        });
    }

    return (
        <div>
            <h1>Izmeni vest</h1>
            <input type="text" value={naslov} onChange={(e) => setNaslov(e.target.value)} />
            <br/>
            <textarea value={tekst} onChange={(e) => setTekst(e.target.value)} />
            <br/>
            <select value={kategorija_id} onChange={(e) => setKategorija_id(parseInt(e.target.value))}>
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

export default CmsVestiIzmena;