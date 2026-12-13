import { useId } from "react";

const WebMenuIntro = () => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="mb-1 rounded-2xl border border-border bg-card/90 px-4 py-4 shadow-sm sm:px-6 sm:py-5"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <img
          src="/logo-numatik.png"
          alt="Logo NUMATIK"
          className="h-12 w-12 shrink-0 rounded-xl border border-border bg-white object-cover sm:h-14 sm:w-14"
        />
        <div className="min-w-0">
          <h2 id={headingId} className="text-lg font-bold leading-snug text-[color:var(--menu-text)] sm:text-xl">
            Yuk, taklukkan matematika dengan cara yang seru!
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-[color:var(--menu-muted)] sm:text-base">
            NUMATIK adalah platform pembelajaran matematika untuk SD, SMP, dan SMA. Ada buku animasi 3D, latihan soal, sampai game 3D. Belajar jadi ceria, semangat, dan tetap terarah!
          </p>
        </div>
      </div>
    </section>
  );
};

export default WebMenuIntro;
