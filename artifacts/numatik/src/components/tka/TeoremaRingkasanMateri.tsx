import "katex/dist/katex.min.css";
import { InlineMath } from "react-katex";

const PythagorasSegitigaSVG = () => {
  const W = 220, H = 160;
  const Bx = W - 30, By = H - 30;
  const Ax = 40, Ay = H - 30;
  const Cx = 40, Cy = 30;

  return (
    <div className="my-3 flex justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-1/2 max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 bg-white/5">
        <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill="none" stroke="#22d3ee" strokeWidth="2" />
        <rect x={Ax} y={Ay - 12} width="12" height="12" fill="none" stroke="#22d3ee" strokeWidth="1" />
        <text x={(Ax + Bx) / 2} y={By + 16} fill="#fbbf24" fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="middle">a</text>
        <text x={Ax - 10} y={(Ay + Cy) / 2 + 4} fill="#fbbf24" fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">b</text>
        <text x={(Bx + Cx) / 2 + 8} y={(By + Cy) / 2 + 2} fill="#fbbf24" fontSize="14" fontStyle="italic" fontWeight="bold">c</text>
      </svg>
    </div>
  );
};

const JarakDuaTitikSVG = () => {
  const W = 280, H = 220;
  const ox = 50, oy = H - 30;
  const x1Pos = 110, x2Pos = 220;
  const y1Pos = oy - 46, y2Pos = oy - 130;

  return (
    <div className="my-3 flex justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-1/2 max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 bg-white/5">
        <defs>
          <marker id="tka-arrow-jarak-p" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L6,4 L0,8 Z" fill="#fbbf24" />
          </marker>
        </defs>
        <line x1={ox} y1={oy + 4} x2={ox} y2={20} stroke="#fbbf24" strokeWidth="1.5" markerEnd="url(#tka-arrow-jarak-p)" />
        <line x1={ox - 4} y1={oy} x2={W - 14} y2={oy} stroke="#fbbf24" strokeWidth="1.5" markerEnd="url(#tka-arrow-jarak-p)" />
        <line x1={ox} y1={oy} x2={x2Pos + 18} y2={y2Pos - 14} stroke="#e5e7eb" strokeWidth="1.2" />
        <line x1={ox} y1={y2Pos} x2={x2Pos} y2={y2Pos} stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={x2Pos} y1={y2Pos} x2={x2Pos} y2={oy} stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={ox} y1={y1Pos} x2={x1Pos} y2={y1Pos} stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={x1Pos} y1={y1Pos} x2={x1Pos} y2={oy} stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={x1Pos} y1={oy - 3} x2={x1Pos} y2={oy + 3} stroke="#e5e7eb" strokeWidth="1.2" />
        <line x1={x2Pos} y1={oy - 3} x2={x2Pos} y2={oy + 3} stroke="#e5e7eb" strokeWidth="1.2" />
        <line x1={ox - 3} y1={y1Pos} x2={ox + 3} y2={y1Pos} stroke="#e5e7eb" strokeWidth="1.2" />
        <line x1={ox - 3} y1={y2Pos} x2={ox + 3} y2={y2Pos} stroke="#e5e7eb" strokeWidth="1.2" />
        <circle cx={x1Pos} cy={y1Pos} r="3.5" fill="#fbbf24" />
        <circle cx={x2Pos} cy={y2Pos} r="3.5" fill="#fbbf24" />
        <text x={x1Pos + 7} y={y1Pos + 16} fill="#fbbf24" fontSize="12" fontWeight="bold">P</text>
        <text x={x2Pos + 13} y={y2Pos + 4} fill="#fbbf24" fontSize="12" fontWeight="bold">Q</text>
        <text x={x1Pos} y={oy + 16} fill="#e5e7eb" fontSize="11" textAnchor="middle">x₁</text>
        <text x={x2Pos} y={oy + 16} fill="#e5e7eb" fontSize="11" textAnchor="middle">x₂</text>
        <text x={ox - 6} y={y1Pos + 4} fill="#e5e7eb" fontSize="11" textAnchor="end">y₁</text>
        <text x={ox - 6} y={y2Pos + 4} fill="#e5e7eb" fontSize="11" textAnchor="end">y₂</text>
      </svg>
    </div>
  );
};

