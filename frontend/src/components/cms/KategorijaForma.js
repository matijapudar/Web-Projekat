import { useState } from "react";
import { useNavigate } from "react-router-dom";

function KategorijaForma() {
    const navigate = useNavigate();
    const [ime, setIme] = useState("");
    const [opis, setOpis] = useState("");
    const [greska, setGreska] = useState("");

    function handleSubmit() {
        if (!ime || !opis) {
            setGreska("Sva polja su obavezna!");
            return;
        }
        fetch("http://localhost:8080/kategorije", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "authorization": localStorage.getItem("token")
            },
            body: JSON.stringify({ ime: ime, opis: opis })
        })
        .then(res => res.json())
        .then(data => {
            if (data.message) {
                setGreska(data.message);
                return;
            }
            navigate('/cms/kategorije');
        });
    }

    return (
        <div>
            <h1>Dodaj kategoriju</h1>
            {greska && <p style={{color: 'red'}}>{greska}</p>}
            <input type="text" placeholder="Ime kategorije" value={ime} onChange={(e) => setIme(e.target.value)} />
            <br/>
            <input type="text" placeholder="Opis" value={opis} onChange={(e) => setOpis(e.target.value)} />
            <br/>
            <button onClick={handleSubmit}>Sačuvaj</button>
            <button onClick={() => navigate('/cms/kategorije')}>Otkaži</button>
        </div>
    );
}

export default KategorijaForma;