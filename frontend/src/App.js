import { HashRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import VestiLista from './components/VestiLista';
import KategorijaLista from './components/cms/KategorijaLista';
import KategorijaForma from './components/cms/KategorijaForma';
import KategorijaIzmena from './components/cms/KategorijaIzmena';
import CmsVestiLista from './components/cms/CmsVestiLista';
import CmsVestiForma from './components/cms/CmsVestiForma';
import CmsVestiIzmena from './components/cms/CmsVestiIzmena';
import KorisnikLista from './components/cms/admin/KorisnikLista';
import KorisnikForma from './components/cms/admin/KorisnikForma';
import KorisnikIzmena from './components/cms/admin/KorisnikIzmena';
import VestDetalji from './components/VestDetalji';
import KategorijaVesti from './components/KategorijaVesti';
import Pretraga from './components/Pretraga';
import Najcitanije from './components/Najcitanije';
import TagVesti from './components/TagVesti';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/vesti" element={<VestiLista />} />
        <Route path="/cms/kategorije" element={<KategorijaLista />} />
        <Route path="/cms/kategorije/dodaj" element={<KategorijaForma />} />
        <Route path="/cms/kategorije/izmeni/:id" element={<KategorijaIzmena />} />
        <Route path="/cms/vesti" element={<CmsVestiLista />} />
        <Route path="/cms/vesti/dodaj" element={<CmsVestiForma />} />
        <Route path="/cms/vesti/izmeni/:id" element={<CmsVestiIzmena />} />
        <Route path="/cms/vesti/kategorija/:id" element={<CmsVestiLista />} />
        <Route path="/cms/admin/korisnici" element={<KorisnikLista />} />
        <Route path="/cms/admin/korisnici/dodaj" element={<KorisnikForma />} />
        <Route path="/cms/admin/korisnici/izmeni/:id" element={<KorisnikIzmena />} />
        <Route path="/vest/:id" element={<VestDetalji />} />
        <Route path="/kategorija/:id" element={<KategorijaVesti />} />
        <Route path="/pretraga" element={<Pretraga />} />
        <Route path="/najcitanije" element={<Najcitanije />} />
        <Route path="/tag/:naziv" element={<TagVesti />} />

      </Routes>
    </HashRouter>
  );
}

export default App;