import { Link } from "react-router-dom";

const learningLinks = [
  {
    to: "/buku-animasi-matematika",
    title: "Buku Animasi Matematika",
    description:
      "Konsep kelas 7, 8, dan 9 dijelaskan bertahap dengan gambar bergerak, sehingga rumus tidak sekadar dihafal.",
  },
  {
    to: "/tugas-latihan-mandiri",
    title: "Latihan Mandiri",
    description: "Pilih kelas dan topik, lalu kerjakan soal latihan untuk memeriksa pemahamanmu.",
  },
  {
    to: "/tugas-latihan-mandiri/bilangan-bulat",
    title: "Latihan Bilangan Bulat",
    description: "Soal latihan operasi bilangan bulat untuk kelas 7.",
  },
  {
    to: "/tugas-latihan-mandiri/aljabar",
    title: "Latihan Aljabar",
    description: "Soal latihan bentuk aljabar untuk kelas 7.",
  },
  {
    to: "/tugas-latihan-mandiri/perbandingan",
    title: "Latihan Perbandingan",
    description: "Soal latihan perbandingan untuk kelas 7.",
  },
  {
    to: "/bank-soal",
    title: "Bank Soal",
    description: "Kumpulan soal untuk berlatih dan mengulang materi.",
  },
  {
    to: "/tka",
    title: "TKA Matematika",
    description: "Latihan soal tipe Tes Kemampuan Akademik dengan pembahasan.",
  },
  {
    to: "/kumpulan-rumus",
    title: "Kumpulan Rumus",
    description: "Rumus matematika yang sering dipakai, tersusun dalam satu tempat.",
  },
];

const footerLinks = [
  { to: "/tentang-aplikasi", label: "Tentang Aplikasi" },
  { to: "/biografi", label: "Biografi" },
  { to: "/referensi", label: "Sumber Referensi" },
  { to: "/kritik-saran", label: "Kritik & Saran" },
  { to: "/kebijakan-privasi", label: "Kebijakan Privasi" },
];

const WebHomeContent = () => (
  <section className="web-home-content bg-[#0a0e24] text-slate-100">
    <div className="mx-auto max-w-[1100px] px-5 py-14 sm:px-8 sm:py-16">
      <header className="mb-12 max-w-3xl">
        <h1 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
          Belajar matematika SMP dengan animasi, contoh soal, dan pembahasan
        </h1>
        <p className="text-base leading-7 text-slate-200">
          NUMATIK (Numerasi Aktif dengan Teknologi Informasi dan Komunikasi) adalah ruang belajar matematika digital yang dibuat oleh seorang guru matematika di Bandung. Siswa dapat mempelajari konsep langkah demi langkah, berlatih soal, lalu memeriksa pemahamannya lewat pembahasan.
        </p>
      </header>

      <section aria-labelledby="web-home-start-heading" className="mb-14">
        <h2 id="web-home-start-heading" className="mb-6 text-2xl font-bold text-white">
          Mulai belajar
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {learningLinks.map(({ to, title, description }) => (
            <Link
              key={to}
              to={to}
              className="flex min-h-11 flex-col rounded-xl border border-slate-700 bg-[#111936] p-5 text-slate-100 transition-colors hover:border-cyan-400 hover:bg-[#172344] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <span className="mb-2 text-lg font-semibold text-cyan-200">{title}</span>
              <span className="text-base leading-6 text-slate-200">{description}</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="web-home-method-heading" className="mb-14 max-w-3xl">
        <h2 id="web-home-method-heading" className="mb-5 text-2xl font-bold text-white">
          Cara belajar yang disarankan
        </h2>
        <ol className="list-decimal space-y-3 pl-6 text-base leading-7 text-slate-200">
          <li>Pelajari konsepnya lewat Buku Animasi sampai kamu bisa menjelaskannya dengan kata-katamu sendiri.</li>
          <li>Kerjakan latihan tanpa melihat pembahasan terlebih dahulu.</li>
          <li>Bandingkan jawabanmu dengan pembahasan, lalu catat langkah yang keliru.</li>
          <li>Ulangi soal yang salah beberapa hari kemudian.</li>
        </ol>
      </section>

      <footer className="border-t border-slate-700 pt-7 text-base text-slate-300">
        <nav aria-label="Informasi NUMATIK" className="mb-5 flex flex-wrap gap-x-4 gap-y-1">
          {footerLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="inline-flex min-h-11 items-center text-cyan-200 underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              {label}
            </Link>
          ))}
          <a
            href="mailto:numatik.app@gmail.com"
            className="inline-flex min-h-11 items-center text-cyan-200 underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            numatik.app@gmail.com
          </a>
        </nav>
        <p>© 2026 NUMATIK</p>
      </footer>
    </div>
  </section>
);

export default WebHomeContent;
