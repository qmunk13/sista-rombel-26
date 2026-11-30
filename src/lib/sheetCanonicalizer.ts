/**
 * Shared Canonical Sheet Schema & Row Coalescer
 * Used by both server.ts (Supabase Primary + GAS Backup) and frontend sync/serializers
 * to prevent duplicate keys, legacy lowercase aliases, or stray columns from polluting
 * Supabase `erp_sheet_records` or Google Spreadsheet sheets.
 */

export const CANONICAL_SHEET_SCHEMAS: Record<string, string[]> = {
  LOG: ["LogID", "UserID", "Username", "Tanggal", "Aktivitas", "Modul", "IP", "Device", "Browser", "CreatedAt"],
  AUDIT_LOG: ["AuditID", "UserID", "Username", "Tabel", "RecordID", "Field", "ValueLama", "ValueBaru", "Tanggal", "CreatedAt"],
  SESSIONS: ["SessionID", "UserID", "Username", "Token", "IPAddress", "Device", "LoginAt", "ExpiredAt", "Status"],
  NOTIFIKASI: ["NotifID", "UserID", "Judul", "Pesan", "Tipe", "Link", "IsRead", "DibacaPada", "CreatedAt"],
  SISWA: [
    "NoPDKT", "TahunMasuk", "NISN", "NamaLengkap", "JenisKelamin", "TempatLahir", "TanggalLahir", "NIK",
    "AnakKe", "Saudara", "Agama", "GolonganDarah", "TinggiBadan", "BeratBadan", "Prestasi", "Hobi",
    "CatatanPenting", "Alamat", "RT", "RW", "Kelurahan", "Kecamatan", "Kota", "Provinsi", "KodePos",
    "JenisTinggal", "AlatTransportasi", "NomorHP", "Email", "AsalSekolah", "SKHUN", "PenerimaKPS",
    "PenerimaKJP", "NomorKJP", "BankKJP", "NoRekeningKJP", "PenerimaPIP", "NomorPIP", "PenerimaSantunan",
    "PasFoto", "NomorKartuKeluarga", "NamaAyah", "NIKAyah", "TempatLahirAyah", "TanggalLahirAyah",
    "PendidikanAyah", "PekerjaanAyah", "PenghasilanAyah", "TeleponAyah", "StatusAyah", "NamaIbu",
    "NIKIbu", "TempatLahirIbu", "TanggalLahirIbu", "PendidikanIbu", "PekerjaanIbu", "PenghasilanIbu",
    "TeleponIbu", "StatusIbu", "StatusYatim", "NamaWali", "TempatLahirWali", "TanggalLahirWali",
    "PendidikanWali", "PekerjaanWali", "PenghasilanWali", "Hubungan", "TeleponWali", "AktaKelahiran",
    "KartuKeluarga", "KIA", "KTPAyah", "KTPIbu", "Ijazah", "SKL", "KTPWali", "Rapor", "SuratPindah",
    "SuratKeterangan", "SuratDomisili", "SKTMUrl", "KartuKJPUrl", "BukuRekeningKJPUrl",
    "SuratKematianAyahUrl", "SuratKematianIbuUrl", "StatusBekerja", "KelompokBelajar", "CatatanSosial",
    "FormPendaftaran", "SPernyataan", "SKesanggupan", "BerkasLainnya", "Status", "KelasSaatIni",
    "2023", "2024", "2025", "2026", "2027"
  ],
  ORANG_TUA: ["OrtuID", "SiswaID", "NamaSiswa", "NISN", "Hubungan", "Nama", "NIK", "TempatLahir", "TanggalLahir", "Pendidikan", "Pekerjaan", "Penghasilan", "NoHP", "Alamat", "StatusHidup", "CreatedAt", "UpdatedAt"],
  YATIM_PIATU: ["YatimID", "NoPDKT", "NISN", "NamaSiswa", "Kelas", "StatusYatim", "NamaAyah", "StatusAyah", "NamaIbu", "StatusIbu", "NamaWali", "NoHPWali", "Alamat", "PenerimaKPS_PIP", "PenerimaPIP", "NomorPIP", "PenerimaKJP", "NomorKJP", "BankKJP", "NoRekeningKJP", "PenerimaSantunan", "SKTMUrl", "Keterangan", "CreatedAt", "UpdatedAt"],
  REKAP_SISWA_KELURAHAN: ["RekapKelurahanID", "NamaSiswa", "NISN", "RW", "RT", "Kelurahan", "Kecamatan", "Kota", "Kelas", "Status", "JenisKelamin", "Alamat", "NamaAyah", "NamaIbu", "NoHP", "StatusYatim", "CreatedAt", "UpdatedAt"],
  PRESTASI_SISWA: ["PrestasiID", "SiswaID", "NISN", "NamaSiswa", "Kelas", "NamaPrestasi", "Bidang", "Tingkat", "Peringkat", "Tahun", "Penyelenggara", "NoSertifikat", "SertifikatUrl", "PoinReward", "Status", "CreatedAt"],
  KENAIKAN_KELAS: ["KenaikanID", "SiswaID", "NISN", "NamaSiswa", "KelasAsal", "KelasTujuan", "TahunAjaran", "Semester", "StatusKenaikan", "CatatanKeputusan", "TanggalProses", "CreatedAt", "UpdatedAt", "TAHUNMASUK"],
  KELULUSAN: ["KelulusanID", "SiswaID", "NISN", "NamaSiswa", "KelasTerakhir", "TahunLulus", "NomorSKL", "NomorIjazah", "NilaiAkhir", "Predikat", "StatusKelulusan", "Keterangan", "TanggalLulus", "CreatedAt", "UpdatedAt"],
  ALUMNI: ["AlumniID", "Nama", "NISN", "JenisKelamin", "KelasTerakhir", "TahunLulus", "StatusLanjut", "NamaKampus_Instansi", "Jurusan_Pekerjaan", "Kontak", "Email", "Alamat", "CreatedAt"],
  GURU: ["GuruID", "NIK", "NIP", "NUPTK", "Nama", "Gelar", "JenisKelamin", "TempatLahir", "TanggalLahir", "Agama", "Alamat", "NoHP", "Email", "Jabatan", "WaliKelas", "StatusKepegawaian", "Pendidikan", "Jurusan", "TMT", "Status", "Foto", "CreatedAt", "UpdatedAt"],
  JABATAN_GTK: ["JabatanID", "NamaJabatan", "TugasUtama", "Eselon_Tingkat", "BebanJam", "Keterangan", "Status", "CreatedAt", "UpdatedAt"],
  RIWAYAT_MENGAJAR: ["RiwayatID", "GuruID", "NamaGuru", "TahunAjaran", "Semester", "Mapel", "Kelas", "JumlahJam", "StatusSK", "NoSKMengajar", "CreatedAt"],
  FORM_FIELDS: ["key", "label", "type", "grid", "required", "show", "options", "modul", "formId", "placeholder", "urutan", "keterangan"],
  SPMB_PENDAFTAR: ["NoRegistrasi", "NamaCalonSiswa", "NISN", "NIK", "JenisKelamin", "TempatLahir", "TanggalLahir", "Agama", "Alamat", "NamaAyah", "NamaIbu", "Kontak", "JalurMasuk", "AsalSekolah", "StatusBerkas", "SkorSeleksi", "HasilKeputusan", "NoPDKT", "KelompokMPLS", "StatusDaftarUlang", "UkuranSeragam", "TanggalDaftar", "CreatedAt"],
  SPMB_VERIFIKASI: ["VerifikasiID", "NoRegistrasi", "NamaCalonSiswa", "NISN", "StatusBerkas", "AktaKelahiran", "KartuKeluarga", "Ijazah", "KTPOrtu", "PasFoto", "SuratPernyataan", "CatatanVerifikasi", "Verifikator", "TanggalVerifikasi"],
  SPMB_SELEKSI: ["SeleksiID", "NoRegistrasi", "NamaCalonSiswa", "NISN", "JalurMasuk", "NilaiAkademik", "NilaiWawancara", "NilaiPrestasi", "NilaiTesTulis", "SkorSeleksi", "Ranking", "Rekomendasi", "StatusSeleksi"],
  SPMB_PENGUMUMAN: ["PengumumanID", "NoRegistrasi", "NamaCalonSiswa", "NISN", "JalurMasuk", "SkorSeleksi", "HasilKeputusan", "NomorSK", "TanggalPengumuman", "CatatanKelulusan"],
  SPMB_DAFTAR_ULANG: ["DaftarUlangID", "NoRegistrasi", "NamaCalonSiswa", "NISN", "NoPDKT", "KelasDiterima", "KelompokMPLS", "StatusDaftarUlang", "TanggalDaftarUlang", "UkuranSeragam", "PembayaranAwal", "Catatan"],
  DAPODIK_VALIDASI: ["ValidasiID", "SiswaID", "NISN", "NIK", "NoKK", "NamaSiswa", "NamaIbuKandung", "TanggalLahir", "StatusDapodik", "CatatanInvalid", "TglValidasi", "UpdatedAt", "TahunAjaran", "Buktiterdaftar"],
  TAHUN_AJARAN: ["TAID", "Nama", "TahunMulai", "TahunSelesai", "TanggalMulai", "TanggalSelesai", "Aktif"],
  SEMESTER: ["SemesterID", "Nama", "TahunAjaranID", "TahunPelajaran", "Semester", "TanggalMulai", "TanggalSelesai", "Aktif"],
  JENJANG: ["JenjangID", "Kode", "NamaJenjang", "TingkatAwal", "TingkatTengah", "TingkatAkhir", "Keterangan", "Aktif"],
  KELAS: ["KelasID", "NamaKelas", "JenjangID", "Tingkat", "WaliKelasID", "NamaWaliKelas", "NamaTutor", "Ruangan", "Kapasitas", "TahunAjaran", "Status"],
  MAPEL: ["MapelID", "Kode", "NamaMapel", "Kategori", "KKM", "GuruID", "GuruPengampu", "Jenjang", "Kelas", "Kelompok", "Fase", "BebanJP", "Status"],
  HARI_LIBUR: ["HariLiburID", "Tanggal", "TanggalSelesai", "Nama", "Jenis", "TahunAjaran", "Keterangan"],
  JADWAL: ["JadwalID", "Hari", "JamMulai", "JamSelesai", "KelasID", "NamaKelas", "MapelID", "NamaMapel", "GuruID", "NamaGuru", "Ruangan", "TAID", "SemesterID", "Status", "KategoriBelajar", "MateriPokok", "KodeModul", "TemaModul", "CreatedAt", "UpdatedAt"],
  AGENDA: ["AgendaID", "Tanggal", "GuruID", "NamaGuru", "MapelID", "NamaMapel", "KelasID", "NamaKelas", "JamKe", "MateriPokok", "KegiatanPembelajaran", "KehadiranSiswa", "Hambatan", "TindakLanjut", "Status", "CreatedAt", "UpdatedAt"],
  ABSENSI: ["AbsenID", "Tanggal", "SiswaID", "NISN", "NamaSiswa", "KelasID", "NamaKelas", "JamMasuk", "JamPulang", "Status", "Keterangan", "Lokasi", "Latitude", "Longitude", "QRCode", "PetugasID", "CreatedAt", "UpdatedAt"],
  ABSENSI_GURU: ["AbsenGuruID", "Tanggal", "GuruID", "NIP", "NamaGuru", "JamMasuk", "JamPulang", "Status", "Lokasi", "Latitude", "Longitude", "Keterangan", "CreatedAt", "UpdatedAt"],
  PERIZINAN: ["IzinID", "Tanggal", "TipePengaju", "SiswaID", "NISN", "NamaSiswa", "Kelas", "GuruID", "NIP", "NamaGuru", "JenisIzin", "Keterangan", "TanggalMulai", "TanggalSelesai", "BuktiSuratUrl", "StatusPersetujuan", "DisetujuiOleh", "CreatedAt", "UpdatedAt"],
  IZIN_SAKIT_SISWA: ["IzinID", "SiswaID", "NISN", "NamaSiswa", "Kelas", "TanggalMulai", "TanggalSelesai", "JenisIzin", "Alasan", "BuktiSuratUrl", "StatusPersetujuan", "DisetujuiOleh", "Catatan", "CreatedAt"],
  IZIN_CUTI_GURU: ["CutiID", "GuruID", "NIP", "NamaGuru", "TanggalMulai", "TanggalSelesai", "JenisCuti", "Alasan", "LampiranUrl", "StatusPersetujuan", "DisetujuiOleh", "Catatan", "CreatedAt"],
  REKAP_PRESENSI: ["RekapID", "PeriodeBulan", "TahunAjaran", "Semester", "Kelas", "SiswaID", "NISN", "NamaSiswa", "Hadir", "Izin", "Sakit", "Alpa", "Terlambat", "PersentaseHadir"],
  QR_LOG: ["QRLogID", "Tanggal", "Waktu", "UserID", "NISN_NIP", "NamaPengguna", "Peran", "QRCode", "TipeScan", "Latitude", "Longitude", "Device", "Browser", "Status", "Keterangan", "CreatedAt"],
  BANK_SOAL: ["BankSoalID", "Mapel", "Kelas", "Kurikulum", "JenisAsesmen", "Durasi", "Guru", "JumlahSoal", "TipeSoal", "Kesulitan", "FolderDriveGambar", "Status", "SoalJSON", "CreatedAt", "UpdatedAt", "KKM", "AcakSoal", "AcakOpsi", "TampilkanNilai", "Token", "TahunAjaran", "Semester", "Jenjang", "Topik", "KodeSubTugas", "SilabusID", "SilabusNo", "Bab", "SubBab", "TemaModul", "Judul", "NamaPaket", "JenisUjian", "StatusValidasi", "VersiSoal", "TotalBobot", "TopikSubTugas"],
  UJIAN: ["UjianID", "BankSoalID", "NamaUjian", "Mapel", "Kelas", "JenisUjian", "Tanggal", "JamMulai", "JamSelesai", "Durasi", "Peserta", "Proktor", "JumlahSoal", "AcakSoal", "AcakOpsi", "TampilkanNilai", "Token", "Status", "NilaiRataRata", "CreatedAt", "UpdatedAt", "KKM", "TahunAjaran", "Semester", "Jenjang", "DurasiMenit", "BatasPelanggaran"],
  TOKEN: ["TokenID", "UjianID", "NamaUjian", "Kelas", "Token", "Tanggal", "JamMulai", "JamSelesai", "DurasiMenit", "Status", "CreatedAt"],
  SOAL: ["DetailSoalID", "UjianID", "BankSoalID", "MataPelajaran", "Kelas", "Jenjang", "NomorSoal", "Pertanyaan", "LinkGambar", "GambarIlustrasiUrl", "FolderDriveGambar", "KategoriIlustrasi", "TipeSoal", "PilihanA", "PilihanB", "PilihanC", "PilihanD", "PilihanE", "KunciJawaban", "PembahasanRasional", "Bobot", "CreatedAt", "TingkatKesulitan", "Stimulus", "Kompetensi", "AcakOpsi", "AudioUrl", "KunciAlternatif", "StatusSoal", "UpdatedAt", "TugasID", "SilabusID", "KodeSubTugas", "TemaModul", "TopikSubTugas", "OptionsJSON", "Rubrik", "ContohJawaban", "SumberMateri", "Semester", "IsRequired"],
  JAWABAN: ["JawabanID", "UjianID", "SiswaID", "NISN", "NamaSiswa", "Kelas", "BankSoalID", "NomorSoal", "JawabanSiswa", "KunciJawaban", "IsCorrect", "Nilai", "Tanggal", "CreatedAt"],
  DRAFT_JAWABAN: ["DraftID", "UjianID", "SiswaID", "NISN", "Username", "JawabanJSON", "SisaWaktu", "LastSync", "Timestamp"],
  LOG_UJIAN: ["LogUjianID", "UjianID", "SiswaID", "NISN", "NamaSiswa", "Jenjang", "Kelas", "Waktu", "Aktivitas", "Pelanggaran", "Token", "IPAddress", "Status", "DeviceInfo", "Browser", "Keterangan"],
  HASIL_UJIAN: ["HasilUjianID", "UjianID", "NamaUjian", "SiswaID", "NISN", "NamaSiswa", "Kelas", "Benar", "Salah", "TotalSoal", "Nilai", "Ranking", "StatusTuntas", "WaktuSelesai", "CreatedAt", "NilaiMentah", "Pelanggaran", "Durasi", "IdJadwal", "JawabanDetailJSON", "Kosong", "Predikat", "Penalti"],
  ANALISIS_SOAL: ["AnalisisID", "UjianID", "BankSoalID", "SoalID", "NomorSoal", "TingkatKesukaran", "DayaPembeda", "StatusSoal", "KunciJawaban", "JumlahPeserta", "BenarA", "BenarB", "BenarC", "BenarD", "BenarE", "Rekomendasi", "CreatedAt", "UpdatedAt"],
  TUGAS: ["TugasID", "Judul", "Mapel", "Kelas", "Guru", "Tenggat", "Kategori", "Petunjuk", "Kumpul", "TotalSiswa", "Status", "NilaiRataRata", "CreatedAt", "UpdatedAt", "TanggalMulai", "PublishStatus", "ShowScoreToStudent", "SilabusID", "KodeSubTugas", "TemaModul", "TopikSubTugas", "Semester", "FileUrl", "FileName", "JumlahSoal"],
  PENGUMPULAN_TUGAS: ["PengumpulanID", "TugasID", "JudulTugas", "SiswaID", "NISN", "NamaSiswa", "Kelas", "Status", "Nilai", "CatatanGuru", "FileUrl", "WaktuKumpul", "CreatedAt", "KodeSubTugas", "Mapel", "SkorObjektif", "SkorEsai", "NilaiAkhir", "StatusPenilaianEsai", "AlasanNilaiAi", "AnswersJSON", "WaktuMulai", "UpdatedAt"],
  MATERI_DIGITAL: ["MateriID", "Judul", "Mapel", "Kelas", "Guru", "Deskripsi", "FileUrl", "TipeMateri", "UkuranFile", "Status", "CreatedAt"],
  CP_ATP: ["CpaID", "Mapel", "Fase", "Elemen", "CapaianPembelajaran", "TujuanPembelajaran", "AlurTujuan", "Kelas", "Semester"],
  NILAI: ["NilaiID", "SiswaID", "NISN", "NamaSiswa", "Kelas", "Mapel", "Guru", "Semester", "TahunAjaran", "TipePenilaian", "SumberNilai", "JudulPenilaian", "NilaiAngka", "NilaiFormatif_TP", "NilaiUTS_STS", "NilaiUAS_SAS", "NilaiAkhir", "KKM", "Predikat", "CapaianKompetensi", "StatusTuntas", "Keterangan", "TanggalPenilaian", "CreatedAt", "UpdatedAt"],
  RAPOR: ["RaporID", "SiswaID", "NISN", "NamaSiswa", "Kelas", "Semester", "TahunAjaran", "NilaiRataRata", "Ranking", "StatusKenaikan", "CatatanWaliKelas", "TanggalRapor", "CreatedAt", "UpdatedAt"],
  MASTER_SILABUS: ["id", "no", "kodeJenjang", "Jenjang", "kelas", "semester", "kodeMapel", "NamaMapel", "noModul", "temaModul", "subKe", "kodeSubTugas", "topikSubTugas", "status", "keterangan", "fileUrl", "fileName"],
  KURIKULUM_MODUL: ["id", "noModul", "kodeModul", "judulModul", "kodeMapel", "NamaMapel", "Jenjang", "kelas", "semester", "Unit", "materiPokok"],
  BIAYA: ["No", "BiayaID", "KodeBiaya", "NamaBiaya", "Kategori", "Jenjang", "Target_Kelas", "KelasID", "SiswaID", "NamaSiswa", "Nominal", "Periode", "Wajib", "Status", "Keterangan", "CreatedAt", "UpdatedAt"],
  TAGIHAN: ["TagihanID", "NoPDKT", "NamaSiswa", "Kelas", "KodeBiaya", "NamaBiaya", "TahunAjaran", "Semester", "TanggalTagihan", "JatuhTempo", "Nominal", "Diskon", "TotalTagihan", "TanggalBayar", "TotalBayar", "SisaTagihan", "Status", "Keterangan"],
  PEMBAYARAN: ["PembayaranID", "TagihanID", "InvoiceID", "SiswaID", "NamaSiswa", "Kelas", "Tanggal", "MetodePembayaran", "Nominal", "Status", "Catatan"],
  INVOICE: ["InvoiceID", "PembayaranID", "TagihanID", "SiswaID", "NamaSiswa", "Kelas", "Tanggal", "MetodePembayaran", "Total", "Status", "Catatan"],
  TABUNGAN: ["No", "TabunganID", "SiswaID", "NISN", "NamaSiswa", "Kelas", "Tanggal", "Jenis", "Debit", "Kredit", "SaldoSebelumnya", "SaldoAkhir", "PetugasID", "Keterangan", "Status", "CreatedAt"],
  KAS: ["KasID", "Tanggal", "Kategori", "Jenis", "Masuk", "Keluar", "Nominal", "Keterangan", "Petugas", "Referensi", "Status", "CreatedAt", "UpdatedAt"],
  PENGELUARAN: ["PengeluaranID", "Tanggal", "Kategori", "NamaPengeluaran", "Nominal", "Penerima", "MetodePembayaran", "BuktiUrl", "PetugasID", "Keterangan", "Status", "CreatedAt", "UpdatedAt"],
  JURNAL_UMUM: ["JurnalID", "Tanggal", "KodeAkun", "NamaAkun", "Keterangan", "Debit", "Kredit", "Referensi", "UserID", "CreatedAt", "UpdatedAt"],
  BIMBINGAN: ["BimbinganID", "Tanggal", "Waktu", "SiswaID", "NISN", "NamaSiswa", "Kelas", "GuruBKID", "Konselor", "JenisBimbingan", "PokokMasalah", "Urgensi", "HasilTindakLanjut", "Status", "CatatanRahasia", "CreatedAt", "UpdatedAt"],
  PELANGGARAN: ["PelanggaranID", "Tanggal", "Jam", "SiswaID", "NISN", "NamaSiswa", "Kelas", "Klasifikasi", "BentukPelanggaran", "Poin", "Sanksi", "PetugasPelapor", "Status", "TindakLanjutOrtu", "CreatedAt", "UpdatedAt"],
  KARTU_POIN_SISWA: ["KartuID", "SiswaID", "NISN", "NamaSiswa", "Kelas", "TotalPoinPelanggaran", "TotalPoinPrestasi", "PoinBersih", "StatusPeringatan", "RekomendasiTindakan", "UpdatedAt"],
  BARANG: ["BarangID", "KodeBarang", "NamaBarang", "Kategori", "KlasifikasiKib", "Jumlah", "Satuan", "Lokasi", "Kondisi", "SumberDana", "TahunPerolehan", "HargaPerolehan", "PenanggungJawab", "Spesifikasi", "QRCode", "Status", "CreatedAt", "UpdatedAt"],
  PEMELIHARAAN: ["PemeliharaanID", "NoTiket", "BarangID", "KodeBarang", "NamaBarang", "Lokasi", "TglLapor", "Pelapor", "DeskripsiKerusakan", "TingkatKerusakan", "TindakanPerbaikan", "TeknisiVendor", "EstimasiBiaya", "Status", "TglSelesai", "KeteranganHasil", "CreatedAt", "UpdatedAt"],
  PEMINJAMAN_BARANG: ["PeminjamanBarangID", "NoPeminjaman", "NamaPeminjam", "RolePeminjam", "KelasAtauUnit", "Kontak", "BarangID", "NamaBarang", "Jumlah", "TglPinjam", "TglKembaliRencana", "TglKembaliRealisasi", "Keperluan", "Status", "Petugas", "CatatanKondisi", "CreatedAt", "UpdatedAt"],
  SURAT_MASUK: ["SuratMasukID", "NoAgenda", "NoSuratAsal", "TanggalSurat", "TanggalDiterima", "Pengirim", "KategoriPengirim", "Perihal", "Sifat", "StatusDisposisi", "InstruksiDisposisi", "DiteruskanKepada", "TenggatWaktu", "CatatanKepsek", "LampiranNama", "LampiranUrl", "PenerimaBerkas", "CreatedAt"],
  SURAT_KELUAR: ["SuratKeluarID", "NoSurat", "KodeKlasifikasi", "TanggalSurat", "JenisSurat", "Penerima", "AlamatPenerima", "Perihal", "IsiSurat", "Penandatangan", "JabatanPenandatangan", "Status", "SiswaID", "NamaSiswa", "NISN", "Kelas", "Keperluan", "Tembusan", "CreatedAt"],
  FILE: ["FileID", "Kategori", "Modul", "NamaFile", "NamaAsli", "URL", "Ukuran", "TipeFile", "UploadBy", "TanggalUpload", "Status", "Keterangan", "CreatedAt", "UpdatedAt"],
  ARSIP: ["ArsipID", "NomorDokumen", "JudulDokumen", "Kategori", "TahunAjaran", "TahunTerbit", "FormatFile", "UkuranFile", "FileUrl", "Pengunggah", "TingkatAkses", "Deskripsi", "Tags", "Status", "Keterangan", "CreatedAt", "UpdatedAt"],
  BUKU: ["BukuID", "KodeBuku", "ISBN", "Judul", "Pengarang", "Penerbit", "TahunTerbit", "Kategori", "LokasiRak", "StokTotal", "StokTersedia", "Deskripsi", "CoverUrl", "Status", "CreatedAt", "UpdatedAt"],
  PEMINJAMAN: ["PeminjamanID", "KodePeminjaman", "BukuID", "JudulBuku", "PeminjamID", "NamaPeminjam", "TipePeminjam", "KelasOrDepartemen", "TanggalPinjam", "TenggatKembali", "TanggalKembali", "Status", "Denda", "Catatan", "PetugasID", "CreatedAt", "UpdatedAt"],
  DENDA: ["DendaID", "PeminjamanID", "KodePeminjaman", "NamaPeminjam", "JudulBuku", "Tanggal", "Nominal", "Status", "TanggalBayar", "PetugasID", "Keterangan", "CreatedAt", "UpdatedAt"],
  PENGUNJUNG_PERPUS: ["PengunjungID", "Tanggal", "UserID", "NISN_NIP", "Nama", "Peran", "KelasOrUnit", "Keperluan", "WaktuMasuk", "WaktuKeluar", "CreatedAt"],
  WA_LOG: ["IDPesan", "Kategori", "NamaPenerima", "PeranPenerima", "NomorWhatsApp", "IsiPesan", "Status", "WaktuKirim", "Pengirim"],
  EKSKUL: ["KodeEkskul", "NamaEkskul", "Kategori", "NamaPembina", "HariLatihan", "WaktuLatihan", "TempatLatihan", "Kuota", "Deskripsi", "Status", "CreatedAt", "UpdatedAt"],
  EKSKUL_ANGGOTA: ["KodeEkskul", "NamaEkskul", "SiswaID", "NIS", "NamaSiswa", "Kelas", "Jabatan", "TanggalBergabung", "NilaiRapor", "Keterangan", "Status", "CreatedAt", "UpdatedAt"],
  MADING_BERITA: ["IDMading", "Judul", "Kategori", "Konten", "Penulis", "PeranPenulis", "TanggalPublikasi", "Status", "Prioritas", "TargetAudiens", "GambarUrl", "LampiranUrl", "CreatedAt"],
  WEB_CONFIG: ["appName", "subJudulNavbar", "judulSidebar", "logoUrl", "heroImageUrl", "teksHero", "heroBaris1", "heroBaris2", "heroSubteks", "heroHeadline", "heroSubheadline", "sambutanKepsek", "visiSekolah", "misiSekolah", "videoProfilUrl", "waConsultation", "instagramUrl", "facebookUrl", "youtubeUrl", "npsn", "kepalaSekolah", "academicYearActive", "footerJudul", "footerAlamat", "footerTelepon", "footerEmail", "footerHakCipta", "linkFb", "linkIg", "linkYt", "linkTg", "pendaftaranStatus", "runningText", "alur1_judul", "alur1_desc", "alur2_judul", "alur2_desc", "alur3_judul", "alur3_desc", "alur4_judul", "alur4_desc", "visi", "misi"],
  SUARA_KOMUNITAS: ["id", "nama", "peran", "teks", "status", "tanggal", "createdAt"],
  STRUKTUR_ORGANISASI: ["PejabatID", "NamaLengkap", "Jabatan", "Kategori", "HierarkiLevel", "ParentJabatan", "NoHP", "Email", "FotoUrl", "Tupoksi", "Status", "Urutan", "CreatedAt", "UpdatedAt"],
  JADWAL_PIKET: ["PiketID", "Tipe", "Hari", "NamaPetugas", "Peran", "LokasiTugas", "JamMulai", "JamSelesai", "Status", "Keterangan", "CreatedAt", "UpdatedAt"],
  RAPAT: ["RapatID", "Tanggal", "Waktu", "JudulRapat", "Kategori", "Tempat", "PemimpinRapat", "Notulis", "Agenda", "HasilNotulen", "DaftarHadirUrl", "TindakLanjut", "Status", "CreatedAt", "UpdatedAt"],
  E_VOTING: ["VotingID", "NoKandidat", "NamaKetua", "NamaWakil", "Visi", "Misi", "FotoKandidatUrl", "TotalSuara", "Persentase", "Status", "TahunPeriode", "CreatedAt", "UpdatedAt"],
  KOMITE_SEKOLAH: ["AnggotaID", "Nama", "Jabatan", "Unsur", "NoHP", "Email", "Periode", "ProgramKerja", "Status", "CreatedAt", "UpdatedAt"],
  UKS: ["UksID", "Tanggal", "SiswaID", "NamaSiswa", "Kelas", "Keluhan", "DiagnosaAwal", "Tindakan", "ObatDiberikan", "PetugasPiket", "Rujukan", "Status", "CreatedAt", "UpdatedAt"],
  KOPERASI: ["TransaksiID", "Tanggal", "TipeTransaksi", "AnggotaID", "NamaAnggota", "Kategori", "NamaBarang", "Jumlah", "HargaSatuan", "Total", "MetodeBayar", "Petugas", "Keterangan", "CreatedAt", "UpdatedAt"],
  KANTIN: ["KantinID", "Tanggal", "NamaStan", "MenuMakanan", "Kategori", "StokAwal", "Terjual", "Sisa", "Harga", "TotalOmset", "Status", "Keterangan", "CreatedAt", "UpdatedAt"],
  PENGADUAN: ["AduanID", "Tanggal", "PengirimNama", "Kategori", "Subjek", "IsiPengaduan", "BuktiFotoUrl", "Kontak", "Status", "Tanggapan", "PetugasTindakLanjut", "WaktuSelesai", "CreatedAt", "UpdatedAt"],
  DONASI_WAKAF: ["DonasiID", "Tanggal", "NamaDonatur", "Tipe", "ProgramDonasi", "Nominal", "BarangBentuk", "MetodePembayaran", "BuktiTransferUrl", "DoaHarapan", "StatusVerifikasi", "PenyaluranStatus", "Petugas", "CreatedAt", "UpdatedAt"],
  ANTRIAN: ["AntrianID", "Tanggal", "NomorAntrian", "KodeLayanan", "NamaLayanan", "NamaPemohon", "NoLoket", "Petugas", "WaktuAmbil", "WaktuPanggil", "WaktuSelesai", "Status", "Catatan", "CreatedAt", "UpdatedAt"],
  ORGANISASI_SISWA: ["OsisID", "TahunAjaran", "Jabatan", "SiswaID", "NamaSiswa", "Kelas", "NoHP", "ProgramKerjaUtama", "Status", "CreatedAt", "UpdatedAt"],
  MONITORING_SUPERVISI: ["SupervisiID", "Tanggal", "GuruID", "NamaGuru", "Mapel", "Kelas", "Supervisor", "AspekPerencanaan", "AspekPelaksanaan", "AspekEvaluasi", "SkorAkhir", "Predikat", "CatatanRekomendasi", "CreatedAt", "UpdatedAt"],
  PENJAMINAN_MUTU: ["PmiID", "TahunAjaran", "StandarNasional", "IndikatorMutu", "KondisiSekolah", "NilaiCapaian", "TargetMutu", "RencanaTindakLanjut", "PenanggungJawab", "Status", "CreatedAt", "UpdatedAt"],
  AKREDITASI: ["AkreditasiID", "Komponen", "ButirInstrumen", "DeskripsiKriteria", "BuktiFisikNama", "BuktiFisikUrl", "SkorAuditInternal", "StatusVerifikasi", "CatatanAsesor", "UpdatedAt"],
  KOKURIKULER: ["KegiatanID", "NamaProyek", "TemaP5", "Fasilitator", "TargetKelas", "Semester", "TahunAjaran", "DeskripsiProyek", "Status", "CreatedAt", "UpdatedAt"],
  SETTING: ["Key", "Value", "Deskripsi", "Kategori", "UpdatedAt"],
  REFERENSI: ["Kategori", "Kode", "Nama", "Urutan", "Keterangan", "Aktif"],
  USERS: ["UserID", "Username", "Password", "RoleID", "Nama", "NIP_NISN", "Email", "NoHP", "Status", "LastLogin", "Token", "CreatedAt", "UpdatedAt"],
  ROLE: ["RoleID", "NamaRole", "Kategori", "Keterangan", "JumlahUser", "Aktif"],
  HAK_AKSES: ["HakAksesID", "RoleID", "MenuID", "Create", "Read", "Update", "Delete", "Approve", "Export", "Import"],
  MENU: ["MenuID", "ParentID", "NamaMenu", "Icon", "URL", "Urutan", "Status"],
  RAPOR_PENDIDIKAN: ["RaporMutuID", "Tahun", "Jenjang", "KodeIndikator", "NamaIndikator", "SkorCapaian", "LabelCapaian", "Kategori", "SkorTahunLalu", "DeltaPerubahan", "RekomendasiPBD", "UpdatedAt"],
  JADWAL_UJIAN: ["JadwalUjianID", "UjianID", "NamaUjian", "Mapel", "Kelas", "Tanggal", "JamMulai", "JamSelesai", "Ruang", "Proktor", "Token", "Status", "CreatedAt", "NamaKelas", "NamaMapel", "BankSoalID", "JenisUjian", "Durasi", "Peserta", "JumlahSoal", "AcakSoal", "AcakOpsi", "TampilkanNilai", "NilaiRataRata", "UpdatedAt"],
  E_MONEY: ["EMoneyID", "SiswaID", "NISN", "NamaSiswa", "Kelas", "Tanggal", "JenisTransaksi", "Masuk", "Keluar", "SaldoSebelumnya", "SaldoAkhir", "Merchant_Kantin", "Keterangan", "Petugas", "Status", "CreatedAt"],
  RKAS: ["RkasID", "TahunAjaran", "KodeKegiatan", "Program", "NamaKegiatan", "SumberDana", "KategoriBelanja", "Volume", "Satuan", "HargaSatuan", "JumlahAnggaran", "Realisasi", "SisaAnggaran", "Triwulan", "PenanggungJawab", "Status", "CreatedAt"],
  PENDAPATAN: ["PendapatanID", "Tanggal", "SumberDana", "Kategori", "Uraian", "Nominal", "MetodePembayaran", "NoBukti", "PenanggungJawab", "Keterangan", "Status", "CreatedAt"],
  HONORARIUM: ["HonorID", "PeriodeBulan", "TahunAjaran", "GuruID", "NIP", "NamaGuru", "Jabatan", "JamMengajar", "TarifPerJam", "Tunjangan", "Potongan", "TotalDiterima", "StatusBayar", "TanggalBayar", "MetodeBayar", "Keterangan", "CreatedAt"],
  PIP: ["PipID", "JenisProgram", "SiswaID", "NISN", "NamaSiswa", "Kelas", "NomorKartu", "BankPenyalur", "NoRekening", "Tahap_Periode", "NominalBantuan", "TanggalCair", "StatusPenyaluran", "BuktiUrl", "Keterangan", "CreatedAt"],
  SANTUNAN_LOG: ["SantunanID", "BantuanID", "Tanggal", "TanggalPenyaluran", "TahunAjaran", "Semester", "KategoriProgram", "JenisBantuan", "KategoriPenerima", "SiswaID", "NoPDKT", "NISN", "NamaSiswa", "Kelas", "Kelurahan", "StatusYatim", "PenerimaKJP", "NomorKJP", "BankKJP", "NoRekeningKJP", "PenerimaPIP", "TahapPeriode", "Nominal", "BentukBantuan", "Donatur_Sumber", "SumberDana_Donatur", "Penyalur", "BuktiUrl", "BuktiPenyaluranUrl", "Keterangan", "Status", "StatusPenyaluran", "CreatedAt", "UpdatedAt"],
  MPLS: ["MplsID", "KategoriMPLS", "Tanggal", "Waktu", "JudulKegiatan_Materi", "Narasumber_Pembina", "Gugus_Kelompok", "SiswaID", "NISN", "NamaSiswa", "StatusKehadiran", "SkorEvaluasi", "LampiranUrl", "Keterangan", "Status", "CreatedAt"],
  TATA_TERTIB: ["AturanID", "Kategori", "Pasal_Kode", "UraianAturan", "TingkatPelanggaran", "PoinSanksi", "TindakLanjut", "Status", "UpdatedAt"],
  MUTASI_SISWA: ["MutasiID", "TanggalMutasi", "JenisMutasi", "SiswaID", "NISN", "NamaSiswa", "KelasAsal", "SekolahAsal_Tujuan", "NoSuratPindah", "AlasanMutasi", "Status", "Petugas", "CreatedAt"],
  SARPRAS_RUANGAN: ["RuanganID", "KodeRuang", "NamaRuang", "Gedung_Lantai", "LuasM2", "Kapasitas", "Kondisi", "PenanggungJawab", "FotoUrl", "Keterangan", "Status", "CreatedAt"],
  SARPRAS_USULAN: ["UsulanID", "Tanggal", "Jenis", "NamaBarang", "Kategori", "Jumlah", "Satuan", "EstimasiHarga", "TotalEstimasi", "UnitPengusul", "Prioritas", "AlasanKebutuhan", "StatusPersetujuan", "DisetujuiOleh", "CreatedAt"],
  PERPUS_PERMINTAAN: ["PermintaanID", "TanggalAjuan", "PemohonID", "NamaPemohon", "KelasOrUnit", "BukuID", "JudulBuku", "KodeDDC", "TanggalDibutuhkan", "Status", "Petugas", "Catatan", "CreatedAt"],
  BUKU_DIGITAL: ["EbookID", "KodeDDC", "Judul", "Pengarang", "Penerbit", "TahunTerbit", "Kategori", "Jenjang", "FormatFile", "FileUrl", "CoverUrl", "JumlahBaca", "Status", "CreatedAt"],
  GURU_ARSIP: ["ArsipID", "GuruID", "NIP", "NamaGuru", "JudulDokumen", "Kategori", "TahunAjaran", "Semester", "FileUrl", "Keterangan", "TanggalUpload", "Status"],
  GURU_WALI: ["BinaanID", "TahunAjaran", "GuruID", "NamaGuruWali", "SiswaID", "NISN", "NamaSiswa", "Kelas", "TopikBimbingan", "CatatanPerkembangan", "TanggalBimbingan", "Status"],
  UKS_REKAM_MEDIS: ["RekamMedisID", "Tanggal", "Waktu", "SiswaID", "NISN", "NamaSiswa", "Kelas", "Keluhan", "SuhuTubuh", "Tensi", "DiagnosaAwal", "Tindakan", "ObatDiberikan", "Petugas", "Status", "CreatedAt"],
  UKS_STOK_OBAT: ["ObatID", "KodeObat", "NamaObat", "Kategori", "Stok", "Satuan", "MinimalStok", "TanggalKadaluarsa", "LokasiSimpan", "Status", "UpdatedAt"],
  UKS_RUJUKAN_PUSKESMAS: ["RujukanID", "Tanggal", "SiswaID", "NISN", "NamaSiswa", "Kelas", "KeluhanUtama", "TindakanAwal", "TujuanFaskes", "NamaPendamping", "KontakOrtu", "Status", "CreatedAt"],
  PIKET_GURU: ["PiketGuruID", "Hari", "Tanggal", "GuruID", "NamaGuru", "LokasiPos", "Shift_Jam", "StatusHadir", "CatatanKejadian", "CreatedAt"],
  PIKET_SISWA: ["PiketSiswaID", "Hari", "Kelas", "SiswaID", "NamaSiswa", "TugasPiket", "Keterangan", "Status", "CreatedAt"],
  BUKU_TAMU_GERBANG: ["TamuID", "Tanggal", "JamMasuk", "JamKeluar", "NamaTamu", "Instansi_Alamat", "NoHP", "BertemuDengan", "Keperluan", "PetugasPiket", "Foto_TTD", "Status", "CreatedAt"],
  SURAT_PENGAJUAN: ["PengajuanID", "TanggalPengajuan", "PemohonID", "NamaPemohon", "Peran", "Kelas", "JenisSurat", "Keperluan", "DataPendukungJSON", "StatusPengajuan", "NomorSuratTerbit", "FileSuratUrl", "DiprosesOleh", "Catatan", "CreatedAt"],
  TEMPLATE_SURAT: ["TemplateID", "KodeTemplate", "NamaTemplate", "Kategori", "IsiTemplateHTML", "Variabel", "Status", "UpdatedAt"],
  TURNAMEN_EDUKATIF: ["TurnamenID", "NamaTurnamen", "Kategori", "Tanggal", "Babak", "PesertaA", "PesertaB", "SkorA", "SkorB", "Pemenang", "PiagamUrl", "Status", "CreatedAt"],
  KAHOOT_LIVE: ["RoomID", "PinRoom", "JudulKuis", "Mapel", "Host", "SoalJSON", "JumlahPeserta", "PeringkatJSON", "StatusRoom", "CreatedAt"],
  GAME_EDUKATIF_SKOR: ["SkorID", "NamaGame", "Kategori", "SiswaID", "NamaSiswa", "Kelas", "Skor", "Level", "WaktuDetik", "Tanggal", "CreatedAt"],
  WEB_DOWNLOADS: ["DownloadID", "Judul", "Kategori", "Deskripsi", "FileUrl", "UkuranFile", "TanggalUpload", "JumlahUnduhan", "Status"],
  WEB_GALLERY: ["GaleriID", "JudulFoto", "Kategori", "Deskripsi", "ImageUrl", "TanggalKegiatan", "Fotografer", "Status"],
  BEL_SEKOLAH: ["BelID", "Hari", "Jam", "NamaSesi", "TipeSuara", "TeksPengumumanTTS", "AudioUrl", "Aktif", "CreatedAt"],
  BACKUP_LOG: ["BackupID", "Tanggal", "Waktu", "TipeOperasi", "CakupanSheet", "JumlahRecord", "UkuranFile", "Pelaku", "Status", "Keterangan"],
  PROGRAM_KERJA_OSIS: ["ProkerID", "TahunAjaran", "NamaKegiatan", "BidangSekbid", "TanggalPelaksanaan", "AnggaranDiajukan", "RealisasiAnggaran", "PenanggungJawab", "LPJUrl", "Status", "CreatedAt"],
  UKS_PEMERIKSAAN_FASILITAS: ["PemeriksaanID", "Tanggal", "LokasiUKS", "ChecklistKebersihan", "KelengkapanAlat", "KetersediaanAir", "KondisiKasur_Tandu", "PetugasPemeriksa", "Temuan", "TindakLanjut", "Status", "CreatedAt"],
  KOPERASI_KATALOG: ["ProdukID", "KodeProduk", "NamaProduk", "Kategori", "Ukuran_Atribut", "HargaBeli", "HargaJual", "Stok", "Satuan", "Supplier", "Status", "UpdatedAt"],
  KOPERASI_SIMPAN_PINJAM: ["SimpanPinjamID", "Tanggal", "GuruID", "NamaGuru", "JenisTransaksi", "SimpananPokok", "SimpananWajib", "PinjamanPokok", "AngsuranKe", "Nominal", "SisaPinjaman", "Status", "Petugas", "CreatedAt"],
  KANTIN_MENU: ["MenuID", "KodeMenu", "NamaStan", "NamaMenu", "Kategori", "Harga", "StokHarian", "Satuan", "StatusHalal_Sehat", "Status", "UpdatedAt"],
  RAPAT_PRESENSI: ["PresensiRapatID", "RapatID", "Tanggal", "JudulRapat", "PesertaID", "NamaPeserta", "Jabatan", "StatusHadir", "WaktuHadir", "TandaTanganUrl", "Catatan", "CreatedAt"],
  KOMITE_ASPIRASI: ["AspirasiID", "Tanggal", "NamaOrtu_Masyarakat", "NamaSiswa", "Kelas", "Kategori", "TopikAspirasi", "Usulan_Masukan", "TanggapanKomite", "StatusTindakLanjut", "CreatedAt"],
  ANTRIAN_LOKET: ["LoketID", "KodeLayanan", "NamaLayanan", "NomorLoket", "NamaPetugas", "Deskripsi", "StatusLoket", "PengaturanSuaraTTS", "UpdatedAt"],
  PENJAMINAN_MUTU_AUDIT: ["AuditMutuID", "TahunAjaran", "StandarSNP", "AspekEDS", "SkorEDS", "TemuanAudit", "AkarMasalah", "RekomendasiPerbaikan", "Auditor", "TanggalAudit", "Status"],
  SARPRAS_PEMERIKSAAN: ["PemeriksaanSarprasID", "Tanggal", "RuanganID", "NamaRuangan", "BarangID", "NamaBarang", "KondisiFisik", "Kelayakan", "Pemeriksa", "CatatanTemuan", "StatusTindakLanjut", "CreatedAt"],
  SARPRAS_PENGADAAN: ["PengadaanID", "Tanggal", "UsulanID", "NamaBarang", "Kategori", "Jumlah", "Satuan", "HargaSatuan", "TotalBiaya", "SumberDana", "Vendor_Toko", "NoFaktur_PO", "StatusPengadaan", "PenanggungJawab", "CreatedAt"],
  JENIS_UJIAN: ["JenisUjianID", "Kode", "NamaJenisUjian", "BobotNilai", "MinimalKKM", "DurasiDefaultMenit", "Keterangan", "Status"],
  PENGUMUMAN_KELUARGA: ["PengumumanKeluargaID", "Tanggal", "Judul", "TargetKelas_Siswa", "IsiPesan", "Kategori", "KirimWhatsApp", "Pengirim", "Status", "CreatedAt"],
  CATATAN_KHUSUS_SISWA: ["CatatanID", "Tanggal", "SiswaID", "NISN", "NamaSiswa", "Kelas", "KategoriCatatan", "UraianCatatan", "TindakLanjut", "Pencatat", "SifatRahasia", "CreatedAt"],
  ALAT_POLLING: ["PollingID", "Tanggal", "Pertanyaan", "OpsiJSON", "TotalPemilih", "Kelas", "Pembuat", "Status", "CreatedAt"],
  BERKAS_KEUANGAN: ["BerkasID", "NomorBerkas", "NamaBerkas", "Kategori", "TahunAnggaran", "TanggalUpload", "DiunggahOleh", "FileUrl", "FileSize", "Status", "Keterangan", "CreatedAt"],
  EKSKUL_JADWAL: ["JadwalEkskulID", "KodeEkskul", "NamaEkskul", "Hari", "Tanggal", "WaktuMulai", "WaktuSelesai", "Tempat", "Pembina", "MateriKegiatan", "Status", "Keterangan", "CreatedAt"],
  ELEARNING_KUIS: ["KuisID", "Tipe", "Judul", "Mapel", "Kelas", "Guru", "DurasiMenit", "SoalJSON", "JumlahSoal", "SkorTertinggi", "Status", "CreatedAt"],
  PERPUS_ANGGOTA: ["AnggotaPerpusID", "NoKartuPerpus", "UserID", "NISN_NIP", "Nama", "Peran", "KelasOrUnit", "TanggalDaftar", "MasaBerlaku", "Status", "CreatedAt"],
  KODE_DDC: ["KodeDDC", "RentangKelas", "NamaKlasifikasi", "SubBidang", "LokasiRak", "Keterangan", "Status"],
  KALENDER_KEGIATAN: ["KegiatanID", "Tanggal", "TanggalSelesai", "Judul", "Kategori", "Lokasi", "PenanggungJawab", "Status", "Keterangan", "CreatedAt"],
  WEB_FAQ: ["FaqID", "Kategori", "Pertanyaan", "Jawaban", "Urutan", "Status", "UpdatedAt"],
  BERKAS_SISWA: ["BerkasID", "NoPDKT", "NISN", "NamaSiswa", "Kelas", "Kategori", "NamaDokumen", "FileUrl", "TipeFile", "Keterangan", "TanggalUpload", "DiunggahOleh", "CreatedAt", "UpdatedAt"],
  BERKAS_RAPOR: ["BerkasRaporID", "NoPDKT", "NISN", "NamaSiswa", "Kelas", "TahunPelajaran", "Semester", "JenisRapor", "NamaDokumen", "FileUrl", "TipeFile", "Catatan", "TanggalUpload", "DiunggahOleh", "CreatedAt", "UpdatedAt"],
  PENILAIAN_NON_DAPODIK: [
    "Timestamp", "Nama Pengisi", "Kelas", "Nama Siswa", "NIS/ID Siswa", "Kelurahan", "Status",
    "Kedisiplinan", "Tanggung Jawab", "Kesantunan", "Etika", "Integritas", "Kerja Sama", "Partisipasi",
    "Kerapian", "Kebersihan", "Kreativitas", "Inovasi", "Pengembangan Diri", "Kepemimpinan", "Kemandirian",
    "Empati", "Toleransi", "Komunikasi", "Ketekunan", "Religiusitas", "Nasionalisme", "Kejujuran",
    "Inisiatif", "Kepercayaan Diri", "Pengendalian Diri", "Sportivitas", "Peduli Lingkungan", "Gotong Royong",
    "Adaptabilitas", "Manajemen Waktu", "Literasi Digital", "Skor Mentah Aspek",
    "Karakter & Etika (15%)", "Disiplin & Kemandirian (10%)", "Sosial & Kepemimpinan (5%)",
    "Kreativitas & Pengembangan (5%)", "Nilai Aspek (100)", "Nilai Kehadiran", "Nilai Tabungan",
    "Nilai Keuangan (100)", "Nilai Keseluruhan", "Predikat Akhir", "Rangking", "Catatan Tambahan"
  ],
  RIWAYAT_GENERATOR: ["WAKTU", "JENIS", "JENJANG", "KELAS", "SEMESTER", "MAPEL", "JUMLAH", "STATUS", "CATATAN"],
  CBT_UJIAN: ["UjianID", "BankSoalID", "NamaUjian", "Mapel", "Kelas", "JenisUjian", "Tanggal", "JamMulai", "JamSelesai", "Durasi", "Peserta", "Proktor", "JumlahSoal", "AcakSoal", "AcakOpsi", "TampilkanNilai", "Token", "Status", "NilaiRataRata", "CreatedAt", "UpdatedAt", "KKM", "TahunAjaran", "Semester", "Jenjang", "DurasiMenit", "BatasPelanggaran"],
  CBT_TOKEN: ["TokenID", "UjianID", "NamaUjian", "Kelas", "Token", "Tanggal", "JamMulai", "JamSelesai", "DurasiMenit", "Status", "CreatedAt"],
};

