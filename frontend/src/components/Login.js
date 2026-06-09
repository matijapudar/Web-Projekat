import { useState } from "react";
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [lozinka, setLozinka] = useState("");
    const [greska, setGreska] = useState("");
    function handleSubmit() {
    fetch("http://localhost:8080/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, lozinka: lozinka })
    })
    .then(res => res.json())
    .then(data => {
        if (data.token) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("tip", data.tip);
            localStorage.setItem("korisnik_id", data.id);
            localStorage.setItem("ime", data.ime);
            navigate('/cms/kategorije');
        } else {
            setGreska(data.message);
        }
    });
}

    function udjiKaoGost() {
        localStorage.removeItem("token");
        localStorage.removeItem("tip");
        localStorage.removeItem("korisnik_id");
        localStorage.removeItem("ime");
        navigate("/vesti");
    }

    return (
        <div>
            <h2>Prijava</h2>
            {greska && <p style={{color: 'red'}}>{greska}</p>}
            <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <br/>
            <input type="password" placeholder="Lozinka" value={lozinka} onChange={(e) => setLozinka(e.target.value)} />
            <br/>
            
            <button onClick={handleSubmit}>Prijavi se</button>
            <button onClick={udjiKaoGost}>Uđi kao gost</button>
        </div>
    );
}

export default Login;