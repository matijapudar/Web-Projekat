import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function NavbarJavni() {
    const navigate = useNavigate();
    const [kategorije, setKategorije] = useState([]);

useEffect(() => {
    fetch("http://localhost:8080/kategorije/sve")
    .then(res => res.json())
    .then(data => setKategorije(Array.isArray(data) ? data : []));
}, []);

    return (
        <nav>
            <button onClick={() => navigate('/vesti')}>Početna</button>
            <button onClick={() => navigate('/najcitanije')}>Najčitanije</button>
            {kategorije.map(k => (
                <button key={k.id} onClick={() => navigate('/kategorija/' + k.id)}>{k.ime}</button>
            ))}
            <input 
                type="text" 
                placeholder="Pretraga..." 
                onKeyDown={(e) => {
                    if(e.key === 'Enter') navigate('/pretraga?tekst=' + e.target.value)
                }}
            />
            <button onClick={() => navigate('/')}>Prijava</button>
        </nav>
    );
}

export default NavbarJavni;