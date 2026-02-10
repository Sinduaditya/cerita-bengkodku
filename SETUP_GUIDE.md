# 📖 Panduan Setup Lengkap - Menfes Bengkel Koding

Panduan ini akan membantu kamu setup aplikasi dari awal sampai running.

## 🎯 Langkah 1: Persiapan

### Yang Kamu Butuhkan:
- ✅ Komputer dengan Node.js versi 18 atau lebih baru
- ✅ Text editor (VS Code recommended)
- ✅ Akun Supabase (gratis) - [Daftar di sini](https://supabase.com)
- ✅ Terminal / Command Prompt

### Cek Versi Node.js:
```bash
node --version
# Harus menampilkan v18.x.x atau lebih tinggi
```

Jika belum install Node.js, download di [nodejs.org](https://nodejs.org)

---

## 🎯 Langkah 2: Setup Project

### 2.1. Extract Folder Project
Extract folder `menfes-bengkod` ke lokasi yang kamu inginkan.

### 2.2. Buka Terminal
Buka terminal/command prompt di folder project:
```bash
cd path/ke/menfes-bengkod
```

### 2.3. Install Dependencies
```bash
npm install
```

Tunggu sampai proses selesai (biasanya 1-3 menit).

---

## 🎯 Langkah 3: Setup Supabase Database

### 3.1. Buat Project Supabase

1. Buka [https://supabase.com](https://supabase.com)
2. Login atau buat akun baru (gratis)
3. Klik **"New Project"**
4. Isi form:
   - **Organization**: Pilih atau buat baru
   - **Name**: `menfes-bengkod`
   - **Database Password**: Buat password yang kuat (SIMPAN!)
   - **Region**: Pilih yang terdekat (Southeast Asia)
   - **Pricing Plan**: Free
5. Klik **"Create new project"**
6. Tunggu 1-2 menit sampai project ready

### 3.2. Buat Table Database

1. Di dashboard Supabase, klik **"SQL Editor"** di sidebar
2. Klik **"New query"**
3. Copy-paste SQL berikut:

```sql
create table menfes_bengkod (
  id uuid primary key default gen_random_uuid(),
  nama_lengkap text not null,
  nama_panggung text not null,
  role text check (role in ('DS', 'DEV')) not null,
  pesan_bengkod text,
  kesan_bengkod text,
  sebelum_masuk_bengkod text,
  setelah_masuk_bengkod text,
  created_at timestamp with time zone default now()
);
```

4. Klik **"Run"** atau tekan `Ctrl + Enter`
5. Kamu akan lihat pesan **"Success. No rows returned"** ✅

### 3.3. Ambil API Credentials

1. Di dashboard Supabase, klik **"Settings"** (ikon gear) di sidebar
2. Klik **"API"**
3. Copy 2 value ini (SIMPAN di notepad):
   - **Project URL** (example: `https://xxxxx.supabase.co`)
   - **anon public** key (di section "Project API keys")

---

## 🎯 Langkah 4: Setup Environment Variables

### 4.1. Buat File .env.local

Di folder project, buat file baru bernama `.env.local` (persis seperti itu, dengan titik di depan).

**Cara buat di Windows:**
1. Buka Notepad
2. Paste kode di bawah
3. Save As → pilih "All Files" → ketik nama `.env.local`

**Cara buat di Mac/Linux:**
```bash
cp .env.local.example .env.local
```

### 4.2. Isi Environment Variables

Edit file `.env.local` dengan kredensial Supabase kamu:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...panjang-banget
NEXT_PUBLIC_GALLERY_PASSWORD=bengkelkoding
```

**Ganti:**
- `https://xxxxx.supabase.co` → dengan Project URL kamu
- `eyJhbGci...` → dengan anon public key kamu
- Password bisa kamu ubah sesuai keinginan

---

## 🎯 Langkah 5: Running Development Server

### 5.1. Jalankan Server

```bash
npm run dev
```

### 5.2. Buka di Browser

Buka browser dan akses:
```
http://localhost:3000
```

Kamu akan melihat landing page Menfes Bengkel Koding! 🎉

---

## 🎯 Langkah 6: Testing Aplikasi

### Test Input Menfes:

1. Klik tombol **"Isi Menfes"**
2. Isi form di Step 1 (Identitas):
   - Nama Lengkap: `Test User`
   - Nama Panggung: `Tester`
   - Role: Pilih DS atau DEV
3. Klik **"Lanjut"**
4. Isi Step 2 (Pengalaman) - optional
5. Klik **"Lanjut"**
6. Isi Step 3 (Journey) - optional
7. Klik **"Kirim Menfes"**
8. Kamu akan melihat alert sukses! ✅

### Test Gallery (Protected):

1. Klik **"Gallery"** di navbar
2. Masukkan password: `bengkelkoding`
3. Klik **"Buka Gallery"**
4. Kamu akan melihat circular gallery dengan data yang baru kamu input!

---

## 🎯 Troubleshooting

### ❌ Error: "Cannot find module..."
**Solusi:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### ❌ Error: "Failed to fetch from Supabase"
**Cek:**
1. Apakah `.env.local` sudah benar?
2. Apakah Supabase project sudah ready?
3. Apakah table `menfes_bengkod` sudah dibuat?
4. Restart dev server: `Ctrl+C` lalu `npm run dev` lagi

### ❌ Page tidak muncul / blank
**Solusi:**
1. Buka Browser Console (F12)
2. Lihat error message
3. Biasanya masalah di environment variables

### ❌ Error TypeScript
**Solusi:**
```bash
npm run build
```
Kalau ada error, baca pesan errornya dan fix sesuai petunjuk.

---

## 🚀 Next Steps

Setelah semua berjalan:

### Customization:

1. **Ubah Warna**: Edit `tailwind.config.js`
2. **Ubah Font**: Edit `app/layout.tsx`
3. **Ubah Password**: Edit `.env.local`

### Deployment:

Deploy ke Vercel (paling mudah):

1. Push code ke GitHub
2. Connect GitHub ke Vercel
3. Tambahkan environment variables di Vercel
4. Deploy!

Tutorial deployment detail ada di `README.md`.

---

## 💡 Tips

- **Development**: Gunakan `npm run dev` untuk development
- **Production Build**: Gunakan `npm run build` untuk test production build
- **Lint**: Gunakan `npm run lint` untuk check code quality

---

## 🆘 Butuh Bantuan?

Jika masih ada masalah:

1. Baca error message dengan teliti
2. Google error message tersebut
3. Cek dokumentasi:
   - [Next.js](https://nextjs.org/docs)
   - [Supabase](https://supabase.com/docs)
   - [Tailwind](https://tailwindcss.com/docs)
4. Tanya di komunitas Bengkel Koding

---

**Happy Coding! 🚀**