// Alias sheet names pointing to their shared canonical schema
const SHEET_SCHEMA_ALIASES: Record<string, string> = {
  PENDAFTAR: "SPMB_PENDAFTAR",
  BERKAS: "SPMB_VERIFIKASI",
  SELEKSI: "SPMB_SELEKSI",
  DAFTAR_ULANG: "SPMB_DAFTAR_ULANG",
  BACKUP: "BACKUP_LOG",
  PENILAIAN_NON_DAPODIK: "PENILAIAN_NON_DAPODIK",
};

/**
 * Sheet-specific legacy / frontend-alias -> canonical header mappings.
 * Order matters: earlier candidate keys have higher priority when coalescing into the canonical column.
 */
const SHEET_FIELD_ALIASES: Record<string, Record<string, string[]>> = {
  MAPEL: {
    MapelID: ["MapelID", "mapelId", "id", "ID"],
    Kode: ["Kode", "kode", "kodeMapel"],
    NamaMapel: ["NamaMapel", "namaMapel", "Mapel", "mapel", "nama", "Nama", "name"],
    Kategori: ["Kategori", "kategori"],
    KKM: ["KKM", "kkm"],
    GuruID: ["GuruID", "guruId", "idGuru"],
    GuruPengampu: ["GuruPengampu", "guruPengampu", "guru", "Guru", "NamaGuru", "namaGuru", "pengampu"],
    Jenjang: ["Jenjang", "jenjang", "paket"],
    Kelas: ["Kelas", "kelas"],
    Kelompok: ["Kelompok", "kelompok"],
    Fase: ["Fase", "fase"],
    BebanJP: ["BebanJP", "bebanJp", "jp", "JP", "jamPelajaran"],
    Status: ["Status", "status"],
  },
  JENJANG: {
    JenjangID: ["JenjangID", "jenjangId", "id", "ID"],
    Kode: ["Kode", "kode", "kodeJenjang"],
    NamaJenjang: ["NamaJenjang", "namaJenjang", "nama", "Nama", "name", "jenjang"],
    TingkatAwal: ["TingkatAwal", "tingkatAwal"],
    TingkatTengah: ["TingkatTengah", "tingkatTengah"],
    TingkatAkhir: ["TingkatAkhir", "tingkatAkhir"],
    Keterangan: ["Keterangan", "keterangan", "deskripsi"],
    Aktif: ["Aktif", "aktif", "status", "Status"],
  },
  KELAS: {
    KelasID: ["KelasID", "kelasId", "id", "ID"],
    NamaKelas: ["NamaKelas", "namaKelas", "Kelas", "kelas", "cls", "rombel"],
    JenjangID: ["JenjangID", "jenjangId", "jenjang"],
    Tingkat: ["Tingkat", "tingkat", "grade"],
    WaliKelasID: ["WaliKelasID", "waliKelasId"],
    NamaWaliKelas: ["NamaWaliKelas", "namaWaliKelas", "waliKelas", "WaliKelas", "wali"],
    NamaTutor: ["NamaTutor", "namaTutor", "namatutor", "tutor"],
    Ruangan: ["Ruangan", "ruangan", "ruang"],
    Kapasitas: ["Kapasitas", "kapasitas", "capacity"],
    TahunAjaran: ["TahunAjaran", "tahunAjaran"],
    Status: ["Status", "status"],
  },
  GURU: {
    GuruID: ["GuruID", "guruId", "id", "ID"],
    Nama: ["Nama", "nama", "NamaGuru", "namaGuru", "NamaLengkap", "namaLengkap", "name"],
    NoHP: ["NoHP", "noHp", "noHP", "phone", "telepon", "hp"],
    Status: ["Status", "status", "statusKeaktifan", "StatusKeaktifan"],
    Foto: ["Foto", "foto", "fotoUrl", "FotoUrl"],
  },
  ORANG_TUA: {
    OrtuID: ["OrtuID", "ortuId", "id", "ID"],
    SiswaID: ["SiswaID", "siswaId", "NoPDKT", "noPdkt", "nopdkt"],
    NamaSiswa: ["NamaSiswa", "namaSiswa"],
    NoHP: ["NoHP", "noHp", "phone", "telepon"],
  },
  YATIM_PIATU: {
    YatimID: ["YatimID", "yatimId", "id", "ID"],
    NoPDKT: ["NoPDKT", "noPdkt", "nopdkt", "nis", "SiswaID", "siswaId"],
    NoHPWali: ["NoHPWali", "noHpWali", "noHp", "telepon"],
  },
  SISWA: {
    NoPDKT: ["NoPDKT", "noPdkt", "nopdkt", "nis", "NIS", "id", "ID"],
    NamaLengkap: ["NamaLengkap", "namaLengkap", "NamaSiswa", "namaSiswa", "nama", "name"],
    JenisKelamin: ["JenisKelamin", "jenisKelamin", "gender", "jk", "JK", "lp"],
    NomorHP: ["NomorHP", "nomorHp", "noHp", "NoHP", "phone", "telepon"],
    KelasSaatIni: ["KelasSaatIni", "kelasSaatIni", "kelas", "Kelas", "class", "rombel"],
  },
  ABSENSI: {
    AbsenID: ["AbsenID", "absenId", "id", "ID"],
    Tanggal: ["Tanggal", "tanggal", "date", "tgl"],
    SiswaID: ["SiswaID", "siswaId", "studentId"],
    NamaSiswa: ["NamaSiswa", "namaSiswa", "name"],
    KelasID: ["KelasID", "kelasId", "classId", "class", "kelas"],
    NamaKelas: ["NamaKelas", "namaKelas", "className"],
    Keterangan: ["Keterangan", "keterangan", "note", "catatan"],
    PetugasID: ["PetugasID", "petugasId", "recordedBy", "petugas"],
  },
  BANK_SOAL: {
    BankSoalID: ["BankSoalID", "bankSoalId", "id", "ID", "MAPEL_ID"],
    Judul: ["Judul", "judul", "NamaPaket", "namaPaket"],
    NamaPaket: ["NamaPaket", "namaPaket", "Judul", "judul"],
    Mapel: ["Mapel", "mapel", "MataPelajaran"],
    Kelas: ["Kelas", "kelas"],
    JenisAsesmen: ["JenisAsesmen", "jenisAsesmen", "JenisUjian", "jenisUjian"],
    JenisUjian: ["JenisUjian", "jenisUjian", "JenisAsesmen", "jenisAsesmen"],
    SilabusID: ["SilabusID", "silabusId", "SilabusNo", "silabusNo"],
    SilabusNo: ["SilabusNo", "silabusNo", "no", "No"],
  },
  SOAL: {
    DetailSoalID: ["DetailSoalID", "detailSoalId", "SOAL_ID", "soalId", "SoalID"],
    UjianID: ["UjianID", "ujianId", "BankSoalID", "bankSoalId"],
    BankSoalID: ["BankSoalID", "bankSoalId", "MAPEL_ID", "mapelId"],
    MataPelajaran: ["MataPelajaran", "mataPelajaran", "MAPEL", "Mapel", "mapel"],
    Kelas: ["Kelas", "KELAS", "kelas"],
    NomorSoal: ["NomorSoal", "nomorSoal", "nomor", "Nomor", "sub Ke", "subKe"],
    Pertanyaan: ["Pertanyaan", "PERTANYAAN", "pertanyaan", "Soal", "soal", "Content", "content"],
    GambarIlustrasiUrl: ["GambarIlustrasiUrl", "gambarIlustrasiUrl", "GAMBAR_URL", "gambarUrl", "ImageUrl"],
    LinkGambar: ["LinkGambar", "linkGambar", "gambar", "Gambar", "GAMBAR_URL"],
    TipeSoal: ["TipeSoal", "tipeSoal", "TIPE", "tipe", "Tipe", "Type", "type"],
    KunciJawaban: ["KunciJawaban", "kunciJawaban", "CorrectAnswer", "correctAnswer", "kunci", "Kunci", "KUNCI", "JawabanBenar", "jawabanBenar"],
    ContohJawaban: ["ContohJawaban", "contohJawaban", "contohJawabanIdeal", "ContohJawabanIdeal"],
    Rubrik: ["Rubrik", "rubrik", "rubrikPenilaian", "RubrikPenilaian"],
    PembahasanRasional: ["PembahasanRasional", "pembahasanRasional", "pembahasan", "Pembahasan"],
    Bobot: ["Bobot", "BOBOT", "bobot"],
    OptionsJSON: ["OptionsJSON", "optionsJson", "Options", "options"],
    TemaModul: ["TemaModul", "temaModul", "tema Modul", "Tema Modul"],
    KodeSubTugas: ["KodeSubTugas", "kodeSubTugas", "kode Sub Tugas", "Kode Sub Tugas"],
    TopikSubTugas: ["TopikSubTugas", "topikSubTugas", "topik Sub Tugas", "Topik Sub Tugas"],
    IsRequired: ["IsRequired", "isRequired"],
  },
  UJIAN: {
    UjianID: ["UjianID", "ujianId", "JadwalID", "jadwalId", "sesiId", "id"],
    NamaUjian: ["NamaUjian", "namaUjian", "JudulUjian", "judulUjian", "judul", "Judul"],
    JenisUjian: ["JenisUjian", "jenisUjian", "jenis", "Jenis"],
    Tanggal: ["Tanggal", "tanggal", "tgl"],
    Proktor: ["Proktor", "proktor", "pengawas"],
  },
  CBT_UJIAN: {
    UjianID: ["UjianID", "ujianId", "JadwalID", "jadwalId", "sesiId", "id"],
    NamaUjian: ["NamaUjian", "namaUjian", "JudulUjian", "judulUjian", "judul", "Judul"],
    JenisUjian: ["JenisUjian", "jenisUjian", "jenis", "Jenis"],
    Tanggal: ["Tanggal", "tanggal", "tgl"],
    Proktor: ["Proktor", "proktor", "pengawas"],
  },
  JADWAL_UJIAN: {
    JadwalUjianID: ["JadwalUjianID", "jadwalUjianId", "UjianID", "ujianId", "id"],
    UjianID: ["UjianID", "ujianId", "JadwalUjianID", "id"],
    NamaUjian: ["NamaUjian", "namaUjian", "JudulUjian", "judul"],
    NamaMapel: ["NamaMapel", "namaMapel", "Mapel", "mapel"],
    NamaKelas: ["NamaKelas", "namaKelas", "Kelas", "kelas"],
    Ruang: ["Ruang", "ruang", "Ruangan", "ruangan"],
    Tanggal: ["Tanggal", "tanggal", "tgl"],
  },
  TOKEN: {
    TokenID: ["TokenID", "tokenId", "id"],
    UjianID: ["UjianID", "ujianId", "sesiId", "idUjian"],
    NamaUjian: ["NamaUjian", "namaUjian", "mapel", "Mapel"],
    DurasiMenit: ["DurasiMenit", "durasiMenit", "durasi"],
  },
  CBT_TOKEN: {
    TokenID: ["TokenID", "tokenId", "id"],
    UjianID: ["UjianID", "ujianId", "sesiId", "idUjian"],
    NamaUjian: ["NamaUjian", "namaUjian", "mapel", "Mapel"],
    DurasiMenit: ["DurasiMenit", "durasiMenit", "durasi"],
  },
  TAGIHAN: {
    TagihanID: ["TagihanID", "tagihanId", "id"],
    NoPDKT: ["NoPDKT", "noPdkt", "nopdkt", "nis", "SiswaID", "siswaId"],
    TahunAjaran: ["TahunAjaran", "tahunAjaran", "tahunAjaranId"],
    Semester: ["Semester", "semester", "semesterId"],
  },
  PEMBAYARAN: {
    PembayaranID: ["PembayaranID", "pembayaranId", "id"],
  },
  INVOICE: {
    InvoiceID: ["InvoiceID", "invoiceId", "id"],
  },
  TABUNGAN: {
    TabunganID: ["TabunganID", "tabunganId", "id"],
    SiswaID: ["SiswaID", "siswaId", "NoPDKT", "nopdkt", "noPdkt"],
    Kelas: ["Kelas", "kelas", "NamaKelas", "namaKelas", "KelasID", "kelasId"],
    Tanggal: ["Tanggal", "tanggal", "TglTransaksi", "tglTransaksi"],
    Jenis: ["Jenis", "jenis", "JenisTransaksi", "jenisTransaksi"],
    SaldoSebelumnya: ["SaldoSebelumnya", "saldoSebelumnya"],
    SaldoAkhir: ["SaldoAkhir", "saldoAkhir", "SaldoSetelahnya", "saldoSetelahnya", "SaldoSesudahnya", "saldoSesudahnya", "Saldo", "saldo"],
    PetugasID: ["PetugasID", "petugasId", "Petugas", "petugas", "createdBy"],
    Keterangan: ["Keterangan", "keterangan", "Catatan", "catatan"],
  },
  KAS: {
    KasID: ["KasID", "kasId", "id"],
    Masuk: ["Masuk", "masuk", "Debit", "debit"],
    Keluar: ["Keluar", "keluar", "Kredit", "kredit"],
    Petugas: ["Petugas", "petugas", "PetugasID", "petugasId"],
  },
  TUGAS: {
    TugasID: ["TugasID", "tugasId", "id"],
    Petunjuk: ["Petunjuk", "petunjuk", "deskripsi", "Deskripsi"],
  },
  PENGUMPULAN_TUGAS: {
    PengumpulanID: ["PengumpulanID", "pengumpulanId", "id"],
    SiswaID: ["SiswaID", "siswaId", "studentId"],
    NamaSiswa: ["NamaSiswa", "namaSiswa", "studentName", "name"],
    Nilai: ["Nilai", "nilai", "NilaiAkhir", "nilaiAkhir", "finalScore"],
    NilaiAkhir: ["NilaiAkhir", "nilaiAkhir", "Nilai", "nilai", "finalScore"],
    WaktuKumpul: ["WaktuKumpul", "waktuKumpul", "submittedAt"],
  },
  MADING_BERITA: {
    IDMading: ["IDMading", "idMading", "BeritaID", "beritaId", "id"],
    Judul: ["Judul", "judul"],
    Kategori: ["Kategori", "kategori"],
    Konten: ["Konten", "konten", "isi", "Isi", "ringkasan", "Ringkasan"],
    Penulis: ["Penulis", "penulis"],
    TanggalPublikasi: ["TanggalPublikasi", "tanggalPublikasi", "tanggal", "Tanggal"],
    Status: ["Status", "status"],
    Prioritas: ["Prioritas", "prioritas", "pin", "isPinned"],
    GambarUrl: ["GambarUrl", "gambarUrl", "imageUrl", "coverUrl"],
  },
  GAME_EDUKATIF_SKOR: {
    SkorID: ["SkorID", "skorId", "id"],
    Kategori: ["Kategori", "kategori", "KategoriGame", "kategoriGame"],
    WaktuDetik: ["WaktuDetik", "waktuDetik", "DurasiDetik", "durasiDetik", "durasi"],
  },
  RAPOR_PENDIDIKAN: {
    RaporMutuID: ["RaporMutuID", "raporMutuId", "DimensiID", "dimensiId", "id"],
    KodeIndikator: ["KodeIndikator", "kodeIndikator", "Kode", "kode"],
    NamaIndikator: ["NamaIndikator", "namaIndikator", "NamaDimensi", "namaDimensi", "nama"],
    SkorCapaian: ["SkorCapaian", "skorCapaian", "Skor", "skor"],
    LabelCapaian: ["LabelCapaian", "labelCapaian", "Kategori", "kategori"],
    DeltaPerubahan: ["DeltaPerubahan", "deltaPerubahan", "Delta", "delta"],
    RekomendasiPBD: ["RekomendasiPBD", "rekomendasiPbd", "RekomendasiBenahi", "rekomendasiBenahi"],
  },
  SANTUNAN_LOG: {
    SantunanID: ["SantunanID", "santunanId", "BantuanID", "bantuanId", "id"],
    BantuanID: ["BantuanID", "bantuanId", "SantunanID", "santunanId", "id"],
    Tanggal: ["Tanggal", "tanggal", "TanggalPenyaluran", "tanggalPenyaluran"],
    TanggalPenyaluran: ["TanggalPenyaluran", "tanggalPenyaluran", "Tanggal", "tanggal"],
    Donatur_Sumber: ["Donatur_Sumber", "SumberDana_Donatur", "sumberDana", "donatur"],
    SumberDana_Donatur: ["SumberDana_Donatur", "Donatur_Sumber", "sumberDana", "donatur"],
    BuktiUrl: ["BuktiUrl", "buktiUrl", "BuktiPenyaluranUrl", "buktiPenyaluranUrl"],
    BuktiPenyaluranUrl: ["BuktiPenyaluranUrl", "buktiPenyaluranUrl", "BuktiUrl", "buktiUrl"],
    Status: ["Status", "status", "StatusPenyaluran", "statusPenyaluran"],
    StatusPenyaluran: ["StatusPenyaluran", "statusPenyaluran", "Status", "status"],
  },
  BERKAS_SISWA: {
    NoPDKT: ["NoPDKT", "noPdkt", "nopdkt", "SiswaID", "siswaId"],
    NISN: ["NISN", "nisn"],
  },
  BERKAS_RAPOR: {
    BerkasRaporID: ["BerkasRaporID", "berkasRaporId", "id"],
    NoPDKT: ["NoPDKT", "noPdkt", "nopdkt"],
  },
};

