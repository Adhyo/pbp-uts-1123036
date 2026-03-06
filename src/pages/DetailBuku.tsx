import { useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DetailBukuu from '../components/DetailBukuu';
import type { Buku } from '../types';

export default function DetailBuku() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [buku, setBuku] = useState<Buku | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchBukuDetail = async () => {
    try {
      const response = await fetch(`/api/buku/${id}`);
      const data = await response.json();
      setBuku(data.data); 
    } catch (error) {
      alert("Gagal mengambil detail buku");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBukuDetail();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!buku) return <p>Buku tidak ditemukan</p>;

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer' }}>
        Kembali ke Daftar Buku
      </button>
      <h1>Detail Buku</h1>  
      <DetailBukuu buku={buku} />
    </div>
  );
}