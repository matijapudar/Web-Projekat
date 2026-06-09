import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import NavbarJavni from './NavbarJavni';
import NavbarCms from './cms/NavbarCms';

function formatirajDatum(datum) {
    return new Date(datum).toLocaleDateString('sr-RS');
}

function VestDetalji() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [vest, setVest] = useState(null);
    const [komentari, setKomentari] = useState([]);
    const [tagovi, setTagovi] = useState([]);
    const [imeAutora, setImeAutora] = useState("");
    const [tekstKomentara, setTekstKomentara] = useState("");
    const [reakcijeVest, setReakcijeVest] = useState({like: 0, dislike: 0});
    const [procitajJos, setProcitajJos] = useState([]);
    const [topReakcije, setTopReakcije] = useState([]);
    const [greskaKomentar, setGreskaKomentar] = useState("");
    const token = localStorage.getItem("token");

    if (!sessionStorage.getItem("sesija_id")) {
        sessionStorage.setItem("sesija_id", Math.random().toString(36).substring(2));
    }
    const sesija_id = sessionStorage.getItem("sesija_id");

    function ucitajReakcijeVest() {
        fetch("http://localhost:8080/reakcije/vest/" + id)
        .then(res => res.json())
        .then(data => {
            let like = 0, dislike = 0;
            if (Array.isArray(data)) {
                data.forEach(r => {
                    if (r.tip === 'like') like = r.broj;
                    if (r.tip === 'dislike') dislike = r.broj;
                });
            }
            setReakcijeVest({like, dislike});
        });
    }

    useEffect(() => {
        fetch("http://localhost:8080/vesti/" + id)
        .then(res => res.json())
        .then(data => setVest(data));

        fetch("http://localhost:8080/tagovi/" + id)
        .then(res => res.json())
        .then(data => setTagovi(Array.isArray(data) ? data : []));

        if (!sessionStorage.getItem("vest_" + id)) {
            fetch("http://localhost:8080/vesti/" + id + "/poseta", { method: "PUT" });
            sessionStorage.setItem("vest_" + id, true);
        }

        fetch("http://localhost:8080/komentari/" + id)
        .then(res => res.json())
        .then(data => setKomentari(Array.isArray(data) ? data : []));

        fetch("http://localhost:8080/tagovi/procitaj-jos/" + id)
        .then(res => res.json())
        .then(data => setProcitajJos(Array.isArray(data) ? data : []));

        fetch("http://localhost:8080/reakcije/top")
        .then(res => res.json())
        .then(data => setTopReakcije(Array.isArray(data) ? data : []));

        fetch("http://localhost:8080/reakcije/vest/" + id)
        .then(res => res.json())
        .then(data => {
            let like = 0, dislike = 0;
            if (Array.isArray(data)) {
                data.forEach(r => {
                    if (r.tip === 'like') like = r.broj;
                    if (r.tip === 'dislike') dislike = r.broj;
                });
            }
            setReakcijeVest({like, dislike});
        });
    }, [id]);

    function reagujNaVest(tip) {
        fetch("http://localhost:8080/reakcije/vest/" + id, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sesija_id, tip })
        })
        .then(res => res.json())
        .then(() => ucitajReakcijeVest());
    }

    function reagujNaKomentar(komentarId, tip, setReakcije) {
        fetch("http://localhost:8080/reakcije/komentar/" + komentarId, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sesija_id, tip })
        })
        .then(res => res.json())
        .then(() => {
            fetch("http://localhost:8080/reakcije/komentar/" + komentarId)
            .then(res => res.json())
            .then(data => {
                let like = 0, dislike = 0;
                if (Array.isArray(data)) {
                    data.forEach(r => {
                        if (r.tip === 'like') like = r.broj;
                        if (r.tip === 'dislike') dislike = r.broj;
                    });
                }
                setReakcije({like, dislike});
            });
        });
    }

    function dodajKomentar() {
        if (!imeAutora || !tekstKomentara) {
            setGreskaKomentar("Sva polja su obavezna!");
            return;
        }
        setGreskaKomentar("");
        fetch("http://localhost:8080/komentari", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ime_autora: imeAutora, tekst: tekstKomentara, vest_id: id })
        })
        .then(res => res.json())
        .then(() => {
            fetch("http://localhost:8080/komentari/" + id)
            .then(res => res.json())
            .then(data => setKomentari(Array.isArray(data) ? data : []));
            setImeAutora("");
            setTekstKomentara("");
        });
    }

    if (!vest) return <p>Učitavanje...</p>;

    return (
        <div style={{display: 'flex', gap: '20px'}}>
            <div style={{flex: 1}}>
                {token ? <NavbarCms /> : <NavbarJavni />}
                <h1>{vest.naslov}</h1>
                <p>{vest.tekst}</p>
                <p>Datum: {formatirajDatum(vest.vreme_objavljivanja)}</p>
                <p>Autor: {vest.ime} {vest.prezime}</p>
                <p>Broj poseta: {vest.broj_poseta}</p>

                <div>
                    <button onClick={() => reagujNaVest('like')}>Like {reakcijeVest.like}</button>
                    <button onClick={() => reagujNaVest('dislike')}>Dislike {reakcijeVest.dislike}</button>
                </div>

                <div>
                    {tagovi.map(t => (
                        <span key={t.naziv} onClick={() => navigate('/tag/' + t.naziv)}
                            style={{cursor: 'pointer', marginRight: '8px', color: 'blue'}}>
                            #{t.naziv}
                        </span>
                    ))}
                </div>

                <h2>Komentari</h2>
                {komentari.map(k => (
                    <KomentarSaReakcijama key={k.id} komentar={k} sesija_id={sesija_id} reagujNaKomentar={reagujNaKomentar} />
                ))}

                <h3>Dodaj komentar</h3>
                {greskaKomentar && <p style={{color: 'red'}}>{greskaKomentar}</p>}
                <input type="text" placeholder="Vaše ime" value={imeAutora} onChange={(e) => setImeAutora(e.target.value)} />
                <br/>
                <textarea placeholder="Tekst komentara" value={tekstKomentara} onChange={(e) => setTekstKomentara(e.target.value)} />
                <br/>
                <button onClick={dodajKomentar}>Pošalji</button>

                <h3>Pročitaj još...</h3>
                {procitajJos.length === 0 && <p>Nema povezanih vesti.</p>}
                {procitajJos.map(v => (
                    <p key={v.id} onClick={() => navigate('/vest/' + v.id)}
                        style={{cursor: 'pointer', color: 'blue'}}>
                        {v.naslov}
                    </p>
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
    );
}

function KomentarSaReakcijama({ komentar, sesija_id, reagujNaKomentar }) {
    const [reakcije, setReakcije] = useState({like: 0, dislike: 0});

    useEffect(() => {
        fetch("http://localhost:8080/reakcije/komentar/" + komentar.id)
        .then(res => res.json())
        .then(data => {
            let like = 0, dislike = 0;
            if (Array.isArray(data)) {
                data.forEach(r => {
                    if (r.tip === 'like') like = r.broj;
                    if (r.tip === 'dislike') dislike = r.broj;
                });
            }
            setReakcije({like, dislike});
        });
    }, [komentar.id]);

    return (
        <div>
            <p><strong>{komentar.ime_autora}</strong> — {formatirajDatum(komentar.datum)}</p>
            <p>{komentar.tekst}</p>
            <button onClick={() => reagujNaKomentar(komentar.id, 'like', setReakcije)}>Like {reakcije.like}</button>
            <button onClick={() => reagujNaKomentar(komentar.id, 'dislike', setReakcije)}>Dislike {reakcije.dislike}</button>
        </div>
    );
}

export default VestDetalji;