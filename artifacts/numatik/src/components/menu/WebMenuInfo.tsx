import { BookOpen, CheckCircle2, Gamepad2 } from "lucide-react";
import { useId } from "react";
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
  const methodHeadingId = useId();

  return (
    <section className="border-t border-border bg-card/50 px-5 py-10 text-foreground sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="mb-7 max-w-3xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-primary">
            Belajar, berlatih, berkembang
          </p>
          <h2 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">
            Setiap langkah kecil membawamu lebih dekat pada matematika
          </h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            NUMATIK (Numerasi Aktif dengan Teknologi Informasi dan Komunikasi) menghadirkan pengalaman belajar matematika yang aktif dan terarah. Pahami konsep, coba tantangan, lalu gunakan pembahasan untuk melihat sejauh mana pemahamanmu berkembang.
          </p>
        </header>

        <div className="mb-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {learningHighlights.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-border bg-background/60 p-4 sm:p-5">
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>

        <section
          aria-labelledby={methodHeadingId}
          className="mb-9 rounded-2xl border border-border bg-background/60 p-5 sm:p-7"
        >
          <h3 id={methodHeadingId} className="mb-4 text-xl font-bold text-foreground">
            Jalur belajar yang bisa kamu coba
          </h3>
          <ol className="grid gap-x-8 gap-y-3 text-base leading-7 text-muted-foreground sm:grid-cols-2">
            <li className="flex gap-3">
              <span className="font-bold text-primary">01</span>
              <span>Pilih materi yang sedang kamu pelajari di sekolah.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">02</span>
              <span>Pahami konsep lewat buku animasi, lalu ceritakan kembali dengan bahasamu sendiri.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">03</span>
              <span>Coba latihan tanpa melihat pembahasan terlebih dahulu.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">04</span>
              <span>Periksa langkahmu, pelajari bagian yang keliru, dan ulangi lagi nanti.</span>
            </li>
          </ol>
        </section>

        <footer className="border-t border-border pt-5 text-sm text-muted-foreground sm:text-base">
          <nav aria-label="Informasi NUMATIK" className="mb-3 flex flex-wrap gap-x-4 gap-y-1">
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
};

export default WebMenuInfo;
