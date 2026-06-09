import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function KategorijaIzmena() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [ime, setIme] = useState("");
    const [opis, setOpis] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/kategorije/" + id, {
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(data => {
            setIme(data.ime);
            setOpis(data.opis);
        });
    }, [id]);

    function handleSubmit() {
        fetch("http://localhost:8080/kategorije/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "authorization": localStorage.getItem("token")
            },
            body: JSON.stringify({ ime: ime, opis: opis })
        })
        .then(res => res.json())
        .then(() => navigate('/cms/kategorije'));
    }

    return (
        <div>
            <h1>Izmeni kategoriju</h1>
            <input type="text" value={ime} onChange={(e) => setIme(e.target.value)} />
            <br/>
            <input type="text" value={opis} onChange={(e) => setOpis(e.target.value)} />
            <br/>
            <button onClick={handleSubmit}>Sačuvaj</button>
            <button onClick={() => navigate('/cms/kategorije')}>Otkaži</button>
        </div>
    );
}

export default KategorijaIzmena;