import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavbarJavni from './NavbarJavni';

function formatirajDatum(datum) {
    return new Date(datum).toLocaleDateString('sr-RS');
}

function Najcitanije() {
    const [vesti, setVesti] = useState([]);
    const [topReakcije, setTopReakcije] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:8080/vesti/najcitanije")
        .then(res => res.json())
        .then(data => setVesti(Array.isArray(data) ? data : []));

        fetch("http://localhost:8080/reakcije/top")
        .then(res => res.json())
        .then(data => setTopReakcije(Array.isArray(data) ? data : []));
    }, []);

    return (
        <div>
            <NavbarJavni />
            <div style={{display: 'flex', gap: '20px'}}>
                <div style={{flex: 1}}>
                    <h1>Najčitanije vesti</h1>
                    {vesti.map((v, index) => (
                        <div key={v.id}>
                            <h2 onClick={() => navigate('/vest/' + v.id)} style={{cursor: 'pointer'}}>
                                {index + 1}. {v.naslov}
                            </h2>
                            <p>{v.tekst.substring(0, 100)}...</p>
                            <p>Poseta: {v.broj_poseta}</p>
                            <p>{formatirajDatum(v.vreme_objavljivanja)}</p>
                        </div>
                    ))}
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

export default Najcitanije;