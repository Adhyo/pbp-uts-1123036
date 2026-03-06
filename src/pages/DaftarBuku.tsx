import { useEffect, useState} from 'react';
import Bukuu from '../components/Bukuu';
import type { Buku } from '../types';

export default function DaftarBuku() {
  const [menus, setMenus] = useState<Buku[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMenus = async () => {
    try {
      const response = await fetch('/api/buku');
      const data = await response.json();
      setMenus(data.data || data); 
    } catch (error) {
      alert("Gagal mengambil data menu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);



  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Daftar Buku</h1>
      {menus.length === 0 ? (
        <p>Tidak ada menu ditemukan.</p>
      ) : (
        menus.map((menu) => (
          <Bukuu key={menu.id} buku={menu} />
        ))
      )}
    </div>
  );
}