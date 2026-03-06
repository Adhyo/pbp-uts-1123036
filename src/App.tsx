import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DaftarBuku from './pages/DaftarBuku';
import DetailBuku from './pages/DetailBuku';
// import TambahMenu from './Pages/TambahMenu';
// import UpdateMenu from './pages/UpdateMenu';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<DaftarBuku />} />
        <Route path="/detail/:id" element={<DetailBuku />} />
        {/* <Route path="/tambah" element={<TambahMenu />} /> */}
        {/* <Route path="/update/:id" element={<UpdateMenu />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;