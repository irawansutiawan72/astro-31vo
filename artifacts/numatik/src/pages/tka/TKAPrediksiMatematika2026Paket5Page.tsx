import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";
import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import TKAPredictionHeader from "./TKAPredictionHeader";

const TKAPrediksiMatematika2026Paket5Page = () => {
  const navigate = useNavigate();
  const [expandedPembahasan, setExpandedPembahasan] = useState<Set<number>>(
    new Set(),
  );
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [selectedComplexAnswers, setSelectedComplexAnswers] = useState<
    Record<number, Set<number>>
  >({});
  const [selectedTrueFalse, setSelectedTrueFalse] = useState<
    Record<string, "benar" | "salah">
  >({});

  const togglePembahasan = (n: number) => {
    setExpandedPembahasan((prev) => {
      const next = new Set(prev);
      next.has(n) ? next.delete(n) : next.add(n);
      return next;
    });
  };

  const selectAnswer = (qn: number, idx: number) => {
    playPopSound();
    setSelectedAnswers((prev) => {
      if (prev[qn] === idx) {
        const next = { ...prev };
        delete next[qn];
        return next;
      }
      return { ...prev, [qn]: idx };
    });
  };

  const selectComplexAnswer = (qn: number, idx: number) => {
    playPopSound();
    setSelectedComplexAnswers((prev) => {
      const next = new Set(prev[qn] ?? []);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return { ...prev, [qn]: next };
    });
  };

  const selectTrueFalse = (key: string, choice: "benar" | "salah") => {
    playPopSound();
    setSelectedTrueFalse((prev) => {
      const next = { ...prev };
      if (prev[key] === choice) delete next[key];
      else next[key] = choice;
      return next;
    });
  };

  const ComplexMCQ = ({
    qn,
    items,
  }: {
    qn: number;
    items: { text: React.ReactNode; benar: boolean }[];
  }) => {
    const clicks = selectedComplexAnswers[qn] ?? new Set<number>();
    return (
      <div className="flex flex-col gap-2">
        {items.map((item, i) => {
          const isClicked = clicks.has(i);
          let cls =
            "border rounded-lg px-3 py-2 text-xs font-body transition-all flex items-center justify-between ";
          if (!isClicked) {
            cls +=
              "bg-white/5 border-white/10 text-white/80 cursor-pointer hover:bg-white/10 hover:border-cyan-500/40 active:scale-95";
          } else if (item.benar) {
            cls +=
              "bg-green-900/30 border-green-500/50 text-green-300 font-bold";
          } else {
            cls += "bg-red-900/30 border-red-500/50 text-red-300";
          }
          return (
            <div
              key={i}
              className={cls}
              onClick={() => selectComplexAnswer(qn, i)}
            >
              <span>{item.text}</span>
              {isClicked && item.benar && (
                <span className="ml-2 text-green-400 font-bold shrink-0">
                  ✓ Benar!
                </span>
              )}
              {isClicked && !item.benar && (
                <span className="ml-2 text-red-400 font-bold shrink-0">
                  ✗ Salah
                </span>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const MCQ = ({
    qn,
    options,
    correct,
    cols = 2,
  }: {
    qn: number;
    options: React.ReactNode[];
    correct: number;
    cols?: number;
  }) => {
    const sel = selectedAnswers[qn];
    const answered = sel !== undefined;
    return (
      <div
        className={
          cols === 1 ? "flex flex-col gap-2" : "grid grid-cols-2 gap-2"
        }
      >
        {options.map((opt, i) => {
          const isSelected = sel === i;
          const isCorrect = i === correct;
          let cls =
            "border rounded-lg px-3 py-2 text-xs font-body transition-all flex items-center justify-between ";
          if (!answered) {
            cls +=
              "bg-white/5 border-white/10 text-white/80 cursor-pointer hover:bg-white/10 hover:border-cyan-500/40 active:scale-95";
          } else if (isSelected && isCorrect) {
            cls +=
              "bg-green-900/30 border-green-500/50 text-green-300 font-bold";
          } else if (isSelected) {
            cls += "bg-red-900/30 border-red-500/50 text-red-300";
          } else {
            cls +=
              "bg-white/5 border-white/10 text-white/80 cursor-pointer hover:bg-white/10 hover:border-cyan-500/40";
          }
          return (
            <div key={i} className={cls} onClick={() => selectAnswer(qn, i)}>
              <span>{opt}</span>
              {answered && isSelected && isCorrect && (
                <span className="ml-2 text-green-400 font-bold shrink-0">
                  ✓ Benar!
                </span>
              )}
              {answered && isSelected && !isCorrect && (
                <span className="ml-2 text-red-400 font-bold shrink-0">
                  ✗ Salah
                </span>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const TrueFalseTable = ({
    qn,
    rows,
  }: {
    qn: number;
    rows: { key: string; text: React.ReactNode; correct: "benar" | "salah" }[];
  }) => (
    <div className="overflow-x-auto">
      <table className="w-full text-xs font-body border-collapse">
        <thead>
          <tr className="bg-white/10">
            <th className="border border-white/20 px-3 py-2 text-white text-left">
              Pernyataan
            </th>
            <th className="border border-white/20 px-3 py-2 text-white text-center w-20">
              Benar
            </th>
            <th className="border border-white/20 px-3 py-2 text-white text-center w-20">
              Salah
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const sel = selectedTrueFalse[`${qn}-${row.key}`];
            const answered = sel !== undefined;
            const correctChoice = row.correct;
            return (
              <tr
                key={row.key}
                className={
                  answered
                    ? sel === correctChoice
                      ? "bg-green-900/20"
                      : "bg-red-900/20"
                    : ""
                }
              >
                <td className="border border-white/10 px-3 py-2 text-white/80">
                  {row.text}
                </td>
                {(["benar", "salah"] as const).map((choice) => {
                  const isChosen = sel === choice;
                  const isCorrectCell = correctChoice === choice;
                  let btnCls =
                    "w-full py-1 rounded text-center transition-all cursor-pointer text-xs font-bold ";
                  if (!answered) {
                    btnCls +=
                      "bg-white/5 hover:bg-cyan-500/20 hover:text-cyan-300 text-white/50";
                  } else if (isCorrectCell) {
                    btnCls += "bg-green-700/50 text-green-300";
                  } else if (isChosen) {
                    btnCls += "bg-red-700/50 text-red-300";
                  } else {
                    btnCls += "bg-white/5 text-white/20";
                  }
                  return (
                    <td
                      key={choice}
                      className="border border-white/10 px-2 py-2 text-center"
                    >
                      <div
                        className={btnCls}
                        onClick={() =>
                          selectTrueFalse(`${qn}-${row.key}`, choice)
                        }
                      >
                        {choice === "benar" ? "○" : "○"}
                        {answered && isChosen && isCorrectCell && " ✓"}
                        {answered && isChosen && !isCorrectCell && " ✗"}
                      </div>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const PembahasanBtn = ({ n }: { n: number }) => (
    <button
      onClick={() => {
        playPopSound();
        togglePembahasan(n);
      }}
      className="mt-3 w-full py-2 rounded-lg text-xs font-body font-semibold transition-all border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10"
    >
      {expandedPembahasan.has(n) ? "▲ Tutup Pembahasan" : "▼ Lihat Pembahasan"}
    </button>
  );

  return (
    <div className="tka-prediction-page relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <TKAPredictionHeader packageNumber={5} />

        {/* Petunjuk */}
        <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-4 mb-6">
          <p className="font-body text-blue-300 text-xs font-bold mb-2">
            PETUNJUK UMUM
          </p>
          <ol className="list-decimal list-inside space-y-1 text-white/70 text-xs font-body">
            <li>Berdoalah sebelum dan sesudah mengerjakan test!</li>
            <li>Jumlah soal sebanyak 30 butir soal.</li>
            <li>
              Periksa dan bacalah soal-soal dengan cermat sebelum menjawab!
            </li>
            <li>Periksalah pekerjaan Anda sebelum selesai!</li>
          </ol>
          <p className="font-body text-yellow-300 text-xs font-bold mt-3 mb-1">
            PETUNJUK KHUSUS
          </p>
          <p className="text-white/70 text-xs font-body">
            Jawablah sesuai dengan bentuk soal: pilihan ganda, pilihan ganda
            kompleks, ataupun kategori (Benar/Salah)!
          </p>
        </div>

        {/* Questions */}
        <div className="flex flex-col gap-5">
          {/* Q1 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                1
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Dalam seleksi Olimpiade Sains tersedia 30 butir soal dengan
                pedoman penskoran sebagai berikut:
              </p>
            </div>
            <div className="mb-3 overflow-x-auto">
              <table className="w-full text-xs font-body border-collapse">
                <thead>
                  <tr className="bg-white/10">
                    <th className="border border-white/20 px-3 py-2 text-white text-left">
                      Tiap Butir Soal
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Skor
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-white/10 px-3 py-1.5 text-white/80">
                      Benar
                    </td>
                    <td className="border border-white/10 px-3 py-1.5 text-green-400 text-center font-bold">
                      4
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-white/10 px-3 py-1.5 text-white/80">
                      Salah
                    </td>
                    <td className="border border-white/10 px-3 py-1.5 text-red-400 text-center font-bold">
                      –1
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-white/10 px-3 py-1.5 text-white/80">
                      Tidak Dijawab
                    </td>
                    <td className="border border-white/10 px-3 py-1.5 text-white/60 text-center">
                      0
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="font-body text-white/90 text-sm leading-relaxed mb-3">
              Seorang peserta menjawab 27 butir soal dan 24 di antaranya benar.
              Skor yang diperoleh peserta tersebut adalah ….
            </p>
            <MCQ
              qn={1}
              correct={1}
              options={["A. 90", "B. 93", "C. 96", "D. 108"]}
            />
            <PembahasanBtn n={1} />
            {expandedPembahasan.has(1) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: B. 93
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    1. Tentukan jumlah soal yang dijawab benar, salah, dan tidak
                    dijawab:
                  </p>
                  <p className="text-white/70 ml-3 mb-1">• Benar = 24 soal</p>
                  <p className="text-white/70 ml-3 mb-1">
                    • Salah = 27 – 24 ={" "}
                    <span className="text-yellow-300 font-bold">3 soal</span>
                  </p>
                  <p className="text-white/70 ml-3 mb-1">
                    • Tidak dijawab = 30 – 27 = 3 soal
                  </p>
                  <p className="text-white/80 mb-1">2. Hitung skor:</p>
                  <div className="ml-3 my-2">
                    <BlockMath math="\text{Skor} = (24 \times 4) + (3 \times (-1)) + (3 \times 0)" />
                  </div>
                  <div className="ml-3 my-2">
                    <BlockMath math="= 96 - 3 + 0 = \boxed{93}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Rumus &amp; Trik:
                  </p>
                  <p className="text-white/80">
                    <InlineMath math="\text{Skor} = (B \times 4) + (S \times (-1)) + (T \times 0)" />
                  </p>
                  <p className="text-white/60 mt-1">
                    di mana B = benar, S = salah, T = tidak dijawab.
                  </p>
                  <p className="text-white/70 mt-1">
                    💡 <strong>Tips:</strong> Menjawab soal yang tidak yakin
                    dengan pilihan acak berisiko mengurangi skor. Hitung dulu
                    breakeven-nya: jika peluang benar &gt; 1/4, maka lebih baik
                    dijawab.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q2 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                2
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Diketahui bilangan-bilangan berikut:{" "}
                <InlineMath math="\frac{1}{2};\; 1{,}2;\; 1\frac{1}{4};\; 70\%" />
                . Letak bilangan-bilangan tersebut pada garis bilangan yang
                tepat adalah ….
              </p>
            </div>
            {["A", "B", "C", "D"].map((opt, idx) => {
              const images = [
                "/tka1-q2-opsiA.png",
                "/tka1-q2-opsiB.png",
                "/tka1-q2-opsiC.png",
                "/tka1-q2-opsiD.png",
              ];
              const correct = 2;
              const sel = selectedAnswers[2];
              const answered = sel !== undefined;
              const isCorrect = idx === correct;
              const isSelected = sel === idx;
              let rowCls =
                "flex items-center gap-3 mb-2 rounded-lg px-2 py-1 border transition-all ";
              if (!answered) {
                rowCls +=
                  "border-transparent cursor-pointer hover:bg-white/5 hover:border-cyan-500/30 active:scale-95";
              } else if (isSelected && isCorrect) {
                rowCls += "bg-green-900/20 border-green-500/30";
              } else if (isSelected) {
                rowCls += "bg-red-900/20 border-red-500/30";
              } else {
                rowCls +=
                  "border-transparent cursor-pointer hover:bg-white/5 hover:border-cyan-500/30 active:scale-95";
              }
              return (
                <div
                  key={opt}
                  className={rowCls}
                  onClick={() => selectAnswer(2, idx)}
                >
                  <span
                    className={`font-body text-xs w-4 shrink-0 ${isSelected && isCorrect ? "text-green-300 font-bold" : isSelected && answered ? "text-red-300" : "text-white/60"}`}
                  >
                    {opt}.
                  </span>
                  <img
                    src={images[idx]}
                    alt={`Opsi ${opt}`}
                    className="rounded-lg bg-white p-1 max-w-[270px]"
                  />
                  {answered && isSelected && isCorrect && (
                    <span className="ml-1 text-green-400 font-bold text-xs shrink-0">
                      ✓ Benar!
                    </span>
                  )}
                  {answered && isSelected && !isCorrect && (
                    <span className="ml-1 text-red-400 font-bold text-xs shrink-0">
                      ✗ Salah
                    </span>
                  )}
                </div>
              );
            })}
            <PembahasanBtn n={2} />
            {expandedPembahasan.has(2) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: C. ½ &lt; 70% &lt; 1,2 &lt; 1¼
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    1. Ubah semua bilangan ke bentuk desimal agar mudah
                    dibandingkan:
                  </p>
                  <p className="text-white/70 ml-3">
                    <InlineMath math="\tfrac{1}{2} = 0{,}5" />
                  </p>
                  <p className="text-white/70 ml-3">
                    <InlineMath math="1{,}2 = 1{,}2" />
                  </p>
                  <p className="text-white/70 ml-3">
                    <InlineMath math="1\tfrac{1}{4} = 1{,}25" />
                  </p>
                  <p className="text-white/70 ml-3 mb-2">
                    <InlineMath math="70\% = 0{,}70" />
                  </p>
                  <p className="text-white/80 mb-1">
                    2. Urutkan dari kecil ke besar:
                  </p>
                  <div className="ml-3 my-2">
                    <BlockMath math="0{,}5 < 0{,}70 < 1{,}2 < 1{,}25" />
                  </div>
                  <p className="text-white/80">
                    3. Tulis kembali dalam bentuk aslinya:
                  </p>
                  <div className="ml-3 my-2">
                    <BlockMath math="\frac{1}{2} < 70\% < 1{,}2 < 1\frac{1}{4}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Trik Membandingkan Bilangan Campuran:
                  </p>
                  <p className="text-white/70">
                    Ubah semua ke{" "}
                    <strong className="text-yellow-300">desimal</strong>{" "}
                    terlebih dahulu, baru bandingkan. Pecahan → bagi. Persen →
                    bagi 100. Campuran → pisahkan bagian bulat dan pecahan.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q3 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                3
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Diketahui tiga bilangan 240, 360, dan 450. Faktor persekutuan
                terbesar dari ketiga bilangan tersebut adalah ….
              </p>
            </div>
            <MCQ
              qn={3}
              correct={3}
              options={[
                <span>
                  A. <InlineMath math="2^2 \cdot 3^2 \cdot 5^2" />
                </span>,
                <span>
                  B. <InlineMath math="2^2 \cdot 3^2 \cdot 5" />
                </span>,
                <span>
                  C. <InlineMath math="2 \cdot 3^2 \cdot 5" />
                </span>,
                <span>
                  D. <InlineMath math="2 \cdot 3 \cdot 5" />
                </span>,
              ]}
            />
            <PembahasanBtn n={3} />
            {expandedPembahasan.has(3) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: D. 2 · 3 · 5 = 30
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    1. Faktorkan setiap bilangan ke faktor prima:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="240 = 2^4 \times 3 \times 5" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="360 = 2^3 \times 3^2 \times 5" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="450 = 2 \times 3^2 \times 5^2" />
                  </div>
                  <p className="text-white/80 mb-1">
                    2. Ambil faktor prima yang{" "}
                    <strong className="text-yellow-300">sama</strong> dengan
                    pangkat{" "}
                    <strong className="text-yellow-300">terkecil</strong>:
                  </p>
                  <p className="text-white/70 ml-3">
                    • 2 → pangkat min(4,3,1) ={" "}
                    <strong className="text-cyan-300">1</strong>
                  </p>
                  <p className="text-white/70 ml-3">
                    • 3 → pangkat min(1,2,2) ={" "}
                    <strong className="text-cyan-300">1</strong>
                  </p>
                  <p className="text-white/70 ml-3 mb-2">
                    • 5 → pangkat min(1,1,2) ={" "}
                    <strong className="text-cyan-300">1</strong>
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="\text{FPB} = 2^1 \times 3^1 \times 5^1 = 30" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Rumus FPB:
                  </p>
                  <p className="text-white/70">
                    FPB = hasil kali faktor prima yang{" "}
                    <strong className="text-yellow-300">sama</strong> dengan
                    pangkat{" "}
                    <strong className="text-yellow-300">terkecil</strong>.
                  </p>
                  <p className="text-white/70 mt-1">
                    💡 <strong>Trik:</strong> Berbeda dengan KPK yang mengambil
                    pangkat terbesar, FPB mengambil pangkat terkecil. Ingat:{" "}
                    <em>F</em>PB = terkecil (pangkat).
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q4 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                4
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar salah satu sisi dinding rumah berikut!
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/q4-wall-shape.png"
                alt="Gambar sisi dinding rumah dengan dimensi: lebar 12m, tinggi kiri 8m, tinggi kanan 5m, dan 4m"
                className="max-w-full w-72 md:w-80 rounded-lg bg-white p-2"
              />
            </div>
            <p className="font-body text-white/90 text-sm leading-relaxed mb-3">
              Ayah akan mengecat dinding tersebut. Di toko tersedia dua kemasan
              cat dengan merek yang sama seperti pada tabel.
            </p>
            <div className="mb-3 overflow-x-auto">
              <table className="w-full text-xs font-body border-collapse">
                <thead>
                  <tr className="bg-white/10">
                    <th className="border border-white/20 px-2 py-2 text-white">
                      Kemasan
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      Kemampuan pengecatan (kualitas baik/kg)
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      Kemasan Tersedia
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      Harga Tiap Kemasan
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      A
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      10 m²
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      2 kg
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      Rp50.000,00
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      B
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      15 m²
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      1 kg
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      Rp30.000,00
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="font-body text-white/90 text-sm leading-relaxed mb-3">
              Berapa banyak cat kemasan A dan B yang harus dibeli ayah agar
              biaya yang dikeluarkan minimum?
            </p>
            <MCQ
              qn={4}
              correct={0}
              cols={1}
              options={[
                "A. 5 kemasan B tanpa kemasan A",
                "B. 3 kemasan B dan 2 kemasan A",
                "C. 2 kemasan B dan 3 kemasan A",
                "D. 1 kemasan B dan 3 kemasan A",
              ]}
            />
            <PembahasanBtn n={4} />
            {expandedPembahasan.has(4) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: A. 5 kemasan B tanpa kemasan A
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Luas dinding terdiri atas persegi panjang dan segitiga:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="12 \times 5 + \frac{1}{2}(12-4)(8-5) = 60 + 12 = 72\text{ m}^2" />
                  </div>
                  <p className="text-white/80 mb-1">
                    Kemasan A mengecat 20 m² dengan biaya Rp50.000 (Rp2.500/m²).
                    Kemasan B mengecat 15 m² dengan biaya Rp30.000 (Rp2.000/m²).
                  </p>
                  <p className="text-white/80 mb-1">
                    Lima kemasan B mengecat 5 × 15 = 75 m², cukup untuk 72 m²,
                    dengan biaya 5 × Rp30.000 ={" "}
                    <strong className="text-green-300">Rp150.000</strong>.
                  </p>
                  <p className="text-white/80 mb-1">
                    Perbandingan: 4B + 1A berharga Rp170.000; 1B + 3A Rp180.000;
                    3B + 2A Rp190.000; dan 4A Rp200.000. Jadi, 5 kemasan B
                    adalah pilihan termurah.
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Luas yang harus dicat 72 m². Biaya minimum diperoleh dengan
                    membeli{" "}
                    <strong className="text-green-300">5 kemasan B</strong>,
                    seharga Rp150.000.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q5 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                5
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan denah rumah berikut!
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q5-denah.png"
                alt="Denah Rumah"
                className="rounded-lg bg-white p-1 max-w-full"
              />
            </div>
            <p className="font-body text-white/80 text-xs mb-3 leading-relaxed">
              Denah tersebut digambar dengan skala 1 : 50 dan satuan angka pada
              gambar adalah cm. Pilih{" "}
              <strong className="text-yellow-400">lebih dari satu</strong>{" "}
              pernyataan yang benar:
            </p>
            <ComplexMCQ
              qn={5}
              items={[
                {
                  text: "1. Luas Kamar Tidur 1 dan 2 sebenarnya 18 m²",
                  benar: true,
                },
                {
                  text: "2. Luas seluruh lahan sebenarnya 400 m²",
                  benar: false,
                },
                {
                  text: "3. Keliling seluruh lahan sebenarnya 41 m",
                  benar: true,
                },
                { text: "4. Keliling garasi sebenarnya 38 m", benar: false },
              ]}
            />
            <PembahasanBtn n={5} />
            {expandedPembahasan.has(5) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Pernyataan yang BENAR: 1 dan 3
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    (1) Kamar Tidur 1 dan 2 masing-masing berukuran 6 cm × 6 cm
                    pada denah. Dengan skala 1:50, ukurannya 3 m × 3 m atau 9 m²
                    per kamar, total 18 m².{" "}
                    <span className="text-green-300">BENAR</span>.
                  </p>
                  <p className="text-white/80 mb-1">
                    (2) Lahan 25 cm × 16 cm pada denah menjadi 12,5 m × 8 m,
                    sehingga luasnya 100 m², bukan 400 m².{" "}
                    <span className="text-red-300">SALAH</span>.
                  </p>
                  <p className="text-white/80 mb-1">
                    (3) Keliling lahan = 2 × (12,5 + 8) = <strong>41 m</strong>.{" "}
                    <span className="text-green-300">BENAR</span>.
                  </p>
                  <p className="text-white/80 mb-1">
                    (4) Garasi 11 cm × 8 cm pada denah menjadi 5,5 m × 4 m.
                    Kelilingnya 2 × (5,5 + 4) = 19 m, bukan 38 m.{" "}
                    <span className="text-red-300">SALAH</span>.
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Pernyataan yang benar adalah{" "}
                    <strong className="text-green-300">1 dan 3</strong>. Skala
                    1:50 berarti 1 cm pada denah mewakili 0,5 m sebenarnya.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q6 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                6
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Seorang peternak memiliki 200 ekor ayam dan menyediakan pakan
                yang cukup untuk 30 hari. Setelah 12 hari berjalan, peternak
                tersebut menjual 50 ekor ayamnya. Sisa pakan yang tersedia akan
                habis dalam waktu ….
              </p>
            </div>
            <MCQ
              qn={6}
              correct={1}
              options={["A. 18 hari", "B. 24 hari", "C. 30 hari", "D. 32 hari"]}
            />
            <PembahasanBtn n={6} />
            {expandedPembahasan.has(6) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: B. 24 hari
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    1. Hitung total pakan awal (dalam satuan ayam×hari):
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="\text{Total pakan} = 200 \times 30 = 6.000 \text{ (ayam·hari)}" />
                  </div>
                  <p className="text-white/80 mb-1">
                    2. Pakan yang sudah terpakai setelah 12 hari (200 ekor):
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="= 200 \times 12 = 2.400 \text{ (ayam·hari)}" />
                  </div>
                  <p className="text-white/80 mb-1">3. Sisa pakan:</p>
                  <div className="ml-3 my-1">
                    <BlockMath math="= 6.000 - 2.400 = 3.600 \text{ (ayam·hari)}" />
                  </div>
                  <p className="text-white/80 mb-1">
                    4. Setelah 12 hari, jumlah ayam tersisa = 200 – 50 = 150
                    ekor. Sisa pakan habis dalam:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="t = \frac{3.600}{150} = \boxed{24 \text{ hari}}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Rumus Perbandingan Berbalik Nilai:
                  </p>
                  <p className="text-white/70">
                    <InlineMath math="\frac{n_1}{n_2} = \frac{t_2}{t_1}" /> →{" "}
                    <InlineMath math="n_1 \times t_1 = n_2 \times t_2" />
                  </p>
                  <p className="text-white/70 mt-1">
                    💡 <strong>Trik:</strong> Jumlah hewan × hari = konstanta
                    (tetap). Makin banyak hewan, makin cepat pakan habis
                    (berbalik nilai).
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q7 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                7
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Di sebuah toko buah, harga 5 kilogram jeruk Rp120.000,00. Jika
                Ibu memiliki uang Rp250.000,00 dan akan membeli 9 kilogram jeruk
                yang sama, maka uang kembalian yang diterima Ibu adalah …..
              </p>
            </div>
            <MCQ
              qn={7}
              correct={0}
              options={[
                "A. Rp34.000,00",
                "B. Rp32.000,00",
                "C. Rp25.000,00",
                "D. Rp10.000,00",
              ]}
            />
            <PembahasanBtn n={7} />
            {expandedPembahasan.has(7) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: A. Rp34.000,00
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    1. Cari harga per kg jeruk:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="\text{Harga/kg} = \frac{Rp120.000}{5} = Rp24.000/\text{kg}" />
                  </div>
                  <p className="text-white/80 mb-1">2. Harga 9 kg jeruk:</p>
                  <div className="ml-3 my-1">
                    <BlockMath math="= 9 \times Rp24.000 = Rp216.000" />
                  </div>
                  <p className="text-white/80 mb-1">3. Uang kembalian:</p>
                  <div className="ml-3 my-1">
                    <BlockMath math="= Rp250.000 - Rp216.000 = \boxed{Rp34.000}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Rumus Perbandingan Senilai:
                  </p>
                  <p className="text-white/70">
                    <InlineMath math="\frac{n_1}{n_2} = \frac{h_1}{h_2}" /> →{" "}
                    <InlineMath math="h_2 = \frac{n_2 \times h_1}{n_1}" />
                  </p>
                  <p className="text-white/70 mt-1">
                    💡 <strong>Trik:</strong> Cari harga satuan (per kg)
                    terlebih dahulu, lalu kalikan dengan jumlah yang diinginkan.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q8 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                8
              </span>
              <div>
                <p className="font-body text-white/90 text-sm leading-relaxed mb-2">
                  Diketahui dua bilangan <InlineMath math="A = 3\sqrt{2} + 5" />{" "}
                  dan <InlineMath math="B = 2\sqrt{2} - 3" />. Tentukan benar
                  atau salah setiap pernyataan berikut:
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-body border-collapse">
                <thead>
                  <tr className="bg-white/10">
                    <th className="border border-white/20 px-3 py-2 text-white text-left">
                      Pernyataan
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Benar
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Salah
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      {
                        key: "8_1",
                        label: (
                          <span>
                            (1) <InlineMath math="A + B = 5\sqrt{2} + 2" />
                          </span>
                        ),
                        correct: "benar",
                      },
                      {
                        key: "8_2",
                        label: (
                          <span>
                            (2) <InlineMath math="A - B = \sqrt{2} + 8" />
                          </span>
                        ),
                        correct: "benar",
                      },
                      {
                        key: "8_3",
                        label: (
                          <span>
                            (3) <InlineMath math="A \times B = \sqrt{2} - 15" />
                          </span>
                        ),
                        correct: "salah",
                      },
                    ] as const
                  ).map((row) => {
                    const picked = selectedTrueFalse[row.key];
                    const benarPicked = picked === "benar";
                    const salahPicked = picked === "salah";
                    const benarCorrect = row.correct === "benar";
                    return (
                      <tr key={row.key}>
                        <td className="border border-white/10 px-3 py-2 text-white/80">
                          {row.label}
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "benar")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs ${benarPicked ? (benarCorrect ? "bg-green-900/50 border border-green-500/50 text-green-300" : "bg-red-900/50 border border-red-500/50 text-red-300") : "bg-white/5 border border-white/10 text-white/70 hover:bg-green-900/20 hover:border-green-500/30 hover:text-green-300 cursor-pointer"}`}
                          >
                            {benarPicked
                              ? benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Benar"}
                          </button>
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "salah")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs ${salahPicked ? (!benarCorrect ? "bg-green-900/50 border border-green-500/50 text-green-300" : "bg-red-900/50 border border-red-500/50 text-red-300") : "bg-white/5 border border-white/10 text-white/70 hover:bg-red-900/20 hover:border-red-500/30 hover:text-red-300 cursor-pointer"}`}
                          >
                            {salahPicked
                              ? !benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Salah"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <PembahasanBtn n={8} />
            {expandedPembahasan.has(8) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ (1) BENAR, (2) BENAR, (3) SALAH
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-2">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 font-bold mb-1">
                    Pernyataan (1): A + B
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="A+B = (3\sqrt{2}+5)+(2\sqrt{2}-3) = 5\sqrt{2}+2 \checkmark \text{ (BENAR)}" />
                  </div>
                  <p className="text-white/80 font-bold mb-1">
                    Pernyataan (2): A − B
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="A-B = (3\sqrt{2}+5)-(2\sqrt{2}-3) = \sqrt{2}+8 \checkmark \text{ (BENAR)}" />
                  </div>
                  <p className="text-white/80 font-bold mb-1">
                    Pernyataan (3): A × B
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="A \times B = (3\sqrt{2}+5)(2\sqrt{2}-3)" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="= 6 \cdot 2 - 9\sqrt{2} + 10\sqrt{2} - 15 = 12 + \sqrt{2} - 15 = \sqrt{2}-3" />
                  </div>
                  <p className="text-white/70 ml-3">
                    Hasilnya <InlineMath math="A \times B = \sqrt{2}-3" />,
                    bukan <InlineMath math="\sqrt{2}-15" /> →{" "}
                    <span className="text-red-300">SALAH</span>
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Trik Operasi Bentuk Akar:
                  </p>
                  <p className="text-white/70">
                    Suku yang memuat <InlineMath math="\sqrt{2}" /> hanya bisa
                    dijumlahkan/dikurangkan dengan sesama{" "}
                    <InlineMath math="\sqrt{2}" />. Perkalian: gunakan{" "}
                    <strong>FOIL</strong> (depan-luar-dalam-belakang) dan ingat{" "}
                    <InlineMath math="\sqrt{2} \times \sqrt{2} = 2" />.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q9 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                9
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar beberapa strategi potongan harga dari empat
                toko berikut! Paman ingin membeli 3 buah baju yang sama di salah
                satu toko tersebut. Agar mendapatkan harga total termurah, toko
                yang dipilih Paman adalah ….
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q9-toko.png"
                alt="Strategi Potongan Harga Empat Toko"
                className="rounded-lg bg-white p-1 max-w-full"
              />
            </div>
            <MCQ
              qn={9}
              correct={2}
              options={[
                "A. Toko Merapi",
                "B. Toko Merbabu",
                "C. Toko Himalaya",
                "D. Toko Suralaya",
              ]}
            />
            <PembahasanBtn n={9} />
            {expandedPembahasan.has(9) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: C. Toko Himalaya
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-2">
                    Langkah Penyelesaian — harga satu baju Rp600.000:
                  </p>
                  <p className="text-white/80 font-bold">
                    Merapi (diskon 60%):
                  </p>
                  <p className="text-white/70 ml-3 mb-2">
                    3 × Rp240.000 = Rp720.000.
                  </p>
                  <p className="text-white/80 font-bold">
                    Merbabu (beli 2 gratis 1):
                  </p>
                  <p className="text-white/70 ml-3 mb-2">
                    Untuk 3 baju, bayar 2 × Rp600.000 = Rp1.200.000.
                  </p>
                  <p className="text-white/80 font-bold">
                    Himalaya (diskon 50% lalu 25%):
                  </p>
                  <p className="text-white/70 ml-3 mb-2">
                    Harga per baju = Rp600.000 × 50% × 75% = Rp225.000. Total 3
                    × Rp225.000 ={" "}
                    <strong className="text-green-300">Rp675.000</strong>.
                  </p>
                  <p className="text-white/80 font-bold">
                    Suralaya (potongan Rp350.000 per baju):
                  </p>
                  <p className="text-white/70 ml-3 mb-2">
                    3 × (Rp600.000 − Rp350.000) = Rp750.000.
                  </p>
                  <p className="text-white/80">
                    Harga paling rendah adalah{" "}
                    <strong className="text-green-300">
                      Rp675.000 di Toko Himalaya
                    </strong>
                    .
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Bandingkan total harga untuk jumlah barang yang sama. Toko
                    Himalaya paling murah, yaitu{" "}
                    <strong className="text-green-300">Rp675.000</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q10 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                10
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Diketahui persamaan <InlineMath math="4(2x+3)-13=5x+8" />. Nilai
                dari <InlineMath math="6x+5" /> adalah ….
              </p>
            </div>
            <MCQ
              qn={10}
              correct={3}
              options={["A. 3", "B. 13", "C. 21", "D. 23"]}
            />
            <PembahasanBtn n={10} />
            {expandedPembahasan.has(10) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: D. 23
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    1. Selesaikan persamaan untuk x:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="4(2x+3)-13 = 5x+8" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="8x+12-13 = 5x+8" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="8x-1 = 5x+8" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="3x = 9 \Rightarrow x = 3" />
                  </div>
                  <p className="text-white/80 mb-1">
                    2. Substitusi x = 3 ke <InlineMath math="6x+5" />:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="6(3)+5 = 18+5 = \boxed{23}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Trik PLSV:
                  </p>
                  <p className="text-white/70">
                    Soal tidak menanyakan nilai x, melainkan nilai ekspresi
                    lain. Setelah menemukan x,{" "}
                    <strong className="text-yellow-300">
                      substitusi langsung
                    </strong>{" "}
                    ke ekspresi yang ditanyakan. Jangan lupa distribusikan tanda
                    kurung terlebih dahulu.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q11 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                11
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Aldi memiliki uang sebesar Rp100.000,00 yang akan digunakan
                untuk membeli buku dan pulpen. Biaya perjalanan menuju toko
                Rp8.000,00. Harga sebuah buku Rp9.000,00 dan harga sebuah pulpen
                Rp7.000,00. Jika Aldi membeli 3 pulpen, maka jumlah maksimal
                buku yang dapat dibeli adalah ….
              </p>
            </div>
            <MCQ
              qn={11}
              correct={1}
              options={["A. 6 buah", "B. 7 buah", "C. 8 buah", "D. 9 buah"]}
            />
            <PembahasanBtn n={11} />
            {expandedPembahasan.has(11) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: B. 7 buah
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    1. Hitung sisa uang setelah biaya perjalanan dan 3 pulpen:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="\text{Sisa} = 100.000 - 8.000 - (3 \times 7.000)" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="= 100.000 - 8.000 - 21.000 = 71.000" />
                  </div>
                  <p className="text-white/80 mb-1">
                    2. Jumlah maksimal buku yang bisa dibeli:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="n = \left\lfloor \frac{71.000}{9.000} \right\rfloor = \lfloor 7{,}88... \rfloor = \boxed{7 \text{ buah}}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Tips Pertidaksamaan Anggaran:
                  </p>
                  <p className="text-white/70">
                    Kurangi semua pengeluaran yang sudah pasti (ongkos, barang
                    wajib), lalu bagi sisa uang dengan harga satuan barang yang
                    ditanyakan.{" "}
                    <strong className="text-yellow-300">
                      Bulatkan ke bawah
                    </strong>{" "}
                    karena tidak bisa membeli setengah barang.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q12 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                12
              </span>
              <div>
                <p className="font-body text-white/90 text-sm leading-relaxed mb-2">
                  Di sebuah toko bumbu diketahui:
                </p>
                <ul className="list-disc list-inside text-white/80 text-sm font-body space-y-1 mb-2">
                  <li>
                    Harga 4 kg bawang merah dan 3 kg cabai merah adalah
                    Rp360.000,00.
                  </li>
                  <li>
                    Harga 2 kg bawang merah dan 5 kg cabai merah adalah
                    Rp390.000,00.
                  </li>
                </ul>
                <p className="font-body text-white/80 text-xs mb-2">
                  Pilih{" "}
                  <strong className="text-yellow-400">lebih dari satu</strong>{" "}
                  pernyataan yang benar:
                </p>
              </div>
            </div>
            <ComplexMCQ
              qn={12}
              items={[
                {
                  text: "1. Harga 1 kg bawang merah adalah Rp47.000,00.",
                  benar: false,
                },
                {
                  text: "2. Harga 1 kg cabai merah adalah Rp60.000,00.",
                  benar: true,
                },
                {
                  text: "3. Harga 1 kg bawang merah dan 2 kg cabai merah adalah Rp165.000,00.",
                  benar: true,
                },
                {
                  text: "4. Selisih harga 1 kg cabai merah dan 1 kg bawang merah adalah Rp15.000,00.",
                  benar: true,
                },
              ]}
            />
            <PembahasanBtn n={12} />
            {expandedPembahasan.has(12) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ BENAR: Pernyataan 2, 3, dan 4
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian (Sistem Persamaan Linear):
                  </p>
                  <p className="text-white/80 mb-1">
                    Misalkan: m = harga bawang merah/kg, c = harga cabai
                    merah/kg
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="\begin{cases} 4m + 3c = 360.000 \quad ...(1) \\ 2m + 5c = 390.000 \quad ...(2)\end{cases}" />
                  </div>
                  <p className="text-white/80 mb-1">
                    Eliminasi m: kalikan (2) dengan 2:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="4m + 10c = 780.000 \quad ...(3)" />
                  </div>
                  <p className="text-white/80 mb-1">(3) − (1):</p>
                  <div className="ml-3 my-1">
                    <BlockMath math="7c = 420.000 \Rightarrow c = 60.000" />
                  </div>
                  <p className="text-white/80 mb-1">Substitusi ke (1):</p>
                  <div className="ml-3 my-1">
                    <BlockMath math="4m + 180.000 = 360.000 \Rightarrow 4m = 180.000 \Rightarrow m = 45.000" />
                  </div>
                  <p className="text-white/80 mb-1 mt-2">
                    Cek tiap pernyataan:
                  </p>
                  <p className="text-white/70 ml-3">
                    • (1) m = Rp45.000 ≠ Rp47.000 →{" "}
                    <span className="text-red-300">SALAH</span>
                  </p>
                  <p className="text-white/70 ml-3">
                    • (2) c = Rp60.000 ✓ →{" "}
                    <span className="text-green-300">BENAR</span>
                  </p>
                  <p className="text-white/70 ml-3">
                    • (3) m + 2c = 45.000+120.000 = Rp165.000 ✓ →{" "}
                    <span className="text-green-300">BENAR</span>
                  </p>
                  <p className="text-white/70 ml-3">
                    • (4) c − m = 60.000−45.000 = Rp15.000 ✓ →{" "}
                    <span className="text-green-300">BENAR</span>
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Metode Eliminasi SPLDV:
                  </p>
                  <p className="text-white/70">
                    Untuk mengeliminasi satu variabel, samakan koefisiennya
                    dengan perkalian, lalu kurangkan/jumlahkan dua persamaan.
                    Gunakan substitusi untuk menemukan variabel kedua.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q13 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                13
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Luas daerah trapesium tersebut adalah ….
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q13-trapesium.png"
                alt="Trapesium"
                className="rounded-lg bg-white p-1 max-w-[260px]"
              />
            </div>
            <MCQ
              qn={13}
              correct={1}
              cols={1}
              options={[
                <span>
                  A. <InlineMath math="(2x^2 + 7x + 6)\text{ cm}^2" />
                </span>,
                <span>
                  B. <InlineMath math="(2x^2 + 8x + 8)\text{ cm}^2" />
                </span>,
                <span>
                  C. <InlineMath math="(2x^2 + 12x + 16)\text{ cm}^2" />
                </span>,
                <span>
                  D. <InlineMath math="(4x^2 + 8x + 16)\text{ cm}^2" />
                </span>,
              ]}
            />
            <PembahasanBtn n={13} />
            {expandedPembahasan.has(13) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: B. (2x² + 8x + 8) cm²
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Sisi sejajar trapesium adalah (x + 3) dan (3x + 5),
                    sedangkan tingginya (x + 2).
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="L = \frac{1}{2}\big((x+3)+(3x+5)\big)(x+2)" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="= \frac{1}{2}(4x+8)(x+2) = 2(x+2)^2 = 2x^2+8x+8\text{ cm}^2" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Luas trapesium adalah{" "}
                    <strong className="text-green-300">
                      (2x² + 8x + 8) cm²
                    </strong>
                    , yaitu pilihan B.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q14 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                14
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan diagram panah berikut! Tentukan benar atau salah
                untuk setiap pernyataan berikut:
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q14-fungsi.png"
                alt="Diagram Panah Fungsi"
                className="rounded-lg bg-white p-1 max-w-[220px]"
              />
            </div>
            <div className="overflow-x-auto mb-2">
              <table className="w-full text-xs font-body border-collapse">
                <thead>
                  <tr className="bg-white/10">
                    <th className="border border-white/20 px-3 py-2 text-white text-left">
                      Pernyataan
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Benar
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Salah
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      {
                        key: "14_1",
                        label: (
                          <span>
                            (1) Rumus fungsi adalah{" "}
                            <InlineMath math="f(x) = 2x+1" />
                          </span>
                        ),
                        correct: "benar",
                      },
                      {
                        key: "14_2",
                        label: (
                          <span>(2) Daerah hasil adalah {"{5, 9, 13}"}</span>
                        ),
                        correct: "benar",
                      },
                      {
                        key: "14_3",
                        label: (
                          <span>
                            (3) <InlineMath math="a + b = 4" />
                          </span>
                        ),
                        correct: "salah",
                      },
                    ] as const
                  ).map((row) => {
                    const picked = selectedTrueFalse[row.key];
                    const benarPicked = picked === "benar";
                    const salahPicked = picked === "salah";
                    const benarCorrect = row.correct === "benar";
                    return (
                      <tr key={row.key}>
                        <td className="border border-white/10 px-3 py-2 text-white/80">
                          {row.label}
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "benar")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs ${benarPicked ? (benarCorrect ? "bg-green-900/50 border border-green-500/50 text-green-300" : "bg-red-900/50 border border-red-500/50 text-red-300") : "bg-white/5 border border-white/10 text-white/70 hover:bg-green-900/20 hover:border-green-500/30 hover:text-green-300 cursor-pointer"}`}
                          >
                            {benarPicked
                              ? benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Benar"}
                          </button>
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "salah")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs ${salahPicked ? (!benarCorrect ? "bg-green-900/50 border border-green-500/50 text-green-300" : "bg-red-900/50 border border-red-500/50 text-red-300") : "bg-white/5 border border-white/10 text-white/70 hover:bg-red-900/20 hover:border-red-500/30 hover:text-red-300 cursor-pointer"}`}
                          >
                            {salahPicked
                              ? !benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Salah"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <PembahasanBtn n={14} />
            {expandedPembahasan.has(14) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ (1) BENAR, (2) BENAR, (3) SALAH
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Dari diagram, f(2) = 5 dan f(4) = 9. Untuk f(x) = ax + b,
                    diperoleh 2a + b = 5 dan 4a + b = 9, sehingga a = 2 dan b =
                    1. Jadi, f(x) = 2x + 1.
                  </p>
                  <p className="text-white/80 mb-1">
                    (1) Rumus f(x) = 2x + 1, sesuai hasil,{" "}
                    <span className="text-green-300">BENAR</span>.
                  </p>
                  <p className="text-white/80 mb-1">
                    (2) Nilai p = f(6) = 13, sehingga daerah hasilnya{" "}
                    {`{5, 9, 13}`}.{" "}
                    <span className="text-green-300">BENAR</span>.
                  </p>
                  <p className="text-white/80 mb-1">
                    (3) a + b = 2 + 1 = 3, bukan 4.{" "}
                    <span className="text-red-300">SALAH</span>.
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Pernyataan (1) dan (2) benar, sedangkan (3) salah karena a +
                    b = 3.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q15 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                15
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Diketahui suatu barisan aritmatika 8, 11, 14, 17, 20, … Nilai
                dari <InlineMath math="U_{60} - U_{12}" /> adalah ….
              </p>
            </div>
            <MCQ
              qn={15}
              correct={2}
              options={["A. 96", "B. 120", "C. 144", "D. 156"]}
            />
            <PembahasanBtn n={15} />
            {expandedPembahasan.has(15) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: C. 144
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Dari barisan: a = 8, b = 3 (beda)
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="U_n = a + (n-1)b = 8 + (n-1) \cdot 3" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="U_{60} = 8 + 59 \times 3 = 8 + 177 = 185" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="U_{12} = 8 + 11 \times 3 = 8 + 33 = 41" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="U_{60} - U_{12} = 185 - 41 = \boxed{144}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Rumus Suku ke-n Barisan Aritmatika:
                  </p>
                  <p className="text-white/70">
                    <InlineMath math="U_n = a + (n-1)b" />
                  </p>
                  <p className="text-white/70 mt-1">
                    💡 <strong>Trik Cepat:</strong>{" "}
                    <InlineMath math="U_m - U_n = (m-n) \times b" />. Jadi{" "}
                    <InlineMath math="U_{60}-U_{12} = (60-12) \times 3 = 48 \times 3 = 144" />
                    .
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q16 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                16
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar susunan batang korek api berikut! Seorang
                siswa ditugaskan untuk menyusun batang korek api dari pola ke-1
                sampai dengan pola ke-55. Jumlah batang korek api yang
                diperlukan untuk membuat seluruh susunan pola tersebut adalah ….
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q16-pola.png"
                alt="Pola Batang Korek Api"
                className="rounded-lg bg-white p-1 max-w-full"
              />
            </div>
            <MCQ
              qn={16}
              correct={2}
              options={[
                "A. 7.452 batang",
                "B. 7.590 batang",
                "C. 7.755 batang",
                "D. 8.036 batang",
              ]}
            />
            <PembahasanBtn n={16} />
            {expandedPembahasan.has(16) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: C. 7.755 batang
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Banyak batang pada pola 1, 2, 3, dan 4 berturut-turut adalah
                    6, 11, 16, dan 21. Ini barisan aritmetika dengan beda 5,
                    sehingga <InlineMath math="U_n=5n+1" />.
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="U_{55}=5(55)+1=276" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="S_{55}=\frac{55}{2}(6+276)=7.755\text{ batang}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Jumlah batang dari pola pertama sampai pola ke-55 adalah{" "}
                    <strong className="text-green-300">7.755 batang</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q17 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                17
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Berdasarkan informasi pada gambar, tentukan
                benar atau salah untuk setiap pernyataan berikut:
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q17-sudut.png"
                alt="Diagram Sudut Garis Sejajar"
                className="rounded-lg bg-white p-1 max-w-[250px]"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-body border-collapse">
                <thead>
                  <tr className="bg-white/10">
                    <th className="border border-white/20 px-3 py-2 text-white text-left">
                      Pernyataan
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Benar
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Salah
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      {
                        key: "17A",
                        label: (
                          <span>
                            A. Nilai <InlineMath math="x = 97°" />
                          </span>
                        ),
                        correct: "benar",
                      },
                      {
                        key: "17B",
                        label: (
                          <span>
                            B. Nilai <InlineMath math="y = 45°" />
                          </span>
                        ),
                        correct: "salah",
                      },
                      {
                        key: "17C",
                        label: (
                          <span>
                            C. Nilai <InlineMath math="x - y = 42°" />
                          </span>
                        ),
                        correct: "benar",
                      },
                    ] as const
                  ).map((row) => {
                    const picked = selectedTrueFalse[row.key];
                    const benarPicked = picked === "benar";
                    const salahPicked = picked === "salah";
                    const benarCorrect = row.correct === "benar";
                    return (
                      <tr key={row.key}>
                        <td className="border border-white/10 px-3 py-2 text-white/80">
                          {row.label}
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "benar")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs ${benarPicked ? (benarCorrect ? "bg-green-900/50 border border-green-500/50 text-green-300" : "bg-red-900/50 border border-red-500/50 text-red-300") : "bg-white/5 border border-white/10 text-white/70 hover:bg-green-900/20 hover:border-green-500/30 hover:text-green-300 cursor-pointer"}`}
                          >
                            {benarPicked
                              ? benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Benar"}
                          </button>
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "salah")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs ${salahPicked ? (!benarCorrect ? "bg-green-900/50 border border-green-500/50 text-green-300" : "bg-red-900/50 border border-red-500/50 text-red-300") : "bg-white/5 border border-white/10 text-white/70 hover:bg-red-900/20 hover:border-red-500/30 hover:text-red-300 cursor-pointer"}`}
                          >
                            {salahPicked
                              ? !benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Salah"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <PembahasanBtn n={17} />
            {expandedPembahasan.has(17) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ A BENAR, B SALAH, C BENAR
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Pelurus α = 180° − 125° = 55°. Sudut tersebut sehadap dengan
                    y, sehingga y = 55°.
                  </p>
                  <p className="text-white/80 mb-1">
                    Sudut BDC = 180° − 152° = 28°.
                  </p>
                  <p className="text-white/80 mb-1">
                    Jumlah sudut segitiga BCD adalah 180°, maka:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="x=180°-55°-28°=97°" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="x-y=97°-55°=42°" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Nilai <InlineMath math="x=97°" /> dan{" "}
                    <InlineMath math="y=55°" />, sehingga{" "}
                    <InlineMath math="x-y=42°" />. A dan C benar; B salah.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q18 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                18
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Sadewa berada di puncak gedung (C). Ia
                melihat mobil A (hijau) dan mobil B (merah). Dasar gedung (D)
                tempat Sadewa berada terletak segaris dengan kedua mobil
                tersebut. Tentukan benar atau salah:
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q18-pythagoras.png"
                alt="Ilustrasi Gedung dan Mobil"
                className="rounded-lg bg-white p-1 max-w-full"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-body border-collapse">
                <thead>
                  <tr className="bg-white/10">
                    <th className="border border-white/20 px-3 py-2 text-white text-left">
                      Pernyataan
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Benar
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Salah
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      {
                        key: "18A",
                        label:
                          "A. Jarak mobil A (hijau) dengan gedung (AD) = 60 meter.",
                        correct: "salah",
                      },
                      {
                        key: "18B",
                        label:
                          "B. Jarak mobil B (merah) dengan gedung (BD) = 75 meter.",
                        correct: "salah",
                      },
                      {
                        key: "18C",
                        label: "C. Jarak mobil A dengan B adalah = 40 meter.",
                        correct: "benar",
                      },
                    ] as const
                  ).map((row) => {
                    const picked = selectedTrueFalse[row.key];
                    const benarPicked = picked === "benar";
                    const salahPicked = picked === "salah";
                    const benarCorrect = row.correct === "benar";
                    return (
                      <tr key={row.key}>
                        <td className="border border-white/10 px-3 py-2 text-white/80">
                          {row.label}
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "benar")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs ${benarPicked ? (benarCorrect ? "bg-green-900/50 border border-green-500/50 text-green-300" : "bg-red-900/50 border border-red-500/50 text-red-300") : "bg-white/5 border border-white/10 text-white/70 hover:bg-green-900/20 hover:border-green-500/30 hover:text-green-300 cursor-pointer"}`}
                          >
                            {benarPicked
                              ? benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Benar"}
                          </button>
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "salah")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs ${salahPicked ? (!benarCorrect ? "bg-green-900/50 border border-green-500/50 text-green-300" : "bg-red-900/50 border border-red-500/50 text-red-300") : "bg-white/5 border border-white/10 text-white/70 hover:bg-red-900/20 hover:border-red-500/30 hover:text-red-300 cursor-pointer"}`}
                          >
                            {salahPicked
                              ? !benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Salah"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <PembahasanBtn n={18} />
            {expandedPembahasan.has(18) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ A SALAH, B SALAH, C BENAR
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian (Teorema Pythagoras):
                  </p>
                  <p className="text-white/80 mb-1">
                    Tinggi gedung = 120 m, CA = 130 m, dan CB = 150 m.
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="AD=\sqrt{130^2-120^2}=50\text{ m}" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="BD=\sqrt{150^2-120^2}=90\text{ m}" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="AB=BD-AD=90-50=40\text{ m}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Jarak AD = 50 m dan BD = 90 m, sehingga AB = 40 m.
                    Pernyataan A dan B salah, sedangkan C benar.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q19 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                19
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Diketahui <InlineMath math="\triangle ABC" />{" "}
                kongruen dengan <InlineMath math="\triangle PQR" />, panjang PQ
                adalah ….
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q19-segitiga.png"
                alt="Segitiga Kongruen ABC dan PQR"
                className="rounded-lg bg-white p-1 max-w-full"
              />
            </div>
            <MCQ
              qn={19}
              correct={0}
              options={["A. 1,3 cm", "B. 1,5 cm", "C. 2,0 cm", "D. 3,0 cm"]}
            />
            <PembahasanBtn n={19} />
            {expandedPembahasan.has(19) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: A. 1,3 cm
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Sudut A = 180° − 108° − 25° = 47°. Segitiga kongruen dengan
                    pasangan titik A ↔ P, B ↔ Q, dan C ↔ R.
                  </p>
                  <p className="text-white/80 mb-1">
                    Sisi PQ bersesuaian dengan AB, sehingga PQ = AB ={" "}
                    <strong className="text-green-300">1,3 cm</strong>.
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Karena segitiga kongruen, sisi-sisi bersesuaian sama
                    panjang. Jadi,{" "}
                    <strong className="text-green-300">PQ = 1,3 cm</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q20 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                20
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Lukisan (PQRS) ditempel pada sebuah karton
                (ABCD) yang berbentuk persegi panjang. Diketahui lukisan dan
                karton sebangun. Pilih{" "}
                <strong className="text-yellow-400">lebih dari satu</strong>{" "}
                pernyataan yang benar:
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q20-bingkai.png"
                alt="Lukisan dan Karton ABCD"
                className="rounded-lg bg-white p-1 max-w-full"
              />
            </div>
            <ComplexMCQ
              qn={20}
              items={[
                { text: "1. Panjang QR = 54 cm", benar: true },
                { text: "2. Luas karton 4.800 cm²", benar: true },
                { text: "3. Luas lukisan 3.672 cm²", benar: false },
                {
                  text: "4. Luas karton tidak tertutup lukisan 912 cm²",
                  benar: true,
                },
              ]}
            />
            <PembahasanBtn n={20} />
            {expandedPembahasan.has(20) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ BENAR: Pernyataan 1, 2, dan 4
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Dari kesebangunan, QR = 54 cm. Luas karton = 80 × 60 = 4.800
                    cm².
                  </p>
                  <p className="text-white/80 mb-1">
                    Luas lukisan = 72 × 54 = 3.888 cm², bukan 3.672 cm². Jadi
                    pernyataan 3 salah.
                  </p>
                  <p className="text-white/80 mb-1">
                    Bagian karton yang tidak tertutup = 4.800 − 3.888 = 912 cm².
                    Jadi pernyataan 1, 2, dan 4 benar.
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Pernyataan yang benar adalah{" "}
                    <strong className="text-green-300">1, 2, dan 4</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q21 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                21
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Pilih{" "}
                <strong className="text-yellow-400">lebih dari satu</strong>{" "}
                pernyataan yang benar mengenai hasil transformasi titik A
                berikut:
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q21-koordinat.png"
                alt="Titik A pada bidang koordinat Kartesius"
                className="rounded-lg bg-white p-2 max-w-[260px]"
              />
            </div>
            <ComplexMCQ
              qn={21}
              items={[
                {
                  text: "1. Ditranslasikan oleh (-1,4) bayangannya adalah A'(4,6)",
                  benar: false,
                },
                {
                  text: "2. Dirotasikan 90° berlawanan jarum jam pusat O(0,0), bayangannya A'(-2,3)",
                  benar: true,
                },
                {
                  text: "3. Dicerminkan terhadap sumbu-X bayangannya adalah A'(-3,2)",
                  benar: false,
                },
                {
                  text: "4. Didilatasikan pusat O(0,0) faktor skala -4, bayangannya A'(-12,-8)",
                  benar: true,
                },
              ]}
            />
            <PembahasanBtn n={21} />
            {expandedPembahasan.has(21) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ BENAR: Pernyataan 2 dan 4
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian — A(3, 2):
                  </p>
                  <p className="text-white/80 font-bold mt-1">
                    Pernyataan 1 — Translasi oleh (-1, 4):
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="A' = (3+(-1),\; 2+4) = (2, 6) \neq (4,6) \Rightarrow \text{SALAH}" />
                  </div>
                  <p className="text-white/80 font-bold">
                    Pernyataan 2 — Rotasi 90° berlawanan jarum jam:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="(x,y) \to (-y, x): A' = (-2, 3) \checkmark \Rightarrow \text{BENAR}" />
                  </div>
                  <p className="text-white/80 font-bold">
                    Pernyataan 3 — Pencerminan terhadap sumbu-X:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="(x,y) \to (x,-y): A' = (3,-2) \neq (-3,2) \Rightarrow \text{SALAH}" />
                  </div>
                  <p className="text-white/80 font-bold">
                    Pernyataan 4 — Dilatasi faktor -4 pusat O:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="A' = (-4 \cdot 3,\; -4 \cdot 2) = (-12,-8) \checkmark \Rightarrow \text{BENAR}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Ringkasan Rumus Transformasi (x, y):
                  </p>
                  <p className="text-white/70">
                    • <strong>Translasi</strong> (a,b): → (x+a, y+b)
                  </p>
                  <p className="text-white/70">
                    • <strong>Rotasi 90°</strong> CCW: → (−y, x)
                  </p>
                  <p className="text-white/70">
                    • <strong>Cermin sumbu-X</strong>: → (x, −y)
                  </p>
                  <p className="text-white/70">
                    • <strong>Cermin sumbu-Y</strong>: → (−x, y)
                  </p>
                  <p className="text-white/70">
                    • <strong>Dilatasi</strong> faktor k pusat O: → (kx, ky)
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q22 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                22
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Bangun datar tersebut merupakan gabungan
                antara belah ketupat ABFG dan trapesium samakaki BCDF. Diketahui
                AF = 24 cm, FD = 25 cm dan BC = 15 cm, keliling gabungan bangun
                datar tersebut adalah ….
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q22-bangun.png"
                alt="Gabungan belah ketupat ABFG dan trapesium samakaki BCDE"
                className="rounded-lg bg-white p-2 max-w-[280px]"
              />
            </div>
            <MCQ
              qn={22}
              correct={2}
              options={["A. 80 cm", "B. 89 cm", "C. 92 cm", "D. 105 cm"]}
            />
            <PembahasanBtn n={22} />
            {expandedPembahasan.has(22) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: C. 92 cm
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    AF = 24 cm adalah diagonal belah ketupat, sehingga AO = 12
                    cm. Selisih sisi sejajar trapesium adalah 25 − 15 = 10 cm,
                    maka OB = 10 : 2 = 5 cm.
                  </p>
                  <p className="text-white/80 mb-1">
                    Sisi belah ketupat AB = √(12² + 5²) = 13 cm. Karena semua
                    sisinya sama, CD = BF = 13 cm.
                  </p>
                  <p className="text-white/80 mb-1">Keliling luar gabungan:</p>
                  <div className="ml-3 my-1">
                    <BlockMath math="AB+BC+CD+DF+FG+GA=13+15+13+25+13+13=92\text{ cm}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Keliling bagian luar bangun gabungan adalah{" "}
                    <strong className="text-green-300">92 cm</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q23 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                23
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Luas daerah yang diarsir adalah ….(
                <InlineMath math="\pi = 3{,}14" />; jari-jari setiap juring 10
                m)
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q23-arsiran.png"
                alt="Daerah yang diarsir pada segitiga siku-siku dengan lingkaran"
                className="rounded-lg bg-white p-2 max-w-[220px]"
              />
            </div>
            <MCQ
              qn={23}
              correct={3}
              options={["A. 157 m²", "B. 286 m²", "C. 372 m²", "D. 443 m²"]}
            />
            <PembahasanBtn n={23} />
            {expandedPembahasan.has(23) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: D. 443 m²
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Luas segitiga = ½ × 30 × 40 = 600 m².
                  </p>
                  <p className="text-white/80 mb-1">
                    Jumlah sudut ketiga juring adalah 180°, sama dengan setengah
                    lingkaran berjari-jari 10 m:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="L=\frac{1}{2}\times 3{,}14\times 10^2=157\text{ m}^2" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="L_{\text{arsiran}}=600-157=\boxed{443\text{ m}^2}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Luas daerah arsiran adalah{" "}
                    <strong className="text-green-300">443 m²</strong>, yaitu
                    luas segitiga dikurangi luas gabungan ketiga juring.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q24 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                24
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar jaring-jaring bangun ruang sisi datar berikut!
                Tentukan benar atau salah dari setiap pernyataan berikut:
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q24-jaring.png"
                alt="Jaring-jaring bangun ruang: Gambar 1, 2, dan 3"
                className="rounded-lg bg-white p-2 max-w-full"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-body border-collapse">
                <thead>
                  <tr className="bg-white/10">
                    <th className="border border-white/20 px-3 py-2 text-white text-left">
                      Pernyataan
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Benar
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white text-center">
                      Salah
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      {
                        key: "24A",
                        label: "A. Gambar nomor 1 adalah jaring-jaring kubus",
                        correct: "benar",
                      },
                      {
                        key: "24B",
                        label:
                          "B. Gambar nomor 2 adalah jaring-jaring prisma segi enam",
                        correct: "benar",
                      },
                      {
                        key: "24C",
                        label:
                          "C. Gambar nomor 3 adalah jaring-jaring limas segi empat",
                        correct: "salah",
                      },
                    ] as const
                  ).map((row) => {
                    const picked = selectedTrueFalse[row.key];
                    const benarPicked = picked === "benar";
                    const salahPicked = picked === "salah";
                    const benarCorrect = row.correct === "benar";
                    return (
                      <tr key={row.key}>
                        <td className="border border-white/10 px-3 py-2 text-white/80">
                          {row.label}
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "benar")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs
                              ${
                                benarPicked
                                  ? benarCorrect
                                    ? "bg-green-900/50 border border-green-500/50 text-green-300"
                                    : "bg-red-900/50 border border-red-500/50 text-red-300"
                                  : "bg-white/5 border border-white/10 text-white/70 hover:bg-green-900/20 hover:border-green-500/30 hover:text-green-300 cursor-pointer"
                              }`}
                          >
                            {benarPicked
                              ? benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Benar"}
                          </button>
                        </td>
                        <td className="border border-white/10 px-2 py-2 text-center">
                          <button
                            onClick={() => selectTrueFalse(row.key, "salah")}
                            className={`w-full rounded px-2 py-1 font-bold transition-all text-xs
                              ${
                                salahPicked
                                  ? !benarCorrect
                                    ? "bg-green-900/50 border border-green-500/50 text-green-300"
                                    : "bg-red-900/50 border border-red-500/50 text-red-300"
                                  : "bg-white/5 border border-white/10 text-white/70 hover:bg-red-900/20 hover:border-red-500/30 hover:text-red-300 cursor-pointer"
                              }`}
                          >
                            {salahPicked
                              ? !benarCorrect
                                ? "✓ Benar!"
                                : "✗ Salah"
                              : "Salah"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <PembahasanBtn n={24} />
            {expandedPembahasan.has(24) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ A BENAR, B BENAR, C SALAH
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    <strong>Gambar 1</strong> terdiri atas 6 persegi dengan
                    susunan 1-4-1, sehingga merupakan jaring-jaring kubus.{" "}
                    <span className="text-green-300">BENAR</span>.
                  </p>
                  <p className="text-white/80 mb-1">
                    <strong>Gambar 2</strong> merupakan jaring-jaring prisma
                    segi enam. <span className="text-green-300">BENAR</span>.
                  </p>
                  <p className="text-white/80">
                    <strong>Gambar 3</strong> memiliki 1 persegi dan 4 segitiga,
                    tetapi saat dilipat dua segitiga menempati sisi yang sama.
                    Jadi, bukan jaring-jaring limas segi empat.{" "}
                    <span className="text-red-300">SALAH</span>.
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Pernyataan A dan B benar, sedangkan C salah karena dua
                    segitiga pada gambar 3 bertumpuk pada sisi yang sama saat
                    dilipat.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q25 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                25
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar bangun ruang gabungan berikut! Bangun tersebut
                merupakan gabungan balok ABCD.EFGH dan limas T.EFGH. Jika
                diketahui TK = 22 cm maka volume bangun tersebut adalah ….
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q25-balok-limas.png"
                alt="Gabungan balok dan limas segiempat"
                className="rounded-lg bg-white p-2 max-w-[240px]"
              />
            </div>
            <MCQ
              qn={25}
              correct={0}
              options={[
                "A. 9.200 cm³",
                "B. 9.620 cm³",
                "C. 10.020 cm³",
                "D. 10.800 cm³",
              ]}
            />
            <PembahasanBtn n={25} />
            {expandedPembahasan.has(25) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: A. 9.200 cm³
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Volume balok berukuran 30 cm × 20 cm × 12 cm:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="V_{\text{balok}}=30\times20\times12=7.200\text{ cm}^3" />
                  </div>
                  <p className="text-white/80 mb-1">
                    Tinggi limas = 22 − 12 = 10 cm.
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="V_{\text{limas}}=\frac{1}{3}\times30\times20\times10=2.000\text{ cm}^3" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="V_{\text{total}}=7.200+2.000=\boxed{9.200\text{ cm}^3}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Volume gabungan balok dan limas adalah{" "}
                    <strong className="text-green-300">9.200 cm³</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q26 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                26
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Sebuah tempat penampungan minyak berbentuk
                bola dengan diameter 12 meter terisi penuh oleh minyak. Seluruh
                minyak tersebut akan didistribusikan ke tempat-tempat penjualan
                menggunakan truk tangki. Setiap truk memiliki tangki berbentuk
                tabung dengan panjang jari-jari 1 meter dan panjang tangki 4
                meter. Berapakah jumlah truk tangki yang diperlukan untuk
                mengangkut seluruh minyak tersebut hingga habis?
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q26-bola.png"
                alt="Tempat penampungan minyak berbentuk bola"
                className="rounded-lg bg-white p-1 max-w-[280px]"
              />
            </div>
            <MCQ
              qn={26}
              correct={1}
              options={[
                "A. 144 truk tangki",
                "B. 72 truk tangki",
                "C. 48 truk tangki",
                "D. 36 truk tangki",
              ]}
            />
            <PembahasanBtn n={26} />
            {expandedPembahasan.has(26) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: B. 72 truk tangki
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    1. Volume bola (d = 12 m → r = 6 m):
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="V_{\text{bola}} = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi (6)^3 = \frac{4}{3}\pi \times 216 = 288\pi \text{ m}^3" />
                  </div>
                  <p className="text-white/80 mb-1">
                    2. Volume tabung tiap truk (r = 1 m, t = 4 m):
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="V_{\text{tabung}} = \pi r^2 t = \pi \times 1^2 \times 4 = 4\pi \text{ m}^3" />
                  </div>
                  <p className="text-white/80 mb-1">
                    3. Jumlah truk yang dibutuhkan:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="n = \frac{V_{\text{bola}}}{V_{\text{tabung}}} = \frac{288\pi}{4\pi} = \boxed{72 \text{ truk}}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Rumus Volume:
                  </p>
                  <p className="text-white/70">
                    <InlineMath math="V_{\text{bola}} = \frac{4}{3}\pi r^3" />;{" "}
                    <InlineMath math="V_{\text{tabung}} = \pi r^2 t" />
                  </p>
                  <p className="text-white/70 mt-1">
                    💡 <strong>Trik:</strong> Faktor π sering saling
                    menghilangkan ketika membagi dua volume. Sederhanakan
                    terlebih dahulu sebelum menghitung angka desimal.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q27 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                27
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan diagram berikut! Selisih rata-rata hasil penjualan
                selama 5 hari antara beras IR 42 dan IR 64 di warung Maju Makmur
                adalah ….
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q27-grafik.png"
                alt="Diagram batang penjualan beras IR 42 dan IR 64 Warung Maju Makmur"
                className="rounded-lg bg-white p-1 max-w-[320px]"
              />
            </div>
            <MCQ
              qn={27}
              correct={1}
              options={["A. 4 kg", "B. 6 kg", "C. 8 kg", "D. 10 kg"]}
            />
            <PembahasanBtn n={27} />
            {expandedPembahasan.has(27) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: B. 6 kg
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Data IR 42: 30, 40, 60, 20, dan 30 kg. Jumlahnya 180 kg,
                    sehingga rata-ratanya 180 : 5 = 36 kg.
                  </p>
                  <p className="text-white/80 mb-1">
                    Data IR 64: 45, 50, 30, 35, dan 50 kg. Jumlahnya 210 kg,
                    sehingga rata-ratanya 210 : 5 = 42 kg.
                  </p>
                  <p className="text-white/80 mb-1">
                    Selisih rata-rata = 42 − 36 ={" "}
                    <strong className="text-green-300">6 kg</strong>.
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Rata-rata IR 42 adalah 36 kg dan IR 64 adalah 42 kg.
                    Selisihnya <strong className="text-green-300">6 kg</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q28 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                28
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan tabel tinggi badan siswa berikut! Tentukan{" "}
                <strong className="text-yellow-400">lebih dari satu</strong>{" "}
                pernyataan yang benar terkait dari tabel tersebut!
              </p>
            </div>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-xs font-body border-collapse">
                <thead>
                  <tr className="bg-white/10">
                    <th className="border border-white/20 px-2 py-2 text-white">
                      Tinggi siswa (cm)
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      152
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      154
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      155
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      158
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      160
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      161
                    </th>
                    <th className="border border-white/20 px-2 py-2 text-white">
                      162
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      Frekuensi
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      1
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      3
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      6
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      4
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      3
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      2
                    </td>
                    <td className="border border-white/10 px-2 py-1.5 text-white/80 text-center">
                      1
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ComplexMCQ
              qn={28}
              items={[
                { text: "1. Nilai modus adalah 155 cm", benar: true },
                { text: "2. Nilai median adalah 156 cm", benar: false },
                { text: "3. Nilai rata-rata adalah 158 cm", benar: false },
                {
                  text: "4. Banyak siswa memiliki tinggi badan di bawah rata-rata 10 orang",
                  benar: true,
                },
              ]}
            />
            <PembahasanBtn n={28} />
            {expandedPembahasan.has(28) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ BENAR: Pernyataan 1 dan 4
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Total siswa (n) = 1+3+6+4+3+2+1 = <strong>20 orang</strong>
                  </p>
                  <p className="text-white/80 font-bold mb-1">Modus:</p>
                  <p className="text-white/70 ml-3 mb-2">
                    Frekuensi tertinggi = 6 (tinggi 155 cm) → Modus ={" "}
                    <strong className="text-green-300">155 cm</strong> ✓ → (1)
                    BENAR
                  </p>
                  <p className="text-white/80 font-bold mb-1">
                    Median (n=20, ambil data ke-10 dan ke-11):
                  </p>
                  <p className="text-white/70 ml-3 mb-1">
                    Kumulatif: 152→1, 154→4, 155→10, 158→14...
                  </p>
                  <p className="text-white/70 ml-3 mb-2">
                    Data ke-10 = 155, data ke-11 = 158 → Median = (155+158)/2 ={" "}
                    <strong>156,5 cm</strong> ≠ 156 → (2) SALAH
                  </p>
                  <p className="text-white/80 font-bold mb-1">Rata-rata:</p>
                  <div className="ml-3 my-1">
                    <BlockMath math="\bar{x} = \frac{152(1)+154(3)+155(6)+158(4)+160(3)+161(2)+162(1)}{20}" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="= \frac{152+462+930+632+480+322+162}{20} = \frac{3140}{20} = 157 \text{ cm} \neq 158" />
                  </div>
                  <p className="text-white/70 ml-3 mb-2">→ (3) SALAH</p>
                  <p className="text-white/80 font-bold mb-1">
                    Di bawah rata-rata (157 cm): tinggi 152, 154, 155
                  </p>
                  <p className="text-white/70 ml-3">
                    = 1+3+6 ={" "}
                    <strong className="text-green-300">10 orang</strong> ✓ → (4)
                    BENAR
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Ukuran Tendensi Pusat:
                  </p>
                  <p className="text-white/70">
                    • <strong>Modus</strong>: nilai yang paling sering muncul
                    (frekuensi terbesar)
                  </p>
                  <p className="text-white/70">
                    • <strong>Median</strong>: nilai tengah. Jika n genap,
                    median = rata-rata data ke-n/2 dan ke-(n/2+1)
                  </p>
                  <p className="text-white/70">
                    • <strong>Mean</strong>:{" "}
                    <InlineMath math="\bar{x} = \frac{\sum f_i \cdot x_i}{\sum f_i}" />
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q29 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                29
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Perhatikan gambar! Sebuah dadu bersisi enam dilempar undi
                sebanyak satu kali. Peluang muncul mata dadu kurang dari lima
                adalah ….
              </p>
            </div>
            <div className="flex justify-center mb-3">
              <img
                src="/tka1-q29-dadu.png"
                alt="Dadu bersisi enam"
                className="rounded-lg max-w-[120px]"
              />
            </div>
            <MCQ
              qn={29}
              correct={3}
              options={[
                <span>
                  A. <InlineMath math="\dfrac{1}{6}" />
                </span>,
                <span>
                  B. <InlineMath math="\dfrac{1}{3}" />
                </span>,
                <span>
                  C. <InlineMath math="\dfrac{1}{2}" />
                </span>,
                <span>
                  D. <InlineMath math="\dfrac{2}{3}" />
                </span>,
              ]}
            />
            <PembahasanBtn n={29} />
            {expandedPembahasan.has(29) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: D. 2/3
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Ruang sampel (S) dadu 6 sisi = {"{1, 2, 3, 4, 5, 6}"}, n(S)
                    = 6
                  </p>
                  <p className="text-white/80 mb-1">
                    Kejadian mata dadu kurang dari 5 adalah {"{1, 2, 3, 4}"},
                    sehingga n(A) = 4.
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="P(A)=\frac{n(A)}{n(S)}=\frac{4}{6}=\boxed{\frac{2}{3}}" />
                  </div>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Kesimpulan
                  </p>
                  <p className="text-white/70">
                    Peluang memperoleh mata dadu kurang dari 5 adalah{" "}
                    <strong className="text-green-300">2/3</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Q30 */}
          <div className="bg-card/70 backdrop-blur border border-border rounded-xl p-5">
            <div className="flex gap-3 mb-3">
              <span className="bg-accent/20 text-accent font-display font-bold text-sm w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                30
              </span>
              <p className="font-body text-white/90 text-sm leading-relaxed">
                Seorang peternak ayam memiliki 4 buah mesin penetas telor dengan
                kapasitas dan tingkat keberhasilan yang berbeda-beda. Data hasil
                penetasan dari keempat mesin tersebut disajikan dalam tabel
                berikut. Mesin penetas memiliki kualitas paling baik dan efektif
                tinggi adalah ….
              </p>
            </div>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-xs font-body border-collapse">
                <thead>
                  <tr className="bg-white/10">
                    <th className="border border-white/20 px-3 py-2 text-white">
                      Nama Mesin
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white">
                      Jumlah Telor yang Diisi
                    </th>
                    <th className="border border-white/20 px-3 py-2 text-white">
                      Jumlah Telor yang Menetas
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Mesin A", "20 butir", "17 butir"],
                    ["Mesin B", "25 butir", "22 butir"],
                    ["Mesin C", "50 butir", "44 butir"],
                    ["Mesin D", "10 butir", "9 butir"],
                  ].map(([m, d, n]) => (
                    <tr key={m}>
                      <td className="border border-white/10 px-3 py-1.5 text-white/80">
                        {m}
                      </td>
                      <td className="border border-white/10 px-3 py-1.5 text-white/80 text-center">
                        {d}
                      </td>
                      <td className="border border-white/10 px-3 py-1.5 text-white/80 text-center">
                        {n}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <MCQ
              qn={30}
              correct={3}
              options={["A. Mesin A", "B. Mesin B", "C. Mesin C", "D. Mesin D"]}
            />
            <PembahasanBtn n={30} />
            {expandedPembahasan.has(30) && (
              <div className="mt-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 text-xs font-body">
                <div className="bg-green-900/40 border border-green-500/40 rounded-lg px-3 py-2 text-green-300 font-bold">
                  ✓ Jawaban: D. Mesin D
                </div>
                <div>
                  <p className="text-cyan-300 font-bold mb-1">
                    Langkah Penyelesaian:
                  </p>
                  <p className="text-white/80 mb-1">
                    Hitung persentase keberhasilan setiap mesin:
                  </p>
                  <div className="ml-3 my-1">
                    <BlockMath math="\text{Mesin A} = \frac{17}{20} \times 100\% = 85\%" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="\text{Mesin B} = \frac{22}{25} \times 100\% = 88\%" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="\text{Mesin C} = \frac{44}{50} \times 100\% = 88\%" />
                  </div>
                  <div className="ml-3 my-1">
                    <BlockMath math="\text{Mesin D} = \frac{9}{10} \times 100\% = \mathbf{90\%} \leftarrow \text{tertinggi!}" />
                  </div>
                  <p className="text-white/80">
                    Mesin D memiliki tingkat keberhasilan tertinggi ={" "}
                    <strong className="text-green-300">90%</strong>
                  </p>
                </div>
                <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-3">
                  <p className="text-yellow-300 font-bold mb-1">
                    📌 Konsep Persentase Keberhasilan:
                  </p>
                  <p className="text-white/70">
                    <InlineMath math="\% \text{Keberhasilan} = \frac{\text{Jumlah berhasil}}{\text{Jumlah total}} \times 100\%" />
                  </p>
                  <p className="text-white/70 mt-1">
                    💡 <strong>Tips:</strong> Jangan hanya melihat angka absolut
                    (jumlah menetas terbanyak), tetapi lihat <em>rasio</em>{" "}
                    keberhasilan. Mesin C menetaskan 44 telur (banyak), tapi
                    persentasenya hanya 88% — kalah dengan Mesin D yang 90%.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer nav */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              playPopSound();
              navigate("/smp/tka");
            }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            ← Kembali ke TKA
          </button>
        </div>
      </div>
    </div>
  );
};

export default TKAPrediksiMatematika2026Paket5Page;
