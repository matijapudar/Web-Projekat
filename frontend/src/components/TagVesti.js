import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import NavbarJavni from './NavbarJavni';

function formatirajDatum(datum) {
    return new Date(datum).toLocaleDateString('sr-RS');
}

function TagVesti() {
    const { naziv } = useParams();
    const navigate = useNavigate();
    const [vesti, setVesti] = useState([]);
    const [topReakcije, setTopReakcije] = useState([]);
    const [ukupno, setUkupno] = useState(0);
    const [stranica, setStranica] = useState(1);
    const limit = 5;

    useEffect(() => {
        fetch("http://localhost:8080/tagovi/vest/" + naziv + "?stranica=" + stranica)
        .then(res => res.json())
        .then(data => {
            setVesti(data.vesti || []);
            setUkupno(data.ukupno || 0);
        });

        fetch("http://localhost:8080/reakcije/top")
        .then(res => res.json())
        .then(data => setTopReakcije(Array.isArray(data) ? data : []));
    }, [naziv, stranica]);

    const ukupnoStrana = Math.ceil(ukupno / limit);

    return (
        <div>
            <NavbarJavni />
            <div style={{display: 'flex', gap: '20px'}}>
                <div style={{flex: 1}}>
                    <h1>Vesti sa tagom: #{naziv}</h1>
                    {vesti.length === 0 && <p>Nema vesti sa ovim tagom.</p>}
                    {vesti.map(v => (
                        <div key={v.id}>
                            <h2 onClick={() => navigate('/vest/' + v.id)} style={{cursor: 'pointer'}}>{v.naslov}</h2>
                            <p>{v.tekst.substring(0, 100)}...</p>
                            <p>{formatirajDatum(v.vreme_objavljivanja)}</p>
                        </div>
                    ))}
                    <div>
                        <button onClick={() => setStranica(stranica - 1)} disabled={stranica === 1}>← Prethodna</button>
                        <span> Strana {stranica} od {ukupnoStrana} </span>
                        <button onClick={() => setStranica(stranica + 1)} disabled={stranica === ukupnoStrana}>Sledeća →</button>
                    </div>
                </div>
                <div style={{width: '200px'}}>
                    <h3>Najviše reakcija</h3>
                    {topReakcije.map(v => (
                        <p key={v.id} onClick={() => navigate('/vest/' + v.id)}
                            style={{cursor: 'pointer', color: 'blue', marginBottom: '8px'}}>
                            {v.naslov}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TagVesti;