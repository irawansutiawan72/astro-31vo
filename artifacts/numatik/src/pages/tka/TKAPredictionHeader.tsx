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
  timeLabel = "75 Menit",
}: TKAPredictionHeaderProps) => (
  <div
    className="mb-6 border-2 border-sky-400 bg-card/80 p-5 backdrop-blur shadow-[0_0_18px_rgba(56,189,248,0.35)]"
    style={{ borderRadius: "18px" }}
  >
    <div className="text-center">
      <div
        className="mx-auto mb-2 h-14 w-14 overflow-hidden rounded-[18px] bg-white"
        style={{
          borderRadius: "18px",
        }}
      >
        <img
          src="/logo-numatik.png"
          alt="NUMATIK"
          className="h-full w-full object-contain"
        />
      </div>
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
