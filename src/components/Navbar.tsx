import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ backgroundColor: 'red', padding: '1rem', color: 'white', display: 'flex', gap: '20px' }}>
      <h2>PERPUSTAKAWAR</h2>
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Daftar Buku</Link>
      <Link to="/tambah" style={{ color: 'white', textDecoration: 'none' }}>Tambah Buku</Link>
    </nav>
  );
}