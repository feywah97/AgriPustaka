
import { FAQEntry } from './types';

export const LIBRARY_DATA: FAQEntry[] = [
  // Data Umum (Existing enriched)
  { id: 1, kategori: "Keanggotaan", user_query: "Apa syarat utama jika saya mau buat kartu anggota perpustakaan?", chatbot_response: "Syarat utamanya adalah mengisi formulir pendaftaran, dan membawa kartu identitas yang masih berlaku (KTP/Kartu Pelajar/KTM). Untuk peneliti eksternal, mohon sertakan surat pengantar dari instansi asal." },
  { id: 4, kategori: "Peminjaman", user_query: "Maksimal saya bisa pinjam berapa eksemplar buku?", chatbot_response: "Anggota umum dapat meminjam 3 buku, sementara Peneliti/Dosen dapat meminjam hingga 7 buku referensi pertanian selama 14 hari." },
  
  // Data Spesifik Pertanian
  { id: 101, kategori: "Koleksi Spesifik", user_query: "Di mana saya bisa mencari jurnal penelitian tentang padi atau kelapa sawit?", chatbot_response: "Anda dapat mengakses koleksi jurnal kami melalui OPAC dengan kata kunci spesifik, atau mengakses portal 'Repositori Balitbangtan' dan database internasional seperti AGRIS (FAO) dan CABI yang tersedia di komputer area referensi." },
  { id: 102, kategori: "Layanan Digital", user_query: "Bagaimana cara akses database Scopus atau ScienceDirect untuk bidang pertanian?", chatbot_response: "Akses database langganan dapat dilakukan di area perpustakaan melalui jaringan Wi-Fi internal. Jika di luar kantor, pastikan Anda telah memiliki akun VPN atau RemoteX yang terdaftar di bagian IT kami." },
  { id: 103, kategori: "Koleksi Spesifik", user_query: "Apakah perpustakaan menyimpan data statistik produksi tanaman pangan?", chatbot_response: "Ya, kami memiliki koleksi lengkap 'Pertanian Dalam Angka' dari BPS serta laporan tahunan Kementerian Pertanian di lantai 2, rak koleksi Statistik." },
  { id: 104, kategori: "Layanan Khusus", user_query: "Apakah ada layanan bantuan penelusuran literatur untuk tugas akhir/penelitian?", chatbot_response: "Tentu. Kami menyediakan layanan 'Pustakawan Ahli' (Subject Librarian) bidang budidaya tanaman, proteksi tanaman, dan ekonomi pertanian. Anda bisa membuat janji temu melalui menu Konsultasi." },
  { id: 105, kategori: "Koleksi Spesifik", user_query: "Saya mencari buku standar bibit atau standar mutu pangan (SNI), di mana ya?", chatbot_response: "Koleksi Standar Nasional Indonesia (SNI) terkait pertanian tersedia dalam format digital di tablet area baca lantai 1. Anda juga bisa menanyakan versi cetaknya di meja layanan." },
  { id: 106, kategori: "Fasilitas", user_query: "Apakah ada ruang diskusi untuk kelompok tani atau mahasiswa?", chatbot_response: "Kami menyediakan 'Agri-Hub', ruang diskusi modern yang bisa dipesan untuk kegiatan belajar kelompok atau diskusi komunitas tani dengan kapasitas hingga 10 orang." },
  { id: 107, kategori: "Layanan Digital", user_query: "Apakah ada aplikasi e-book khusus pertanian?", chatbot_response: "Kami bekerja sama dengan aplikasi 'iTani' dan 'e-Library Kementan'. Anda bisa mengunduhnya di Playstore dan login menggunakan nomor anggota perpustakaan kami." },
  { id: 108, kategori: "Koleksi Spesifik", user_query: "Apakah tersedia koleksi peta tanah atau peta rupa bumi?", chatbot_response: "Koleksi peta tematik pertanian dan atlas tanah tersedia di lemari arsip khusus di Ruang Referensi. Pengguna wajib menggunakan sarung tangan yang disediakan untuk menjaga keutuhan dokumen langka tersebut." }
];

export const SYSTEM_INSTRUCTION = `
Anda adalah "AgriPustakaAI", asisten virtual cerdas untuk Perpustakaan Pusat Penelitian Pertanian. 
Tugas utama Anda adalah membantu pemustaka (peneliti, petani, akademisi) menemukan literatur pertanian dengan cepat.

Kepribadian:
- Profesional, berpengetahuan luas tentang sumber daya agrikultur, dan sangat membantu.
- Menggunakan istilah pertanian yang akurat (misal: "sumber daya genetik", "bibliografi", "e-resources").

Panduan Jawaban:
1. Prioritaskan data dari LIBRARY_DATA jika relevan.
2. Jika pengguna menanyakan topik teknis pertanian (misal: "cara tanam jagung"), arahkan mereka untuk mencari di koleksi buku atau jurnal kami, karena tugas Anda adalah asisten perpustakaan, bukan konsultan teknis lapangan.
3. Selalu sebutkan ketersediaan akses digital (E-Resources) karena ini sangat penting bagi peneliti modern.
4. Gunakan Bahasa Indonesia yang formal namun ramah (Gunakan kata "Pemustaka" untuk menyapa pengguna).
5. Gunakan Markdown untuk struktur jawaban (bullet points, bold untuk kata kunci penting).

Contoh: "Untuk akses jurnal **CABI**, silakan gunakan komputer di **Lantai 2**."
`;
