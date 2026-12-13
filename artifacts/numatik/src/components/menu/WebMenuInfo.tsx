import { Link } from "react-router-dom";

const informationLinks = [
  { to: "/tentang-aplikasi", label: "Tentang Aplikasi" },
  { to: "/biografi", label: "Biografi" },
  { to: "/referensi", label: "Sumber Referensi" },
  { to: "/kritik-saran", label: "Kritik & Saran" },
  { to: "/kebijakan-privasi", label: "Kebijakan Privasi" },
];

const WebMenuInfo = () => (
  <section className="border-t border-border bg-card/70 px-5 py-10 text-foreground sm:px-8 sm:py-12">
    <div className="mx-auto max-w-4xl">
      <header className="mb-8">
        <h2 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">
          Belajar matematika SMP dengan animasi, latihan, dan pembahasan
        </h2>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          NUMATIK (Numerasi Aktif dengan Teknologi Informasi dan Komunikasi) adalah ruang belajar matematika digital yang dibuat oleh seorang guru matematika di Bandung. Siswa dapat mempelajari konsep langkah demi langkah, berlatih soal, lalu memeriksa pemahamannya lewat pembahasan.
        </p>
      </header>

      <section aria-labelledby="web-menu-method-heading" className="mb-9 max-w-3xl">
        <h3 id="web-menu-method-heading" className="mb-4 text-xl font-bold text-foreground">
          Cara belajar yang disarankan
        </h3>
        <ol className="list-decimal space-y-3 pl-6 text-base leading-7 text-muted-foreground">
          <li>Pelajari konsepnya lewat Buku Animasi sampai kamu bisa menjelaskannya dengan kata-katamu sendiri.</li>
          <li>Kerjakan latihan tanpa melihat pembahasan terlebih dahulu.</li>
          <li>Bandingkan jawabanmu dengan pembahasan, lalu catat langkah yang keliru.</li>
          <li>Ulangi soal yang salah beberapa hari kemudian.</li>
        </ol>
      </section>

      <footer className="border-t border-border pt-6 text-sm text-muted-foreground sm:text-base">
        <nav aria-label="Informasi NUMATIK" className="mb-4 flex flex-wrap gap-x-4 gap-y-1">
          {informationLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {label}
            </Link>
          ))}
          <a
            href="mailto:numatik.app@gmail.com"
            className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            numatik.app@gmail.com
          </a>
        </nav>
        <p>© 2026 NUMATIK</p>
      </footer>
    </div>
  </section>
);

export default WebMenuInfo;
