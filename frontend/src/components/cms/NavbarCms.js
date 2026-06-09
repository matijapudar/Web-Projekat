import { useNavigate } from 'react-router-dom';

function NavbarCms() {
    const navigate = useNavigate();
    const tip = localStorage.getItem("tip");
    const ime = localStorage.getItem("ime");

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("tip");
        localStorage.removeItem("ime");
        sessionStorage.clear();
        navigate('/');
    }

    return (
        <nav>
            <button onClick={() => navigate('/cms/kategorije')}>Kategorije</button>
            <button onClick={() => navigate('/cms/vesti')}>Vesti</button>
            {tip === 'admin' && (
                <button onClick={() => navigate('/cms/admin/korisnici')}>Korisnici</button>
            )}
            <input 
                type="text" 
                placeholder="Pretraga..." 
                onKeyDown={(e) => {
                    if(e.key === 'Enter') navigate('/pretraga?tekst=' + e.target.value)
                }}
            />
            <span>{ime}</span>
            <button onClick={logout}>Odjavi se</button>
        </nav>
    );
}

export default NavbarCms;