const Segitiga306090SVG = () => {
  const W = 280, H = 160;
  const Ax = 30, Ay = H - 30;
  const Bx = W - 40, By = H - 30;
  const Cx = W - 40, Cy = 30;

  return (
    <div className="my-3 flex justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-1/2 max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 bg-white/5">
        <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill="none" stroke="#22d3ee" strokeWidth="2" />
        <rect x={Bx - 12} y={By - 12} width="12" height="12" fill="none" stroke="#22d3ee" strokeWidth="1" />
        <path d={`M ${Ax + 28} ${Ay} A 28 28 0 0 0 ${Ax + 25} ${Ay - 12}`} fill="none" stroke="#fbbf24" strokeWidth="1.2" />
        <path d={`M ${Cx} ${Cy + 22} A 22 22 0 0 1 ${Cx - 20} ${Cy + 9}`} fill="none" stroke="#fbbf24" strokeWidth="1.2" />
        <text x={Ax + 36} y={Ay - 4} fill="#fbbf24" fontSize="11" fontWeight="bold">30°</text>
        <text x={Cx - 26} y={Cy + 32} fill="#fbbf24" fontSize="11" fontWeight="bold">60°</text>
        <text x={(Ax + Bx) / 2} y={By + 18} fill="#e5e7eb" fontSize="14" fontWeight="bold" textAnchor="middle">√3</text>
        <text x={Bx + 8} y={(By + Cy) / 2 + 4} fill="#e5e7eb" fontSize="14" fontWeight="bold">1</text>
        <text x={(Ax + Cx) / 2 - 6} y={(Ay + Cy) / 2 - 4} fill="#e5e7eb" fontSize="14" fontWeight="bold" textAnchor="middle">2</text>
      </svg>
    </div>
  );
};

const Segitiga454590SVG = () => {
  const W = 220, H = 200;
  const Ax = 30, Ay = H - 30;
  const Bx = W - 40, By = H - 30;
  const Cx = W - 40, Cy = 30;

  return (
    <div className="my-3 flex justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-1/2 max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 bg-white/5">
        <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill="none" stroke="#22d3ee" strokeWidth="2" />
        <rect x={Bx - 12} y={By - 12} width="12" height="12" fill="none" stroke="#22d3ee" strokeWidth="1" />
        <path d={`M ${Ax + 24} ${Ay} A 24 24 0 0 0 ${Ax + 17} ${Ay - 17}`} fill="none" stroke="#fbbf24" strokeWidth="1.2" />
        <path d={`M ${Cx} ${Cy + 24} A 24 24 0 0 1 ${Cx - 17} ${Cy + 17}`} fill="none" stroke="#fbbf24" strokeWidth="1.2" />
        <text x={Ax + 28} y={Ay - 4} fill="#fbbf24" fontSize="11" fontWeight="bold">45°</text>
        <text x={Cx - 24} y={Cy + 38} fill="#fbbf24" fontSize="11" fontWeight="bold">45°</text>
        <text x={(Ax + Bx) / 2} y={By + 18} fill="#e5e7eb" fontSize="14" fontWeight="bold" textAnchor="middle">1</text>
        <text x={Bx + 8} y={(By + Cy) / 2 + 4} fill="#e5e7eb" fontSize="14" fontWeight="bold">1</text>
        <text x={(Ax + Cx) / 2 - 4} y={(Ay + Cy) / 2 - 4} fill="#e5e7eb" fontSize="14" fontWeight="bold" textAnchor="middle">√2</text>
      </svg>
    </div>
  );
};

