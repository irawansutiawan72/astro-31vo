type TKAPredictionHeaderProps = {
  packageNumber: number;
};

const TKAPredictionHeader = ({ packageNumber }: TKAPredictionHeaderProps) => (
  <div className="mb-6 rounded-2xl border border-accent/30 bg-card/80 p-5 backdrop-blur">
    <div className="text-center">
      <img
        src="/logo-numatik.png"
        alt="NUMATIK"
        className="mx-auto mb-2 h-12 w-12 object-contain drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]"
      />
      <p className="mb-1 text-xs font-body text-white/60">
        PEMANTAPAN DAN PERSIAPAN
      </p>
      <h1 className="mb-1 font-display text-lg font-bold text-primary text-glow-cyan">
        TES KEMAMPUAN AKADEMIK (TKA)
      </h1>
      <p className="mb-3 text-xs font-body text-white/60">
        TAHUN PELAJARAN 2026/2027
      </p>
    </div>
    <div className="grid grid-cols-2 gap-2 text-left text-xs font-body">
      <div className="rounded-lg bg-white/5 p-2">
        <span className="text-white/40">Mata Pelajaran:</span>
        <span className="ml-1 text-white">Matematika</span>
      </div>
      <div className="rounded-lg bg-white/5 p-2">
        <span className="text-white/40">Kelas:</span>
        <span className="ml-1 text-white">IX (Sembilan)</span>
      </div>
      <div className="rounded-lg bg-white/5 p-2">
        <span className="block text-white/40">Nama Paket:</span>
        <span className="mt-1 block break-words font-bold text-accent">
          Prediksi TKA Matematika {packageNumber}
        </span>
      </div>
      <div className="rounded-lg bg-white/5 p-2">
        <span className="text-white/40">Waktu:</span>
        <span className="ml-1 text-white">60 Menit</span>
      </div>
    </div>
  </div>
);

export default TKAPredictionHeader;
