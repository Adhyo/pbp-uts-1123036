import type { Buku } from '../types';

interface DetailBukuuProps {
  buku: Buku;
}

export default function DetailBukuu({ buku }: DetailBukuuProps) {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      {buku.imageUrl && (
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img 
            src={buku.imageUrl} 
            alt={buku.judul}
            style={{ maxWidth: '300px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
          />
        </div>
      )}
      
      <div style={{ border: '1px solid #ccc', padding: '2rem', borderRadius: '8px', backgroundColor: 'black' }}>
        <div style={{ marginBottom: '15px' }}>
          <strong>ID:</strong> {buku.id}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Judul:</strong> {buku.judul}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Deskripsi:</strong> {buku.deskripsi}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Tahun:</strong> {buku.tahun}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Kategori:</strong> <span style={{ textTransform: 'capitalize' }}>{buku.kategori}</span>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Status:</strong> <span style={{ color: buku.status === 'Available' ? 'green' : 'orange' }}>{buku.status}</span>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Peminjam:</strong> {buku.peminjam || 'Tidak ada'}
        </div>
        
        {buku.createdAt && (
          <div style={{ marginBottom: '15px' }}>
            <strong>Dibuat pada:</strong> {new Date(buku.createdAt).toLocaleString('id-ID')}
          </div>
        )}
        
        {buku.updatedAt && (
          <div style={{ marginBottom: '15px' }}>
            <strong>Diperbarui pada:</strong> {new Date(buku.updatedAt).toLocaleString('id-ID')}
          </div>
        )}

        <div style={{ marginBottom: '15px' }}>
            <button onClick={() => buku.id} style={{ color: 'green', cursor: 'pointer' }}>
                Pinjam
            </button>
          </div>
      </div>
    </div>
  );
}