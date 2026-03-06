import { Link } from 'react-router-dom';
import type { Buku } from '../types';

interface MenuCardProps {
  buku: Buku;
}

export default function MenuCard({ buku}: MenuCardProps) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', margin: '10px 0', display: 'flex', justifyContent: 'space-between' }}>
      <div>
        {buku.imageUrl && (
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <img 
              src={buku.imageUrl} 
              alt={buku.judul}
              style={{ maxWidth: '300px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
            />
          </div>
      )}
        <h3>{buku.judul}</h3>
        <p>{buku.kategori}</p>
        <p>{buku.deskripsi}</p>
        <p>Status: {buku.status}</p>
      </div>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <Link to={`/detail/${buku.id}`} style={{ textDecoration: 'none', color: 'blue' }}>
          View Detail
        </Link>
        <br />
        <Link to={`/update/${buku.id}`} style={{ textDecoration: 'none', color: 'Yellow' }}>
          Update Buku
        </Link>
      </div>
    </div>
  );
}