const renderWithLatex = (text: string) => {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, index) =>
    part.startsWith("$") && part.endsWith("$")
      ? <InlineMath key={index} math={part.slice(1, -1)} />
      : <span key={index}>{part}</span>
  );
};

const renderText = (content: string, sectionIndex: number) => (
  <div className="font-body text-sm text-white/80 whitespace-pre-wrap leading-relaxed">
    {content.split("\n").map((line, index) => {
      const trimmed = line.trim();
      if (/^\d+\. [A-Z]/.test(trimmed)) {
        return (
          <div key={index} className="mt-4 mb-1 font-bold text-yellow-400 text-sm">
            {renderWithLatex(trimmed)}
            {sectionIndex === 3 && trimmed.startsWith("1.") && <Segitiga306090SVG />}
            {sectionIndex === 3 && trimmed.startsWith("2.") && <Segitiga454590SVG />}
          </div>
        );
      }
      if (trimmed.startsWith("$") && trimmed.endsWith("$") && trimmed.length > 2) {
        return (
          <div key={index} className="important-formula my-3 px-4 py-3 rounded-xl border-2 border-cyan-400/60 bg-cyan-950/40 text-center font-bold text-white text-base shadow-lg shadow-cyan-900/30">
            <span className="block text-[10px] text-cyan-400 font-semibold uppercase tracking-widest mb-1">Rumus Penting</span>
            {renderWithLatex(trimmed)}
          </div>
        );
      }
      if (trimmed === "") return <div key={index} className="h-2" />;
      return <div key={index} className="mb-1">{renderWithLatex(line)}</div>;
    })}
  </div>
);

