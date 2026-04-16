# Nuha

**Nuha** is a modern, opinionated starter kit built with **Next.js 16** and **shadcn/ui**.  
It comes pre‑configured with Tailwind CSS, TypeScript, ESLint, Prettier, and a set of useful UI primitives and utilities.

---

## 📖 Deskripsi

Nuha is designed to help you bootstrap a production‑ready Next.js application quickly.  
It includes:

- **shadcn/ui** components
- **Tailwind CSS** with JIT mode and custom utilities  
- **React Day Picker** for date selection  
- **Zustand** for lightweight global state  
- **Next Themes** for dark/light mode  
- **Sonner** for toast notifications  
- **ESLint** and **Prettier** for code quality  
- **TypeScript** for type safety

---

## 🛠️ Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Framework** | Next.js | 16.1.7 |
| **UI Library** | shadcn/ui | 4.2.0 |
| **Styling** | Tailwind CSS | 4.2.1 |
| **State Management** | Zustand | 5.0.12 |
| **Icons** | Tabler Icons | 3.41.1 |
| **Date Picker** | React Day Picker | 9.14.0 |
| **Notifications** | Sonner | 2.0.7 |
| **Linting** | ESLint | 9.39.4 |
| **Formatting** | Prettier | 3.8.1 |
| **TypeScript** | TypeScript | 5.9.3 |

---

## 🚀 Instalasi

```bash
# Clone repository
git clone https://github.com/indogegewepe/Nuha.git
cd Nuha

# Install dependencies (npm, yarn, or bun)
npm install          # or yarn install or bun i
```

---

## 📦 Script NPM

| Script | Deskripsi |
|--------|-----------|
| `dev` | Menjalankan server pengembangan dengan Turbopack |
| `build` | Membuat build produksi |
| `start` | Menjalankan aplikasi produksi |
| `lint` | Menjalankan ESLint |
| `format` | Men-format kode dengan Prettier |
| `typecheck` | Menjalankan pemeriksaan tipe TypeScript |

### Contoh penggunaan

```bash
# Development
npm run dev

# Build production
npm run build

# Jalankan build
npm run start

# Lint
npm run lint

# Format
npm run format

# Typecheck
npm run typecheck
```

---

## 🧩 Penggunaan Komponen shadcn/ui

1. **Tambahkan komponen**  
   ```bash
   npx shadcn@latest add button
   ```

2. **Impor dan gunakan**  
   ```tsx
   import { Button } from "@/components/ui/button";

   export default function Home() {
     return <Button>Click me</Button>;
   }
   ```

---

## 📁 Struktur Proyek

```
Nuha/
├─ app/                 # Next.js App Router
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ ...
├─ components/          # UI components (shadcn/ui)
│  └─ ui/
│     ├─ button.tsx
│     └─ ...
├─ lib/                 # Utility functions
├─ public/              # Static assets
├─ styles/              # Tailwind config & globals
├─ .env.example
├─ next.config.js
├─ package.json
└─ tsconfig.json
```

---

## 🤝 Kontribusi

1. Fork repository.  
2. Buat branch baru (`git checkout -b feature/your-feature`).  
3. Commit perubahan (`git commit -m "feat: add something"`).  
4. Push ke fork (`git push origin feature/your-feature`).  
5. Buat Pull Request ke branch `main`.

**Catatan:** Pastikan linting dan format sudah lulus sebelum mengirim PR.

---

## 📄 Lisensi

MIT © 2026 Nuha

---
