import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import NavbarJavni from './NavbarJavni';
import NavbarCms from './cms/NavbarCms';

function Pretraga() {
    const [vesti, setVesti] = useState([]);
    const [ukupno, setUkupno] = useState(0);
    const [stranica, setStranica] = useState(1);
    const navigate = useNavigate();
    const location = useLocation();
    const token = localStorage.getItem("token");
    const params = new URLSearchParams(location.search);
    const tekst = params.get('tekst');
    const limit = 5;

    useEffect(() => {
        if (tekst) {
            fetch("http://localhost:8080/vesti/pretraga?tekst=" + tekst + "&stranica=" + stranica)
            .then(res => res.json())
            .then(data => {
                if (data.vesti) {
                    setVesti(data.vesti);
                    setUkupno(data.ukupno);
                } else {
                    setVesti(Array.isArray(data) ? data : []);
                }
            });
        }
    }, [tekst, stranica]);

    const ukupnoStrana = Math.ceil(ukupno / limit);

    return (
        <div>
            {token ? <NavbarCms /> : <NavbarJavni />}
            <h1>Rezultati pretrage: "{tekst}"</h1>
            {vesti.length === 0 && <p>Nema rezultata.</p>}
            {vesti.map(v => (
                <div key={v.id}>
                    <h2 onClick={() => navigate('/vest/' + v.id)} style={{cursor: 'pointer'}}>{v.naslov}</h2>
                    <p>{v.tekst.substring(0, 100)}...</p>
                </div>
            ))}
            {ukupnoStrana > 1 && (
                <div>
                    <button onClick={() => setStranica(stranica - 1)} disabled={stranica === 1}>← Prethodna</button>
                    <span> Strana {stranica} od {ukupnoStrana} </span>
                    <button onClick={() => setStranica(stranica + 1)} disabled={stranica === ukupnoStrana}>Sledeća →</button>
                </div>
            )}
        </div>
    );
}

export default Pretraga;