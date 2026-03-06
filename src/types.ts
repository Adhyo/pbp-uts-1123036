export type Status = "Borrowed" | "Available";
export type Kategori = "majalah" | "komik" | "novel";

export interface Buku {
  id?: string | number; 
  judul: string;
  deskripsi: string;
  tahun: number;
  kategori: Kategori;
  status: Status;
  peminjam: string;
  imageUrl: string;
  createdAt: Date;
  updatedAt: Date;
}