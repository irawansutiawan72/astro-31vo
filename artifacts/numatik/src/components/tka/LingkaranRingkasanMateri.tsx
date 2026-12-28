import "katex/dist/katex.min.css";
import { InlineMath } from "react-katex";

const M = ({ math }: { math: string }) => <InlineMath math={math} />;

const BusurJuringSVG = () => (
  <svg viewBox="0 0 240 230" className="w-1/2 max-w-[120px] mx-auto">
    <circle cx="120" cy="115" r="85" fill="var(--bg-primary)" stroke="#334155" strokeWidth="1.2" strokeDasharray="4,3" />
    <path d="M120,115 L120,30 A85,85 0,0,1 199.9,144.1 Z" fill="#7c3aed" fillOpacity="0.4" stroke="#a78bfa" strokeWidth="2" />
    <path d="M120,30 A85,85 0,0,1 199.9,144.1" fill="none" stroke="#f472b6" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M120,80 A35,35 0,0,1 153.0,127.0" fill="none" stroke="#fbbf24" strokeWidth="2" />
    <circle cx="120" cy="115" r="3.5" fill="var(--icon-color)" />
    <text x="105" y="119" fill="var(--icon-color)" fontSize="12" fontWeight="bold">O</text>
    <text x="113" y="22" fill="var(--icon-color)" fontSize="12" fontWeight="bold">A</text>
    <text x="205" y="148" fill="var(--icon-color)" fontSize="12" fontWeight="bold">B</text>
    <text x="124" y="75" fill="#818cf8" fontSize="12" fontStyle="italic">r</text>
    <text x="158" y="122" fill="#818cf8" fontSize="12" fontStyle="italic">r</text>
    <text x="139" y="105" fill="#fbbf24" fontSize="14" fontWeight="bold">α</text>
    <text x="200" y="80" fill="#f472b6" fontSize="10" fontStyle="italic">busur</text>
    <text x="158" y="65" fill="#a78bfa" fontSize="10" fontStyle="italic">juring</text>
  </svg>
);

const PerbandinganSVG = () => (
  <svg viewBox="0 0 320 290" className="w-1/2 max-w-[160px] mx-auto">
    <circle cx="160" cy="145" r="115" fill="var(--bg-primary)" stroke="#334155" strokeWidth="1.5" />
    <path d="M160,145 L140,31.7 A115,115 0,0,1 217.5,45.4 Z" fill="#7c3aed" fillOpacity="0.45" stroke="#a78bfa" strokeWidth="2" />
    <path d="M160,145 L199.3,253.1 A115,115 0,0,1 46.8,165 Z" fill="#0ea5e9" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="2" />
    <circle cx="160" cy="145" r="4" fill="var(--icon-color)" />
    <path d="M155.1,117.4 A28,28 0,0,1 174,120.7" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
    <path d="M169.6,171.3 A28,28 0,0,1 132.4,149.9" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
    <circle cx="140" cy="31.7" r="3" fill="var(--icon-color)" />
    <circle cx="217.5" cy="45.4" r="3" fill="var(--icon-color)" />
    <circle cx="199.3" cy="253.1" r="3" fill="var(--icon-color)" />
    <circle cx="46.8" cy="165" r="3" fill="var(--icon-color)" />
    <text x="135" y="155" fill="var(--icon-color)" fontSize="13" fontWeight="bold">O</text>
    <text x="125" y="24" fill="var(--icon-color)" fontSize="13" fontWeight="bold">A</text>
    <text x="222" y="40" fill="var(--icon-color)" fontSize="13" fontWeight="bold">B</text>
    <text x="204" y="270" fill="var(--icon-color)" fontSize="13" fontWeight="bold">C</text>
    <text x="30" y="170" fill="var(--icon-color)" fontSize="13" fontWeight="bold">D</text>
    <text x="160" y="125" fill="#fbbf24" fontSize="14" fontWeight="bold">α</text>
    <text x="142" y="167" fill="#fbbf24" fontSize="14" fontWeight="bold">β</text>
    <text x="170" y="75" fill="#c4b5fd" fontSize="11" fontStyle="italic" fontWeight="bold">Juring AOB</text>
    <text x="60" y="218" fill="#7dd3fc" fontSize="11" fontStyle="italic" fontWeight="bold">Juring COD</text>
  </svg>
);

