type TKAPredictionHeaderProps = {
  packageNumber: number;
  packageName?: string;
  examTitle?: string;
  classLabel?: string;
  subjectLabel?: string;
  academicYear?: string;
  timeLabel?: string;
};

const TKAPredictionHeader = ({
  packageNumber,
  packageName = `Prediksi TKA Matematika ${packageNumber}`,
  examTitle = "TES KEMAMPUAN AKADEMIK (TKA)",
  classLabel = "IX (Sembilan)",
  subjectLabel = "Matematika",
  academicYear = "2026/2027",
  timeLabel = "60 Menit",
}: TKAPredictionHeaderProps) => (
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
        {examTitle}
      </h1>
      <p className="mb-3 text-xs font-body text-white/60">
        TAHUN PELAJARAN {academicYear}
      </p>
    </div>
    <div className="grid grid-cols-2 gap-2 text-left text-xs font-body">
      <div className="rounded-lg bg-white/5 p-2">
        <span className="text-white/40">Mata Pelajaran:</span>
        <span className="ml-1 text-white">{subjectLabel}</span>
      </div>
      <div className="rounded-lg bg-white/5 p-2">
        <span className="text-white/40">Kelas:</span>
        <span className="ml-1 text-white">{classLabel}</span>
      </div>
      <div className="rounded-lg bg-white/5 p-2">
        <span className="block text-white/40">Nama Paket:</span>
        <span className="mt-1 block break-words font-bold text-accent">
          {packageName}
        </span>
      </div>
      <div className="rounded-lg bg-white/5 p-2">
        <span className="text-white/40">Waktu:</span>
        <span className="ml-1 text-white">{timeLabel}</span>
      </div>
    </div>
  </div>
);

export default TKAPredictionHeader;
