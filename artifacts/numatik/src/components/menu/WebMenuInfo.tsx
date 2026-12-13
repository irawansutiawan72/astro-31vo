import { BookOpen, CheckCircle2, Gamepad2, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const informationLinks = [
  { to: "/tentang-aplikasi", label: "Tentang Aplikasi" },
  { to: "/biografi", label: "Biografi" },
  { to: "/referensi", label: "Sumber Referensi" },
  { to: "/kritik-saran", label: "Kritik & Saran" },
  { to: "/kebijakan-privasi", label: "Kebijakan Privasi" },
];

const learningHighlights = [
  {
    icon: BookOpen,
    title: "Pahami konsep",
    description: "Jelajahi materi dengan buku animasi yang membantu ide matematika terasa lebih nyata.",
  },
  {
    icon: CheckCircle2,
    title: "Latihan dengan arah",
    description: "Kerjakan soal bertahap, lalu gunakan pembahasan untuk memahami prosesnya.",
  },
  {
    icon: Gamepad2,
    title: "Tantang dirimu",
    description: "Asah strategi dan konsistensi lewat permainan matematika yang interaktif.",
  },
];

const WebMenuInfo = () => {
  return (
    <section className="border-t border-border bg-card/70 px-5 py-9 text-[color:var(--menu-text)] sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-7 w-full">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-[color:var(--menu-accent)]">
            Belajar, berlatih, berkembang
          </p>
          <h2 className="text-2xl font-bold leading-tight text-[color:var(--menu-text)] sm:text-3xl">
            Setiap langkah kecil membawamu lebih dekat pada matematika
          </h2>
          <p className="mt-3 text-justify text-base leading-7 text-[color:var(--menu-muted)]">
            NUMATIK (Numerasi Aktif dengan Teknologi Informasi dan Komunikasi) menghadirkan pengalaman belajar matematika yang aktif dan terarah. Pahami konsep, coba tantangan, lalu gunakan pembahasan untuk melihat sejauh mana pemahamanmu berkembang.
          </p>
        </header>

        <div className="mb-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {learningHighlights.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-border bg-background/80 p-5 sm:p-6">
              <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-bold text-[color:var(--menu-text)]">{title}</h3>
              <p className="mt-2 text-base leading-7 text-[color:var(--menu-muted)]">{description}</p>
            </article>
          ))}
        </div>

        <footer className="border-t border-border pt-5 text-sm text-[color:var(--menu-muted)] sm:text-base">
          <nav
            aria-label="Informasi NUMATIK"
            className="grid grid-cols-2 gap-x-4 gap-y-2 lg:grid-cols-3"
          >
            {informationLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="inline-flex min-h-11 items-center text-[color:var(--menu-accent)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {label}
              </Link>
            ))}
            <Link
              to="/donasi"
              className="inline-flex min-h-11 items-center justify-center gap-2 justify-self-start rounded-xl bg-amber-400 px-6 font-bold text-slate-900 shadow-sm hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Heart aria-hidden="true" className="h-4 w-4" />
              Donasi
            </Link>
          </nav>
          <div className="mt-4 border-t border-border pt-4">
            <h3 className="font-bold text-[color:var(--menu-text)]">Kontak</h3>
            <a
              href="mailto:numatik.app@gmail.com"
              className="mt-1 inline-flex min-h-11 items-center break-all text-[color:var(--menu-accent)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              numatik.app@gmail.com
            </a>
          </div>
          <p className="mt-3 border-t border-border pt-4 text-sm text-[color:var(--menu-muted)]">© 2026 NUMATIK</p>
        </footer>
      </div>
    </section>
  );
};

export default WebMenuInfo;
