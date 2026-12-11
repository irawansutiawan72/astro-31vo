import { useNavigate } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Clock3, LockKeyhole, ShieldCheck } from "lucide-react";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";

const packages = [
  {
    id: 1,
    title: "Try Out TKA Matematika Paket 1",
    description: "30 soal · 75 menit · Mode ujian aman",
    path: "/exam-browser/try-out-1",
  },
  {
    id: 2,
    title: "Try Out TKA Matematika Paket 2",
    description: "30 soal · 75 menit · Mode ujian aman",
    path: "/exam-browser/try-out-2",
  },
];

const ExamBrowserPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-x-hidden gradient-space">
      <Starfield />
      <PageNavigation prevPath="/menu" />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-28 pt-24 sm:px-8 sm:pt-28">
        <section className="relative overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-card/75 p-6 shadow-[0_0_60px_rgba(34,211,238,0.12)] backdrop-blur-xl sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 -left-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative grid gap-10 desktop:grid-cols-[1.05fr_0.95fr] phone-land:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200">
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
                High-Security Mode
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">
                EXAMBROWSER NUMATIK
              </p>
              <h1 className="max-w-xl font-display text-3xl font-black leading-tight text-foreground sm:text-5xl">
                Pilih paket ujian
                <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-200 to-violet-300 bg-clip-text text-transparent">
                  Exam Browser Numatik.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                Kerjakan paket Try Out dengan mode ujian terproteksi, pengingat waktu,
                penyimpanan jawaban, dan pengawasan sesi.
              </p>

              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-xs font-bold text-emerald-200">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Mode Aman Aktif
              </div>
            </div>

            <div className="relative mx-auto flex aspect-square w-full max-w-[280px] items-center justify-center sm:max-w-[330px]">
              <div className="absolute inset-0 rounded-full border border-cyan-300/15" />
              <div className="absolute inset-8 rounded-full border border-dashed border-violet-300/20 motion-safe:animate-[spin_18s_linear_infinite]" />
              <div className="absolute inset-16 rounded-full bg-cyan-400/10 blur-2xl" />
              <div className="relative flex h-36 w-36 items-center justify-center rounded-[2rem] border border-cyan-200/40 bg-slate-950/70 shadow-[0_0_45px_rgba(34,211,238,0.25)] sm:h-44 sm:w-44">
                <ClipboardCheck className="h-16 w-16 text-cyan-200 sm:h-20 sm:w-20" strokeWidth={1.4} aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-4 desktop:grid-cols-2 phone-land:grid-cols-2">
          {packages.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playPopSound();
                navigate(item.path);
              }}
              className="group rounded-2xl border border-cyan-300/20 bg-card/70 p-6 text-left backdrop-blur-md transition hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-300/[0.08]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 font-display text-lg font-black text-cyan-200">
                  {item.id}
                </span>
                <ArrowRight className="h-5 w-5 text-cyan-300 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-lg font-bold text-foreground">{item.title}</h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock3 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                {item.description}
              </p>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
};

export default ExamBrowserPage;