const TeoremaRingkasanMateri = () => (
  <div className="space-y-3">
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">A. Konsep Dasar Pythagoras</h2>
      {renderText(`1. Kuadrat bilangan
$a^2 = a \\times a$ atau $a^2 = (-a) \\times (-a)$

2. Akar dari bilangan pada konsep Teorema Pythagoras diambil yang hasilnya positif karena sisi pada segitiga adalah bilangan positif.
$x^2 = p^2$ maka $x = p$
$x^2 = p$ maka $x = \\sqrt{p}$
$\\sqrt{a^2p} = a\\sqrt{p}$

3. Jika a, b, c merupakan sisi segitiga dan c merupakan sisi yang paling panjang, maka untuk membuat suatu segitiga harus dipenuhi syarat:
$c < a + b$

4. Jika a, b, c merupakan sisi segitiga dan c paling panjang:
$c^2 > a^2 + b^2$ : segitiga tumpul di C
$c^2 = a^2 + b^2$ : segitiga siku-siku di C
$c^2 < a^2 + b^2$ : segitiga lancip di C`, 0)}
    </section>
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">B. Teorema Pythagoras</h2>
      <PythagorasSegitigaSVG />
      {renderText(`Diketahui segitiga siku-siku dengan sisi terpanjang c (sisi miring yang berhadapan dengan sudut siku-siku), sisi tegak a dan b, maka berlaku:

"Sisi terpanjang (sisi miring) kuadrat sama dengan jumlah kuadrat sisi-sisi lainnya."

$c^2 = a^2 + b^2$
$a^2 = c^2 - b^2$
$b^2 = c^2 - a^2$`, 1)}
    </section>
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">C. Jarak Antara 2 Titik Koordinat</h2>
      <JarakDuaTitikSVG />
      {renderText(`$|PQ| = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$

$|PQ|$: jarak titik P dan Q`, 2)}
    </section>
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">D. Sudut Khusus pada Segitiga Siku-siku</h2>
      {renderText(`1. Sudut $30°$ dan $60°$
Pada segitiga siku-siku dengan sudut $30°$, $60°$, dan $90°$:
- Sisi di depan sudut $30°$ = $\\frac{1}{2}$ sisi miring
- Sisi di depan sudut $60°$ = $\\frac{\\sqrt{3}}{2}$ sisi miring

2. Sudut $45°$
Pada segitiga siku-siku sama kaki dengan sudut $45°$, $45°$, dan $90°$:
- Kedua sisi tegak sama panjang
- Sisi miring = $\\sqrt{2}$ kali sisi tegak`, 3)}
      <div className="mt-4 rounded-lg border border-cyan-400/40 bg-cyan-950/30 p-3 text-sm text-white/85">
        <p className="mb-2 font-semibold text-cyan-300">Kesimpulan perbandingan sisi pada segitiga siku-siku (depan : samping : miring):</p>
        <p>Sudut 30°: {renderWithLatex("$1 : \\sqrt{3} : 2$")}</p>
        <p>Sudut 60°: {renderWithLatex("$\\sqrt{3} : 1 : 2$")}</p>
        <p>Sudut 45°: {renderWithLatex("$1 : 1 : \\sqrt{2}$")}</p>
      </div>
    </section>
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">E. Aplikasi pada Kehidupan</h2>
      {renderText("Teorema Pythagoras diperlukan dalam menghitung keliling atau luas suatu bangun datar dan aplikasinya; panjang kerangka, luas permukaan, dan volume bangun ruang dan aplikasinya; serta digunakan juga dalam beberapa perhitungan dalam bidang fisika.", 4)}
    </section>
    <section className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
      <h2 className="mb-3 font-display text-sm font-bold text-amber-300">F. Tripel Pythagoras</h2>
      <div className="space-y-4 font-body text-sm text-white/80">
        <p>Tripel Pythagoras adalah 3 bilangan asli yang memenuhi teorema Pythagoras. Artinya, jika terdapat 3 bilangan asli maka kuadrat bilangan terbesar sama dengan jumlah kuadrat dua bilangan lainnya.</p>
        <div className="overflow-hidden rounded-xl border border-cyan-400/30">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-cyan-400/10 text-cyan-200">
              <tr>
                <th className="border border-cyan-400/20 px-3 py-2 text-left">Tipe</th>
                <th className="border border-cyan-400/20 px-3 py-2 text-left">Tripel dasar</th>
                <th className="border border-cyan-400/20 px-3 py-2 text-left">Kelipatan</th>
              </tr>
            </thead>
            <tbody className="text-slate-100">
              <tr className="odd:bg-white/5"><td className="border border-cyan-400/20 px-3 py-2 font-semibold text-cyan-300">1</td><td className="border border-cyan-400/20 px-3 py-2">3, 4, 5</td><td className="border border-cyan-400/20 px-3 py-2">6, 8, 10; 9, 12, 15; ...</td></tr>
              <tr className="odd:bg-white/5"><td className="border border-cyan-400/20 px-3 py-2 font-semibold text-cyan-300">2</td><td className="border border-cyan-400/20 px-3 py-2">5, 12, 13</td><td className="border border-cyan-400/20 px-3 py-2">10, 24, 26; 15, 36, 39; ...</td></tr>
              <tr className="odd:bg-white/5"><td className="border border-cyan-400/20 px-3 py-2 font-semibold text-cyan-300">3</td><td className="border border-cyan-400/20 px-3 py-2">7, 24, 25</td><td className="border border-cyan-400/20 px-3 py-2">14, 48, 50; 21, 72, 75; ...</td></tr>
              <tr className="odd:bg-white/5"><td className="border border-cyan-400/20 px-3 py-2 font-semibold text-cyan-300">4</td><td className="border border-cyan-400/20 px-3 py-2">8, 15, 17</td><td className="border border-cyan-400/20 px-3 py-2">16, 30, 34; 24, 45, 51; ...</td></tr>
              <tr className="odd:bg-white/5"><td className="border border-cyan-400/20 px-3 py-2 font-semibold text-cyan-300">5</td><td className="border border-cyan-400/20 px-3 py-2">9, 40, 41</td><td className="border border-cyan-400/20 px-3 py-2">18, 80, 82; 27, 120, 123; ...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
);

export default TeoremaRingkasanMateri;
