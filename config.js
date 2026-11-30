// Isi dua nilai Supabase di bawah (Supabase > Project Settings > API).
// Yang dipakai adalah "anon / public key" (bukan service_role!).
window.APP_CONFIG = {
  SUPABASE_URL: 'https://hpoaohxijjiwopjisymh.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_ZDuAmS3Mz_Ajoiux2DYV3g_hewJ82Bo',

  NAMA_USAHA: 'Jeda',

  // OPSIONAL (tahap 2, kirim otomatis ke grup tanpa karyawan menekan tombol):
  // isi dengan alamat webhook bot WhatsApp Anda. Biarkan kosong untuk memakai tombol "Kirim ke WhatsApp".
  WA_WEBHOOK_URL: ''
};