const SudutPusatKelilingSVG = () => (
  <svg viewBox="0 0 280 220" className="w-1/2 max-w-[120px] mx-auto">
    <circle cx="140" cy="120" r="90" fill="var(--bg-primary)" stroke="#334155" strokeWidth="1.5" />
    <path d="M86,48 A90,90 0,0,1 194,48" fill="none" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
    <line x1="140" y1="120" x2="86" y2="48" stroke="#818cf8" strokeWidth="1.8" />
    <line x1="140" y1="120" x2="194" y2="48" stroke="#818cf8" strokeWidth="1.8" />
    <line x1="140" y1="210" x2="86" y2="48" stroke="#34d399" strokeWidth="1.8" strokeDasharray="5,3" />
    <line x1="140" y1="210" x2="194" y2="48" stroke="#34d399" strokeWidth="1.8" strokeDasharray="5,3" />
    <path d="M125,109 A18,18 0,0,1 155,109" fill="none" stroke="#fbbf24" strokeWidth="2" />
    <path d="M132,194 A18,18 0,0,1 148,194" fill="none" stroke="#fbbf24" strokeWidth="2" />
    <circle cx="140" cy="120" r="3.5" fill="var(--icon-color)" />
    <circle cx="86" cy="48" r="3" fill="var(--icon-color)" />
    <circle cx="194" cy="48" r="3" fill="var(--icon-color)" />
    <circle cx="140" cy="210" r="3" fill="var(--icon-color)" />
    <text x="148" y="116" fill="var(--icon-color)" fontSize="12" fontWeight="bold">O</text>
    <text x="72" y="42" fill="var(--icon-color)" fontSize="12" fontWeight="bold">A</text>
    <text x="198" y="42" fill="var(--icon-color)" fontSize="12" fontWeight="bold">B</text>
    <text x="133" y="222" fill="var(--icon-color)" fontSize="12" fontWeight="bold">C</text>
    <text x="133" y="104" fill="#fbbf24" fontSize="10">2α</text>
    <text x="133" y="190" fill="#fbbf24" fontSize="10">α</text>
    <rect x="0" y="0" width="128" height="36" rx="7" fill="var(--bg-primary)" stroke="#a16207" strokeWidth="1" />
    <text x="64" y="13" fill="#fcd34d" fontSize="9" textAnchor="middle" fontWeight="bold">Sudut Pusat & Keliling</text>
    <text x="64" y="27" fill="#fbbf24" fontSize="9" textAnchor="middle">∠AOB = 2 × ∠ACB</text>
  </svg>
);

const SudutDiameterSVG = () => (
  <svg viewBox="0 0 200 160" className="w-1/2 max-w-[90px] mx-auto">
    <circle cx="100" cy="85" r="70" fill="var(--bg-primary)" stroke="#334155" strokeWidth="1.5" />
    <line x1="30" y1="85" x2="170" y2="85" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5,3" />
    <line x1="100" y1="15" x2="30" y2="85" stroke="#818cf8" strokeWidth="1.8" />
    <line x1="100" y1="15" x2="170" y2="85" stroke="#818cf8" strokeWidth="1.8" />
    <path d="M92.93,22.07 L100,29.14 L107.07,22.07" fill="none" stroke="#34d399" strokeWidth="1.6" />
    <circle cx="100" cy="15" r="3" fill="var(--icon-color)" />
    <circle cx="30" cy="85" r="3" fill="var(--icon-color)" />
    <circle cx="170" cy="85" r="3" fill="var(--icon-color)" />
    <circle cx="100" cy="85" r="3" fill="var(--icon-color)" />
    <text x="96" y="9" fill="var(--icon-color)" fontSize="12" fontWeight="bold">C</text>
    <text x="16" y="88" fill="#f59e0b" fontSize="12" fontWeight="bold">A</text>
    <text x="174" y="88" fill="#f59e0b" fontSize="12" fontWeight="bold">B</text>
    <text x="104" y="82" fill="var(--icon-color)" fontSize="11" fontWeight="bold">O</text>
    <text x="30" y="140" fill="#34d399" fontSize="10">∠BAC = 90° (menghadap diameter)</text>
  </svg>
);

