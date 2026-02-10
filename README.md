# 🚀 Menfes Bengkel Koding

Web aplikasi untuk berbagi cerita, pesan, dan transformasi anggota komunitas Bengkel Koding.

## ✨ Fitur

- **Home Page**: Landing page dengan Dot Grid background
- **Input Data**: Form stepper 3 langkah untuk mengisi menfes
- **Gallery**: Circular gallery dengan proteksi password untuk melihat semua menfes

## 🛠️ Tech Stack

- **Next.js 14** (App Router)
- **Supabase** (Database)
- **Tailwind CSS**
- **Framer Motion** (Animasi)
- **TypeScript**

## 📋 Prerequisites

- Node.js 18+ 
- Akun Supabase (gratis)

## 🚀 Setup

### 1. Clone & Install

```bash
cd menfes-bengkod
npm install
```

### 2. Setup Supabase

1. Buat project baru di [Supabase](https://supabase.com)
2. Buka SQL Editor dan jalankan query berikut:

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

### 3. Environment Variables

Copy `.env.local.example` ke `.env.local`:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` dengan kredensial Supabase kamu:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_GALLERY_PASSWORD=bengkelkoding
```

**Cara mendapatkan kredensial Supabase:**
1. Buka project Supabase kamu
2. Pergi ke Settings → API
3. Copy **Project URL** ke `NEXT_PUBLIC_SUPABASE_URL`
4. Copy **anon/public key** ke `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 4. Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## 🔐 Password Gallery

Default password untuk membuka gallery: **bengkelkoding**

Bisa diubah di file `.env.local` dengan mengedit `NEXT_PUBLIC_GALLERY_PASSWORD`.

## 📁 Struktur Folder

```
menfes-bengkod/
├── app/
│   ├── page.tsx          # Home page
│   ├── input/
│   │   └── page.tsx      # Input form dengan stepper
│   ├── gallery/
│   │   └── page.tsx      # Protected gallery
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── DotGrid.tsx       # Background dot grid
│   ├── Stepper.tsx       # Stepper component
│   ├── CircularGallery.tsx  # Circular gallery display
│   └── PasswordGate.tsx  # Password protection
├── lib/
│   └── supabase.ts       # Supabase client & types
└── tailwind.config.js    # Tailwind configuration
```

## 🎨 Customization

### Warna

Edit `tailwind.config.js` untuk mengubah tema warna:

```js
colors: {
  bengkod: {
    ds: { primary: '#3b82f6', ... },  // Warna untuk DS
    dev: { primary: '#8b5cf6', ... }, // Warna untuk DEV
  }
}
```

### Font

Font yang digunakan:
- **Display**: Space Mono (heading)
- **Body**: Inter (teks)

Bisa diubah di `app/layout.tsx`.

## 🚢 Deployment

### Deploy ke Vercel

1. Push code ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Tambahkan environment variables
4. Deploy!

### Deploy ke Netlify

1. Push code ke GitHub
2. Import project di [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Tambahkan environment variables
6. Deploy!

## 📝 License

MIT

## 💬 Support

Jika ada pertanyaan atau issue, silakan buka issue di GitHub atau hubungi tim Bengkel Koding.

---

**Dibuat dengan ❤️ untuk Bengkel Koding**