function isNonEmptyValue(val: any): boolean {
  if (val === undefined || val === null) return false;
  if (typeof val === "string") return val.trim() !== "";
  return true;
}

function normalizeLookupKey(key: string): string {
  return String(key || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/**
 * Returns the canonical Row 1 headers for a known sheet, or null if unknown/unlisted.
 */
export function getCanonicalSheetHeaders(sheetName: string): string[] | null {
  const upper = String(sheetName || "").trim().toUpperCase();
  if (!upper) return null;
  const resolved = SHEET_SCHEMA_ALIASES[upper] || upper;
  return CANONICAL_SHEET_SCHEMAS[resolved] || null;
}

/**
 * Canonicalizes a single record for a known sheet:
 * - Coalesces explicit aliases & case/punctuation-insensitive keys into the canonical header.
 * - Never overwrites an existing non-empty canonical value with an empty alias.
 * - Keeps dynamic 4-digit year columns (`20\d{2}`) on `SISWA`.
 * - Drops stray/duplicate non-canonical keys for known sheets.
 * - Leaves unlisted custom sheet names intact.
 */
export function canonicalizeSheetRow<T extends Record<string, any>>(sheetName: string, row: T): Record<string, any> {
  if (!row || typeof row !== "object" || Array.isArray(row)) return row;
  const upper = String(sheetName || "").trim().toUpperCase();
  const resolvedSchemaKey = SHEET_SCHEMA_ALIASES[upper] || upper;
  const canonicalHeaders = getCanonicalSheetHeaders(upper);
  if (!canonicalHeaders) {
    return { ...row };
  }

  const normalizedKeyValues = new Map<string, any>();
  const normalizedNonEmptyValues = new Map<string, any>();

  for (const [k, v] of Object.entries(row)) {
    const clean = normalizeLookupKey(k);
    if (!clean) continue;
    if (!normalizedKeyValues.has(clean)) {
      normalizedKeyValues.set(clean, v);
    }
    if (isNonEmptyValue(v) && !normalizedNonEmptyValues.has(clean)) {
      normalizedNonEmptyValues.set(clean, v);
    }
  }

  const aliasesForSheet = SHEET_FIELD_ALIASES[resolvedSchemaKey] || SHEET_FIELD_ALIASES[upper] || {};
  const result: Record<string, any> = {};

  for (const header of canonicalHeaders) {
    let picked: any = undefined;
    let hasDefined = false;

    // 1. Exact canonical header (prefer if non-empty)
    if (Object.prototype.hasOwnProperty.call(row, header)) {
      picked = row[header];
      hasDefined = true;
    }

    // 2. If empty or missing, coalesce explicit sheet aliases in priority order
    if (!isNonEmptyValue(picked)) {
      const aliasList = aliasesForSheet[header];
      if (Array.isArray(aliasList)) {
        for (const aliasKey of aliasList) {
          if (Object.prototype.hasOwnProperty.call(row, aliasKey)) {
            const candidate = row[aliasKey];
            if (isNonEmptyValue(candidate)) {
              picked = candidate;
              hasDefined = true;
              break;
            }
            if (!hasDefined) {
              picked = candidate;
              hasDefined = true;
            }
          }
        }
      }
    }

    // 3. Fallback: case/punctuation-insensitive match across row keys
    if (!isNonEmptyValue(picked)) {
      const cleanHeader = normalizeLookupKey(header);
      if (cleanHeader) {
        if (normalizedNonEmptyValues.has(cleanHeader)) {
          picked = normalizedNonEmptyValues.get(cleanHeader);
          hasDefined = true;
        } else if (!hasDefined && normalizedKeyValues.has(cleanHeader)) {
          picked = normalizedKeyValues.get(cleanHeader);
          hasDefined = true;
        }
      }
    }

    if (hasDefined && picked !== undefined) {
      result[header] = picked;
    }
  }

  // Sheet SISWA also supports dynamic annual status year columns (`2028`, `2029`, ...)
  if (resolvedSchemaKey === "SISWA") {
    for (const [k, v] of Object.entries(row)) {
      if (/^20\d{2}$/.test(k) && !(k in result) && v !== undefined) {
        result[k] = v;
      }
    }
  }

  // Special relational consistency between JADWAL_UJIAN & UJIAN
  if (resolvedSchemaKey === "JADWAL_UJIAN") {
    if (!isNonEmptyValue(result.JadwalUjianID) && isNonEmptyValue(result.UjianID)) {
      result.JadwalUjianID = result.UjianID;
    }
    if (!isNonEmptyValue(result.NamaMapel) && isNonEmptyValue(result.Mapel)) {
      result.NamaMapel = result.Mapel;
    }
    if (!isNonEmptyValue(result.NamaKelas) && isNonEmptyValue(result.Kelas)) {
      result.NamaKelas = result.Kelas;
    }
  }

  // Special score consistency for PENGUMPULAN_TUGAS (Nilai <-> NilaiAkhir)
  if (resolvedSchemaKey === "PENGUMPULAN_TUGAS") {
    if (!isNonEmptyValue(result.Nilai) && isNonEmptyValue(result.NilaiAkhir)) {
      result.Nilai = result.NilaiAkhir;
    } else if (!isNonEmptyValue(result.NilaiAkhir) && isNonEmptyValue(result.Nilai)) {
      result.NilaiAkhir = result.Nilai;
    }
  }

  // Special consistency for SOAL: never lose KunciJawaban when ContohJawaban is present, or OptionsJSON when PilihanA..E exist
  if (resolvedSchemaKey === "SOAL") {
    if (!isNonEmptyValue(result.KunciJawaban) && isNonEmptyValue(result.ContohJawaban)) {
      result.KunciJawaban = result.ContohJawaban;
    }
    const opts = [result.PilihanA, result.PilihanB, result.PilihanC, result.PilihanD, result.PilihanE]
      .filter((x) => isNonEmptyValue(x))
      .map((x) => String(x).trim());
    if ((!isNonEmptyValue(result.OptionsJSON) || String(result.OptionsJSON).trim() === "[]") && opts.length > 0) {
      result.OptionsJSON = JSON.stringify(opts);
    }
  }

  return result;
}

/**
 * Canonicalizes an array of records for a known sheet.
 */
export function canonicalizeSheetRows<T extends Record<string, any>>(sheetName: string, rows: T[]): Record<string, any>[] {
  if (!Array.isArray(rows) || rows.length === 0) return rows;
  if (!getCanonicalSheetHeaders(sheetName)) {
    return rows.map((r) => (r && typeof r === "object" && !Array.isArray(r) ? { ...r } : r));
  }
  return rows.map((r) => (r && typeof r === "object" && !Array.isArray(r) ? canonicalizeSheetRow(sheetName, r) : r));
}