const SudutBusurSamaSVG = () => (
  <svg viewBox="0 0 280 250" className="w-1/2 max-w-[140px] mx-auto">
    <circle cx="140" cy="130" r="100" fill="var(--bg-primary)" stroke="#334155" strokeWidth="1.5" />
    <path d="M46,164.2 A100,100 0,0,0 234,164.2" fill="none" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" />
    <line x1="46" y1="164.2" x2="234" y2="164.2" stroke="#f472b6" strokeWidth="1.2" strokeDasharray="4,3" opacity="0.55" />
    <line x1="190" y1="43.4" x2="46" y2="164.2" stroke="#34d399" strokeWidth="1.7" />
    <line x1="190" y1="43.4" x2="234" y2="164.2" stroke="#34d399" strokeWidth="1.7" />
    <line x1="140" y1="30" x2="46" y2="164.2" stroke="#fb923c" strokeWidth="1.7" />
    <line x1="140" y1="30" x2="234" y2="164.2" stroke="#fb923c" strokeWidth="1.7" />
    <line x1="90" y1="43.4" x2="46" y2="164.2" stroke="#38bdf8" strokeWidth="1.7" />
    <line x1="90" y1="43.4" x2="234" y2="164.2" stroke="#38bdf8" strokeWidth="1.7" />
    <path d="M176.2,55.0 A18,18 0,0,0 196.2,60.3" fill="none" stroke="#fbbf24" strokeWidth="2" />
    <path d="M129.7,44.7 A18,18 0,0,0 150.3,44.7" fill="none" stroke="#fbbf24" strokeWidth="2" />
    <path d="M83.8,60.3 A18,18 0,0,0 103.8,55.0" fill="none" stroke="#fbbf24" strokeWidth="2" />
    <circle cx="46" cy="164.2" r="3.5" fill="var(--icon-color)" />
    <circle cx="234" cy="164.2" r="3.5" fill="var(--icon-color)" />
    <circle cx="190" cy="43.4" r="3.5" fill="var(--icon-color)" />
    <circle cx="140" cy="30" r="3.5" fill="var(--icon-color)" />
    <circle cx="90" cy="43.4" r="3.5" fill="var(--icon-color)" />
    <text x="28" y="160" fill="#f472b6" fontSize="14" fontWeight="bold">A</text>
    <text x="240" y="160" fill="#f472b6" fontSize="14" fontWeight="bold">B</text>
    <text x="196" y="38" fill="#34d399" fontSize="14" fontWeight="bold">C</text>
    <text x="135" y="22" fill="#fb923c" fontSize="14" fontWeight="bold">D</text>
    <text x="76" y="38" fill="#38bdf8" fontSize="14" fontWeight="bold">E</text>
    <text x="183" y="74" fill="#fbbf24" fontSize="12" fontWeight="bold">α</text>
    <text x="135" y="62" fill="#fbbf24" fontSize="12" fontWeight="bold">α</text>
    <text x="86" y="74" fill="#fbbf24" fontSize="12" fontWeight="bold">α</text>
    <text x="113" y="222" fill="#f472b6" fontSize="11" fontStyle="italic" fontWeight="bold">busur AB</text>
  </svg>
);

