import { Sparkles } from "lucide-react";
import { useId } from "react";

const WebMenuIntro = () => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="mb-1 rounded-2xl border border-border bg-card/80 px-4 py-4 shadow-sm sm:px-6 sm:py-5"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-12 sm:w-12">
          <Sparkles aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" />
        </span>
        <div className="min-w-0">
          <h2 id={headingId} className="text-lg font-bold leading-snug text-foreground sm:text-xl">
            Yuk, taklukkan matematika dengan cara yang seru!
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-muted-foreground sm:text-base">
            NUMATIK adalah platform pembelajaran matematika untuk SD, SMP, dan SMA. Ada buku animasi 3D, latihan soal, sampai game 3D. Belajar jadi ceria, semangat, dan tetap terarah!
          </p>
        </div>
      </div>
    </section>
  );
};

export default WebMenuIntro;
