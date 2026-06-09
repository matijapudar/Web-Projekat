import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavbarCms from '../NavbarCms';

function KorisnikLista() {
    const [korisnici, setKorisnici] = useState([]);
    const [ukupno, setUkupno] = useState(0);
    const [stranica, setStranica] = useState(1);
    const navigate = useNavigate();
    const limit = 5;

    useEffect(() => {
        fetch("http://localhost:8080/korisnici?stranica=" + stranica, {
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(data => {
            if (data.korisnici) {
                setKorisnici(data.korisnici);
                setUkupno(data.ukupno);
            } else {
                setKorisnici(Array.isArray(data) ? data : []);
            }
        });
    }, [stranica]);

    function obrisi(id) {
        fetch("http://localhost:8080/korisnici/" + id + "/status", {
            method: "PUT",
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(() => {
            setKorisnici(korisnici.map(k => 
                k.id === id ? {...k, status: k.status === 'aktivan' ? 'neaktivan' : 'aktivan'} : k
            ));
        });
    }

    const ukupnoStrana = Math.ceil(ukupno / limit);

    return (
        <div>
            <NavbarCms />
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <h1>Korisnici</h1>
                <button onClick={() => navigate('/cms/admin/korisnici/dodaj')}>+ Dodaj korisnika</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Ime i prezime</th>
                        <th>Email</th>
                        <th>Tip</th>
                        <th>Status</th>
                        <th>Akcije</th>
                    </tr>
                </thead>
                <tbody>
                    {korisnici.map(k => (
                        <tr key={k.id}>
                            <td>{k.ime} {k.prezime}</td>
                            <td>{k.email}</td>
                            <td>{k.tip}</td>
                            <td>{k.status}</td>
                            <td>
                                <button onClick={() => navigate('/cms/admin/korisnici/izmeni/' + k.id)}>Izmeni</button>
                                {k.tip === 'kreator' && (
                                    <button onClick={() => obrisi(k.id)}>
                                        {k.status === 'aktivan' ? 'Deaktiviraj' : 'Aktiviraj'}
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div>
                <button onClick={() => setStranica(stranica - 1)} disabled={stranica === 1}>← Prethodna</button>
                <span> Strana {stranica} od {ukupnoStrana} </span>
                <button onClick={() => setStranica(stranica + 1)} disabled={stranica === ukupnoStrana}>Sledeća →</button>
            </div>
        </div>
    );
}

export default KorisnikLista;