const SegiempatTaliBusurSVG = () => (
  <svg viewBox="0 0 320 290" className="w-1/2 max-w-[150px] mx-auto">
    <circle cx="160" cy="145" r="115" fill="var(--bg-primary)" stroke="#334155" strokeWidth="1.5" />
    <polygon points="140,31 268,105 199,253 52,106" fill="#7c3aed" fillOpacity="0.2" stroke="#a78bfa" strokeWidth="2" />
    <circle cx="140" cy="31" r="3.5" fill="var(--icon-color)" />
    <circle cx="268" cy="105" r="3.5" fill="var(--icon-color)" />
    <circle cx="199" cy="253" r="3.5" fill="var(--icon-color)" />
    <circle cx="52" cy="106" r="3.5" fill="var(--icon-color)" />
    <text x="128" y="24" fill="var(--icon-color)" fontSize="14" fontWeight="bold">A</text>
    <text x="274" y="102" fill="var(--icon-color)" fontSize="14" fontWeight="bold">B</text>
    <text x="195" y="270" fill="var(--icon-color)" fontSize="14" fontWeight="bold">C</text>
    <text x="34" y="110" fill="var(--icon-color)" fontSize="14" fontWeight="bold">D</text>
    <text x="155" y="142" fill="#f472b6" fontSize="11" fontWeight="bold" textAnchor="middle">∠A + ∠C = 180°</text>
    <text x="155" y="160" fill="#f472b6" fontSize="11" fontWeight="bold" textAnchor="middle">∠B + ∠D = 180°</text>
  </svg>
);

