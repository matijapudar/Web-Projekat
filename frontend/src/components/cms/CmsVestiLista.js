import { useState } from "react";
import { useEffect } from "react";
import { useNavigate, useParams } from 'react-router-dom';
import NavbarCms from './NavbarCms';

function formatirajDatum(datum) {
    return new Date(datum).toLocaleDateString('sr-RS');
}

function CmsVestiLista() {
    const [vesti, setVesti] = useState([]);
    const [ukupno, setUkupno] = useState(0);
    const [stranica, setStranica] = useState(1);
    const navigate = useNavigate();
    const { id } = useParams();
    const limit = 5;

    useEffect(() => {
        let url = id 
            ? "http://localhost:8080/vesti/kategorija/" + id 
            : "http://localhost:8080/vesti/sve?stranica=" + stranica;
        
        fetch(url, {
            headers: {"authorization": localStorage.getItem("token")}
        })
        .then(res => res.json())
        .then(data => {
            if (data.vesti) {
                setVesti(data.vesti);
                setUkupno(data.ukupno);
            } else {
                setVesti(Array.isArray(data) ? data : []);
            }
        });
    }, [id, stranica])

    function obrisi(id){
        fetch("http://localhost:8080/vesti/" + id, {
            method: "DELETE",
            headers: { "authorization": localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(() => {
            setVesti(vesti.filter(v => v.id !== id));
        });
    }

    const ukupnoStrana = Math.ceil(ukupno / limit);

    return (
        <div>
            <NavbarCms />
            <h1>VestiCMS</h1>
            <button onClick={() => navigate('/cms/vesti/dodaj')}>+ Dodaj vest</button>
            <table>
                <thead>
                    <tr>
                        <th>Naslov</th>
                        <th>Autor</th>
                        <th>Datum</th>
                        <th>Akcije</th>
                    </tr>
                </thead>
                <tbody>
                    {vesti.map(v => (
                        <tr key={v.id}>
                            <td onClick={() => navigate('/vest/' + v.id)} style={{cursor: 'pointer', color: 'blue'}}>{v.naslov}</td>
                            <td>{v.ime} {v.prezime}</td>
                            <td>{formatirajDatum(v.vreme_objavljivanja)}</td>
                            <td>
                                <button onClick={() => navigate('/cms/vesti/izmeni/' + v.id)}>Izmeni</button>
                                <button onClick={() => obrisi(v.id)}>Obriši</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {!id && (
                <div>
                    <button onClick={() => setStranica(stranica - 1)} disabled={stranica === 1}>← Prethodna</button>
                    <span> Strana {stranica} od {ukupnoStrana} </span>
                    <button onClick={() => setStranica(stranica + 1)} disabled={stranica === ukupnoStrana}>Sledeća →</button>
                </div>
            )}
        </div>
    );
}

export default CmsVestiLista;