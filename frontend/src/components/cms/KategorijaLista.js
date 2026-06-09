import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import NavbarCms from './NavbarCms';

function KategorijaLista(){
    const [kategorija, setKategorija] = useState([]);
    const [ukupno, setUkupno] = useState(0);
    const [stranica, setStranica] = useState(1);
    const navigate = useNavigate();
    const limit = 5;

    useEffect(() => {
        fetch("http://localhost:8080/kategorije?stranica=" + stranica, {
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(data => {
            if (data.kategorije) {
                setKategorija(data.kategorije);
                setUkupno(data.ukupno);
            } else {
                setKategorija(Array.isArray(data) ? data : []);
            }
        });
    }, [stranica]);

    function obrisi(id){
        fetch("http://localhost:8080/kategorije/" + id, {
            method: "DELETE",
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(data => {
            if (data.message) {
                alert(data.message);
                return;
            }
            setKategorija(kategorija.filter(k => k.id !== id));
        });
    }

    const ukupnoStrana = Math.ceil(ukupno / limit);

    return (
        <div>
            <NavbarCms />
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <h1>Kategorije</h1>
                <button onClick={() => navigate('/cms/kategorije/dodaj')}>+ Dodaj kategoriju</button>
            </div>
            {kategorija.map(k => (
                <div key={k.id} style={{display: 'flex', gap: '20px', marginBottom: '10px'}}>
                    <h2 style={{fontSize: '18px', cursor: 'pointer', color: 'blue'}}
                        onClick={() => navigate('/cms/vesti/kategorija/' + k.id)}>
                        {k.ime}
                    </h2>
                    <p style={{fontSize: '13px', color: 'gray'}}>{k.opis}</p>
                    <button onClick={() => obrisi(k.id)}>Obriši</button>
                    <button onClick={() => navigate('/cms/kategorije/izmeni/' + k.id)}>Izmeni</button>
                </div>
            ))}
            <div>
                <button onClick={() => setStranica(stranica - 1)} disabled={stranica === 1}>← Prethodna</button>
                <span> Strana {stranica} od {ukupnoStrana} </span>
                <button onClick={() => setStranica(stranica + 1)} disabled={stranica === ukupnoStrana}>Sledeća →</button>
            </div>
        </div>
    );
}

export default KategorijaLista;