const LingkaranRingkasanMateri = () => (
  <div className="space-y-3">
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">A. Unsur-Unsur Lingkaran</h2>
      <div className="space-y-4">
        <div className="flex justify-center">
          <div className="flex w-full max-w-md justify-center rounded-lg bg-white p-2 shadow-md">
            <img
              src="https://drive.google.com/thumbnail?id=1SDV0-mTyZom9mq200i-RCHOF0NOucSIS&sz=w400"
              alt="Unsur-unsur Lingkaran"
              className="h-auto max-w-full rounded object-contain"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            { name: "Titik Pusat", desc: "Titik di tengah lingkaran yang berjarak sama ke semua titik pada lingkaran. Pada gambar: titik O.", color: "border-indigo-400/40 bg-indigo-500/5", dot: "bg-indigo-400" },
            { name: "Jari-jari (r)", desc: "Ruas garis dari titik pusat ke titik pada lingkaran. Pada gambar: OA, OB, OC, OD, dan OE.", color: "border-violet-400/40 bg-violet-500/5", dot: "bg-violet-400" },
            { name: "Diameter (d)", desc: "Tali busur yang melewati titik pusat dan panjangnya dua kali jari-jari (d = 2r). Pada gambar: garis AD.", color: "border-amber-400/40 bg-amber-500/5", dot: "bg-amber-400" },
            { name: "Busur", desc: "Bagian lengkung lingkaran yang dibatasi dua titik pada lingkaran. Pada gambar: busur AB, BC, CD, atau AC.", color: "border-pink-400/40 bg-pink-500/5", dot: "bg-pink-400" },
            { name: "Tali Busur", desc: "Ruas garis lurus yang menghubungkan dua titik pada lingkaran. Pada gambar: AF dan AD.", color: "border-emerald-400/40 bg-emerald-500/5", dot: "bg-emerald-400" },
            { name: "Juring", desc: "Daerah yang dibatasi dua jari-jari dan busur di antara keduanya. Pada gambar: daerah ungu BOC, dibatasi OB, OC, dan busur BC.", color: "border-purple-400/40 bg-purple-500/5", dot: "bg-purple-400" },
            { name: "Tembereng", desc: "Daerah yang dibatasi tali busur dan busur di antara kedua ujungnya. Pada gambar: daerah arsiran abu-abu di antara tali busur AF dan busur AF.", color: "border-sky-400/40 bg-sky-500/5", dot: "bg-sky-400" },
            { name: "Apotema", desc: "Ruas garis dari titik pusat yang tegak lurus pada tali busur. Pada gambar: OT, yang tegak lurus terhadap tali busur AF.", color: "border-rose-400/40 bg-rose-500/5", dot: "bg-rose-400" },
          ].map(({ name, desc, color, dot }) => (
            <div key={name} className={`rounded-xl border px-3 py-2.5 ${color}`}>
              <div className="mb-1 flex items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
                <span className="font-body text-xs font-bold text-white/90">{name}</span>
              </div>
              <p className="font-body text-xs leading-relaxed text-white/60">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">B. Luas dan Keliling Lingkaran</h2>
      <div className="space-y-4">
        <div className="flex justify-center">
          <svg viewBox="0 0 200 200" className="h-40 w-40">
            <circle cx="100" cy="100" r="75" fill="var(--bg-primary)" stroke="#818cf8" strokeWidth="2.5" />
            <line x1="100" y1="100" x2="175" y2="100" stroke="#f472b6" strokeWidth="2.5" />
            <line x1="25" y1="100" x2="175" y2="100" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="5,3" opacity="0.5" />
            <circle cx="100" cy="100" r="4" fill="#f8fafc" />
            <text x="133" y="96" fill="#f472b6" fontSize="14" fontWeight="bold">r</text>
            <text x="106" y="96" fill="var(--icon-color)" fontSize="13" fontWeight="bold">O</text>
          </svg>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-pink-500/30 bg-pink-500/10 px-4 py-4 text-center">
            <p className="mb-2 font-body text-xs uppercase tracking-wider text-pink-300/70">Luas Lingkaran</p>
            <div className="text-2xl font-bold text-pink-300"><M math="L = \pi r^2" /></div>
            <p className="mt-2 font-body text-xs text-white/40">atau <M math="L = \frac{1}{4}\pi d^2" /></p>
          </div>
          <div className="rounded-2xl border border-violet-500/30 bg-violet-500/10 px-4 py-4 text-center">
            <p className="mb-2 font-body text-xs uppercase tracking-wider text-violet-300/70">Keliling Lingkaran</p>
            <div className="text-2xl font-bold text-violet-300"><M math="K = 2\pi r" /></div>
            <p className="mt-2 font-body text-xs text-white/40">atau <M math="K = \pi d" /></p>
          </div>
        </div>
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3">
          <p className="mb-1 font-body text-xs font-bold text-amber-300">📌 Nilai π</p>
          <p className="font-body text-xs leading-relaxed text-white/70">
            Gunakan <M math="\pi = 3{,}14" /> atau <M math="\pi = \dfrac{22}{7}" /> (jika jari-jari kelipatan 7).
          </p>
        </div>
      </div>
    </section>
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">C. Panjang Busur dan Luas Juring</h2>
      <div className="space-y-4">
        <BusurJuringSVG />
        <div className="space-y-3">
          <div className="rounded-2xl border border-purple-500/25 bg-purple-500/10 px-4 py-3">
            <p className="mb-2 font-body text-xs font-bold text-purple-300">Panjang Busur AB</p>
            <div className="text-center"><M math="\text{Busur } AB = \dfrac{\alpha}{360°} \times 2\pi r" /></div>
          </div>
          <div className="rounded-2xl border border-fuchsia-500/25 bg-fuchsia-500/10 px-4 py-3">
            <p className="mb-2 font-body text-xs font-bold text-fuchsia-300">Luas Juring OAB</p>
            <div className="text-center"><M math="\text{Juring OAB} = \dfrac{\alpha}{360°} \times \pi r^2" /></div>
          </div>
          <div className="rounded-2xl border border-pink-500/25 bg-pink-500/10 px-4 py-3">
            <p className="mb-2 font-body text-xs font-bold text-pink-300">Luas Tembereng</p>
            <div className="text-center"><M math="\text{Tembereng} = \text{Juring OAB} - \Delta OAB" /></div>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
          <p className="font-body text-xs leading-relaxed text-white/60">
            <span className="font-semibold text-fuchsia-300">Keterangan:</span> α = sudut pusat (°), r = jari-jari.
            Pastikan sudut dalam derajat, bukan radian.
          </p>
        </div>
      </div>
    </section>
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">D. Perbandingan Busur dan Juring</h2>
      <div className="space-y-4">
        <PerbandinganSVG />
        <div className="rounded-2xl border border-sky-500/25 bg-sky-500/10 px-4 py-4">
          <p className="mb-3 text-center font-body text-xs font-bold text-sky-300">Dalam satu lingkaran yang sama berlaku:</p>
          <div className="mb-3 text-center">
            <M math="\dfrac{\angle AOB}{\angle COD} = \dfrac{\widehat{AB}}{\widehat{CD}} = \dfrac{L_{\text{juring AOB}}}{L_{\text{juring COD}}}" />
          </div>
        </div>
        <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/10 px-3 py-3">
          <p className="mb-1 font-body text-xs font-bold text-cyan-300">💡 Cara Menggunakan</p>
          <p className="font-body text-xs leading-relaxed text-white/65">
            Jika diketahui dua sudut pusat dan salah satu busur/juring, gunakan perbandingan untuk mencari yang lain.
            Contoh: jika <M math="\angle AOB = 40°" />, <M math="\angle COD = 80°" />, dan busur AB = 14 cm,
            maka busur CD = 28 cm.
          </p>
        </div>
      </div>
    </section>
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">E. Sudut-Sudut pada Lingkaran</h2>
      <div className="space-y-5">
        <div className="space-y-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3">
          <p className="font-body text-xs font-bold text-emerald-300">1. Sudut Pusat &amp; Sudut Keliling (busur sama)</p>
          <SudutPusatKelilingSVG />
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/5 px-3 py-2 text-center text-xs"><M math="\angle AOB = 2 \angle ACB" /></div>
            <div className="rounded-lg bg-white/5 px-3 py-2 text-center text-xs"><M math="\angle ACB = \tfrac{1}{2} \angle AOB" /></div>
          </div>
        </div>
        <div className="space-y-3 rounded-2xl border border-teal-500/25 bg-teal-500/10 px-4 py-3">
          <p className="font-body text-xs font-bold text-teal-300">2. Sudut Keliling yang Menghadap Diameter</p>
          <SudutDiameterSVG />
          <div className="rounded-lg bg-white/5 px-3 py-2 text-center text-xs"><M math="\angle BAC = 90°" /> (sudut siku-siku)</div>
        </div>
        <div className="rounded-2xl border border-green-500/25 bg-green-500/10 px-4 py-3">
          <p className="mb-2 font-body text-xs font-bold text-green-300">3. Sudut Keliling di Busur yang Sama</p>
          <p className="mb-3 font-body text-xs leading-relaxed text-white/70">Semua sudut keliling yang menghadap busur yang sama adalah sama besar.</p>
          <SudutBusurSamaSVG />
          <div className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-center text-xs"><M math="\angle ACB = \angle ADB = \angle AEB" /></div>
        </div>
        <div className="space-y-3 rounded-2xl border border-lime-500/25 bg-lime-500/10 px-4 py-3">
          <p className="font-body text-xs font-bold text-lime-300">4. Sudut pada Segiempat Tali Busur</p>
          <SegiempatTaliBusurSVG />
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/5 px-3 py-2 text-center text-xs"><M math="\angle A + \angle C = 180°" /></div>
            <div className="rounded-lg bg-white/5 px-3 py-2 text-center text-xs"><M math="\angle B + \angle D = 180°" /></div>
          </div>
          <p className="text-center font-body text-xs text-white/50">Sudut-sudut yang berhadapan bersuplemen (jumlah 180°)</p>
        </div>
      </div>
    </section>
  </div>
);

export default LingkaranRingkasanMateri;
