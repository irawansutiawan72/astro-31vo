import { Capacitor } from "@capacitor/core";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, ChevronRight, FileText } from "lucide-react";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";
import {
  tkaSma2025Paket1Discussions,
  tkaSma2025Paket1Questions,
} from "@/data/tka/smaTka2025Paket1";
import {
  tkaSma2025Paket2Discussions,
  tkaSma2025Paket2Questions,
} from "@/data/tka/smaTka2025Paket2";
import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";

const packages = [
  {
    number: 1,
    title: "Soal Asli TKA Matematika Umum SMA Tahun 2025 Paket 1",
    questions: tkaSma2025Paket1Questions,
    discussions: tkaSma2025Paket1Discussions,
  },
  {
    number: 2,
    title: "Soal Asli TKA Matematika Lanjut Tahun 2025 paket 2",
    questions: tkaSma2025Paket2Questions,
    discussions: tkaSma2025Paket2Discussions,
  },
] as const;

const TKASmaSoalAsli2025Page = () => {
  const isNativeApp = Capacitor.isNativePlatform();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const selectedPackageNumber = pathname.endsWith("/paket-1")
    ? 1
    : pathname.endsWith("/paket-2")
      ? 2
      : undefined;
  const selectedPackage = packages.find(
    (item) => item.number === selectedPackageNumber,
  );

  if (selectedPackage) {
    return (
      <TKAPrediksiMatematikaPage
        packageNumber={selectedPackage.number}
        packageName={selectedPackage.title}
        classLabel="SMA"
        academicYear="2025–2026"
        timeLabel="Tidak dicantumkan"
        discussionSectionTitle="Tips dan Trik"
        stepsSectionTitle="Step by Step Penyelesaian"
        backPath="/tka/sma-soal-asli-2025"
        questions={selectedPackage.questions}
        discussions={selectedPackage.discussions}
        imagePrefix={`/tka-sma-2025-paket-${selectedPackage.number}`}
      />
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden gradient-space">
      <Starfield />
      <PageNavigation prevPath="/menu" />
      <main className="relative z-10 w-full max-w-3xl px-4 py-10">
        <header className="mb-8 rounded-2xl border border-amber-400/30 bg-card/80 p-6 text-center backdrop-blur">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-400/10">
            <BookOpen className="h-7 w-7 text-amber-300" />
          </div>
          <p className="mb-2 text-xs font-bold tracking-[0.2em] text-amber-300">
            MODE SMA · TKA
          </p>
          <h1 className="font-display text-xl font-bold text-primary text-glow-cyan md:text-2xl">
            Soal dan Pembahasan TKA Matematika 2025–2026
          </h1>
          <p className="mt-3 text-sm text-white/60">
            Pilih jenis paket soal yang ingin dikerjakan.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          {packages.map((item) => {
            const path = `/tka/sma-soal-asli-2025/paket-${item.number}`;
            const cardContent = (
              <>
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/40 bg-cyan-400/15 font-display text-sm font-bold text-cyan-200">
                  <FileText className="h-5 w-5" />
                </span>
                <span className="flex w-full items-center justify-between gap-3 font-display text-lg font-bold">
                  {item.number === 1
                    ? "Paket Soal Matematika Umum"
                    : "Paket Matematika Lanjut"}
                  <ChevronRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-2 text-xs leading-relaxed text-white/60">
                  Soal asli TKA SMA 2025 · 25 soal · Jawaban dan pembahasan
                </span>
              </>
            );
            const className = "group flex min-h-36 cursor-pointer flex-col rounded-2xl border-2 border-cyan-400/50 bg-gradient-to-b from-slate-700 to-slate-900 p-5 text-left text-white shadow-[0_5px_0_#0e2938,0_10px_20px_rgba(0,0,0,0.3)] transition-all duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:from-slate-600 hover:to-slate-800 hover:shadow-[0_7px_0_#0e2938,0_14px_24px_rgba(34,211,238,0.2)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300";
            return isNativeApp ? (
              <button
                key={item.number}
                type="button"
                onClick={() => {
                  playPopSound();
                  navigate(path);
                }}
                className={className}
              >
                {cardContent}
              </button>
            ) : (
              <Link
                key={item.number}
                to={path}
                onClick={playPopSound}
                className={`${className} no-underline`}
              >
                {cardContent}
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default TKASmaSoalAsli2025Page;
