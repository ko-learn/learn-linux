# Learn Linux

An Indonesian-language website: Terminal dan shell. Each chapter provides a concise explanation, small runnable examples together with their expected output, and a summary.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). The site is published at https://ko-learn.github.io/learn-linux/.

## Running locally

```bash
npm install
npm run dev             # http://localhost:4321/learn-linux/
npm run build           # output in dist/
npm run preview
npm run lint            # checks the lessons (structure, length, register, links)
npm run check:examples  # runs the examples in the lessons and compares their output
```

`check:examples` requires Node.js 22.13 or later and Bash.

## Content structure

The lessons are located in `src/content/docs/`, with one folder per section:

| Folder | Topics |
|---|---|
| `getting-started/` | Shell dan Direktori Kerja, Mengelola File dan Folder, Riwayat Perintah dan Alias |
| `text/` | Membaca Isi File, Mencari dengan grep dan find, Mengubah Teks dengan sed dan awk, Mengurutkan dan Menghitung dengan sort, uniq, dan cut |
| `pipes/` | Pipe dan Redirect, Variabel dan Environment, xargs dan Substitusi Perintah |
| `system/` | Izin File, Proses dan Exit Code, Memeriksa Ruang Disk dengan df dan du, Menjadwalkan Tugas dengan cron |
| `scripting/` | Skrip Shell Pertama, Skrip yang Tahan Banting, Fungsi dan Array di Bash |
| `safety/` | Membaca Perintah Berbahaya, Bekerja Aman dengan Agent di Terminal, Cadangan Sebelum Mengubah |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-linux`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings > Pages > Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://ko-learn.github.io/learn-linux/`.
