import type { ReactNode } from "react";
import "katex/dist/katex.min.css";
import { InlineMath } from "react-katex";
import {
  BalokSlide1VisualTKA,
  KubusSlide1VisualTKA,
  LimasSlide1VisualTKA,
  PrismaSlide1VisualTKA,
} from "@/components/tka/BangunRuangSisiDatarSlide1TKA";

const M = ({ math }: { math: string }) => <InlineMath math={math} />;

const DefBox = ({ children }: { children: ReactNode }) => (
  <div className="bg-indigo-500/10 border border-indigo-400/30 rounded-xl px-4 py-3 mb-4 font-body text-sm text-white/90 leading-relaxed">
    <span className="text-indigo-300 font-bold text-xs uppercase tracking-wider block mb-1">📌 Definisi</span>
    {children}
  </div>
);

const UnsurGrid = ({ items }: { items: { label: string; value: ReactNode; color?: string }[] }) => (
  <div className="mb-4">
    <p className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 font-body">🔹 Unsur-Unsur</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {items.map((item, index) => (
        <div key={index} className={`rounded-lg px-3 py-2 border ${item.color ?? "bg-white/5 border-white/10"}`}>
          <span className="text-xs font-bold text-white/70 font-body">{item.label}: </span>
          <span className="text-xs text-white/80 font-body">{item.value}</span>
        </div>
      ))}
    </div>
  </div>
);

const FormulaCards = ({ items }: { items: { label: string; formula: ReactNode; color: string }[] }) => (
  <div className="mb-4">
    <p className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 font-body">📐 Rumus</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {items.map((item, index) => (
        <div key={index} className={`rounded-xl px-4 py-3 border text-center ${item.color}`}>
          <p className="text-[10px] text-white/60 uppercase tracking-wider mb-1 font-body">{item.label}</p>
          <div className="text-sm font-bold text-white font-body">{item.formula}</div>
        </div>
      ))}
    </div>
  </div>
);

const Rangkuman = ({ children }: { children: ReactNode }) => (
  <div className="bg-gradient-to-r from-yellow-900/30 to-amber-900/20 border border-yellow-500/30 rounded-xl px-4 py-3 font-body text-xs text-yellow-100/80 leading-relaxed">
    <span className="text-yellow-300 font-bold text-xs uppercase tracking-wider block mb-2">⭐ Rangkuman</span>
    {children}
  </div>
);

const BangunRuangSisiDatarRingkasanMateri = () => (
  <>
    <div className="space-y-4">
      <section className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-900/40 to-violet-900/30 p-4">
        <h2 className="mb-3 font-display text-sm font-bold text-indigo-300">A. Kubus</h2>
        <div className="mb-4 w-full">
          <KubusSlide1VisualTKA />
        </div>
        <div className="space-y-3">
          <DefBox>
            <b>Kubus</b> adalah bangun ruang tiga dimensi yang dibentuk oleh <b>6 buah sisi berbentuk persegi yang kongruen</b> dengan semua rusuknya sama panjang. Kubus disebut juga <em>heksahedron beraturan</em>.
          </DefBox>
          <UnsurGrid items={[
            { label: "Sisi / Bidang", value: "6 buah (semua berbentuk persegi)", color: "bg-indigo-500/10 border-indigo-400/20" },
            { label: "Rusuk", value: "12 buah (semua sama panjang = r)", color: "bg-violet-500/10 border-violet-400/20" },
            { label: "Titik Sudut", value: "8 buah", color: "bg-purple-500/10 border-purple-400/20" },
            { label: "Diagonal Bidang", value: <span>12 buah, panjang = <M math="r\sqrt{2}" /></span>, color: "bg-fuchsia-500/10 border-fuchsia-400/20" },
            { label: "Diagonal Ruang", value: <span>4 buah, panjang = <M math="r\sqrt{3}" /></span>, color: "bg-pink-500/10 border-pink-400/20" },
            { label: "Bidang Diagonal", value: <span>6 buah, luas = <M math="r^2\sqrt{2}" /></span>, color: "bg-rose-500/10 border-rose-400/20" },
          ]} />
          <FormulaCards items={[
            { label: "Luas Permukaan", formula: <M math="L = 6r^2" />, color: "bg-indigo-900/40 border-indigo-400/30" },
            { label: "Volume", formula: <M math="V = r^3" />, color: "bg-violet-900/40 border-violet-400/30" },
            { label: "Diagonal Bidang", formula: <M math="d_b = r\sqrt{2}" />, color: "bg-purple-900/40 border-purple-400/30" },
            { label: "Diagonal Ruang", formula: <M math="d_r = r\sqrt{3}" />, color: "bg-fuchsia-900/40 border-fuchsia-400/30" },
          ]} />
          <Rangkuman>
            <ul className="list-none space-y-1">
              <li>✦ Kubus = balok istimewa dengan p = l = t = r (semua rusuk sama)</li>
              <li>✦ Jumlah panjang semua rusuk = 12r</li>
              <li>✦ Jaring-jaring kubus: ada <b>11 jenis</b> jaring-jaring berbeda yang bisa membentuk kubus</li>
              <li>✦ Simetri: kubus memiliki 48 simetri rotasi dan 3 sumbu simetri utama</li>
            </ul>
          </Rangkuman>
        </div>
      </section>

      <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-900/40 to-teal-900/30 p-4">
        <h2 className="mb-3 font-display text-sm font-bold text-emerald-300">B. Balok</h2>
        <div className="mb-4 w-full">
          <BalokSlide1VisualTKA />
        </div>
        <div className="space-y-3">
          <DefBox>
            <b>Balok</b> adalah bangun ruang tiga dimensi yang dibentuk oleh <b>3 pasang persegi panjang yang saling berhadapan dan kongruen</b>, dengan panjang (p), lebar (l), dan tinggi (t).
          </DefBox>
          <UnsurGrid items={[
            { label: "Sisi", value: "6 buah (3 pasang persegi panjang berbeda)", color: "bg-emerald-500/10 border-emerald-400/20" },
            { label: "Rusuk", value: "12 buah (4p + 4l + 4t)", color: "bg-teal-500/10 border-teal-400/20" },
            { label: "Titik Sudut", value: "8 buah", color: "bg-green-500/10 border-green-400/20" },
            { label: "Diagonal Bidang ABCD/EFGH", value: <M math="\sqrt{p^2+l^2}" />, color: "bg-cyan-500/10 border-cyan-400/20" },
            { label: "Diagonal Bidang BCGF/ADHE", value: <M math="\sqrt{l^2+t^2}" />, color: "bg-cyan-500/10 border-cyan-400/20" },
            { label: "Diagonal Bidang ABFE/DCGH", value: <M math="\sqrt{p^2+t^2}" />, color: "bg-cyan-500/10 border-cyan-400/20" },
            { label: "Diagonal Ruang", value: <M math="\sqrt{p^2+l^2+t^2}" />, color: "bg-teal-500/10 border-teal-400/20" },
            { label: "Bidang Diagonal", value: "6 buah berbentuk persegi panjang", color: "bg-emerald-500/10 border-emerald-400/20" },
          ]} />
          <FormulaCards items={[
            { label: "Luas Permukaan", formula: <span>L = 2(<M math="pl + lt + pt" />)</span>, color: "bg-emerald-900/40 border-emerald-400/30" },
            { label: "Volume", formula: <M math="V = p \times l \times t" />, color: "bg-teal-900/40 border-teal-400/30" },
            { label: "Diagonal Ruang", formula: <M math="d = \sqrt{p^2+l^2+t^2}" />, color: "bg-green-900/40 border-green-400/30" },
            { label: "Jml Panjang Rusuk", formula: <M math="4(p+l+t)" />, color: "bg-cyan-900/40 border-cyan-400/30" },
          ]} />
          <div className="mb-3">
            <p className="mb-2 font-body text-xs font-bold uppercase tracking-wider text-white/50">🧊 Kubus-Kubus Satuan (Balok p×l×t)</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                { label: "Cat 3 sisi (sudut)", formula: "8 buah" },
                { label: "Cat 2 sisi (rusuk)", formula: "4[(p–2)+(l–2)+(t–2)]" },
                { label: "Cat 1 sisi (bidang)", formula: "2[(p–2)(l–2)+(p–2)(t–2)+(l–2)(t–2)]" },
                { label: "Tidak terkena cat", formula: "(p–2)(l–2)(t–2)" },
              ].map((item, index) => (
                <div key={index} className="rounded-lg border border-teal-400/20 bg-teal-500/10 px-3 py-2">
                  <p className="font-body text-[10px] font-bold text-teal-300">{item.label}</p>
                  <p className="font-body font-mono text-xs text-white/80">{item.formula}</p>
                </div>
              ))}
            </div>
          </div>
          <Rangkuman>
            <ul className="space-y-1">
              <li>✦ Balok adalah generalisasi kubus: jika p = l = t maka menjadi kubus</li>
              <li>✦ Jumlah panjang semua rusuk = 4(p + l + t)</li>
              <li>✦ Balok memiliki 4 diagonal ruang dengan panjang sama</li>
              <li>✦ Setiap bidang diagonal balok berbentuk persegi panjang</li>
            </ul>
          </Rangkuman>
        </div>
      </section>

      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-900/40 to-orange-900/30 p-4">
        <h2 className="mb-3 font-display text-sm font-bold text-amber-300">C. Prisma</h2>
        <div className="mb-4 w-full">
          <PrismaSlide1VisualTKA />
        </div>
        <div className="space-y-3">
          <DefBox>
            <b>Prisma</b> adalah bangun ruang yang memiliki <b>dua bidang alas yang sejajar, kongruen, dan berbentuk segi-n</b>. Sisi-sisi tegaknya berbentuk persegi panjang dan tegak lurus terhadap alas. Prisma dinamai berdasarkan bentuk alasnya.
          </DefBox>
          <UnsurGrid items={[
            { label: "Sisi / Bidang", value: "n + 2 buah", color: "bg-amber-500/10 border-amber-400/20" },
            { label: "Rusuk", value: "3n buah", color: "bg-orange-500/10 border-orange-400/20" },
            { label: "Titik Sudut", value: "2n buah", color: "bg-yellow-500/10 border-yellow-400/20" },
            { label: "Diagonal Bidang", value: "n(n–1) buah", color: "bg-amber-500/10 border-amber-400/20" },
            { label: "Diagonal Ruang", value: "n(n–3) buah", color: "bg-orange-500/10 border-orange-400/20" },
            { label: "Bidang Diagonal", value: <M math="\frac{n}{2}(n-1)" />, color: "bg-yellow-500/10 border-yellow-400/20" },
          ]} />
          <FormulaCards items={[
            { label: "Luas Permukaan", formula: <M math="L = 2L_a + K_a \times t" />, color: "bg-amber-900/40 border-amber-400/30" },
            { label: "Volume", formula: <M math="V = L_a \times t" />, color: "bg-orange-900/40 border-orange-400/30" },
          ]} />
          <div className="mb-3 rounded-xl border border-orange-400/20 bg-orange-500/10 px-4 py-3 font-body text-xs text-white/80">
            <p className="mb-2 font-bold text-orange-300">Keterangan:</p>
            <ul className="space-y-1">
              <li><M math="L_a" /> = luas alas prisma (bergantung bentuk segi-n)</li>
              <li><M math="K_a" /> = keliling alas prisma</li>
              <li>t = tinggi prisma (jarak antar bidang alas)</li>
            </ul>
          </div>
          <div className="mb-3">
            <p className="mb-2 font-body text-xs font-bold uppercase tracking-wider text-white/50">📊 Tabel Unsur Prisma Segi-n</p>
            <div className="overflow-x-auto rounded-xl border border-amber-400/20">
              <table className="w-full text-center font-body text-xs text-white/80">
                <thead className="bg-amber-900/40 text-amber-300">
                  <tr>
                    <th className="px-3 py-2 text-left">Prisma</th>
                    <th className="px-3 py-2">Sisi</th>
                    <th className="px-3 py-2">Rusuk</th>
                    <th className="px-3 py-2">Titik Sudut</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Segitiga (n=3)", 5, 9, 6],
                    ["Segiempat (n=4)", 6, 12, 8],
                    ["Segilima (n=5)", 7, 15, 10],
                    ["Segienam (n=6)", 8, 18, 12],
                  ].map(([name, sides, edges, vertices], index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-amber-900/10" : "bg-amber-900/20"}>
                      <td className="px-3 py-2 text-left text-amber-200">{name}</td>
                      <td className="px-3 py-2">{sides}</td>
                      <td className="px-3 py-2">{edges}</td>
                      <td className="px-3 py-2">{vertices}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Rangkuman>
            <ul className="space-y-1">
              <li>✦ Prisma segi-n memiliki n sisi tegak berbentuk persegi panjang</li>
              <li>✦ Volume prisma = volume alas × tinggi (sama untuk semua bentuk alas)</li>
              <li>✦ Balok adalah prisma segiempat khusus</li>
              <li>✦ Luas permukaan = 2 × luas alas + keliling alas × tinggi</li>
            </ul>
          </Rangkuman>
        </div>
      </section>

      <section className="rounded-2xl border border-pink-500/30 bg-gradient-to-br from-pink-900/40 to-rose-900/30 p-4">
        <h2 className="mb-3 font-display text-sm font-bold text-pink-300">D. Limas</h2>
        <div className="mb-4 w-full">
          <LimasSlide1VisualTKA />
        </div>
        <div className="space-y-3">
          <DefBox>
            <b>Limas</b> adalah bangun ruang yang memiliki <b>satu bidang alas berbentuk segi-n</b> dan <b>sisi-sisi tegak berbentuk segitiga</b> yang bertemu di satu titik puncak (apex). Limas dinamai berdasarkan bentuk alasnya.
          </DefBox>
          <UnsurGrid items={[
            { label: "Sisi / Bidang", value: "n + 1 buah", color: "bg-pink-500/10 border-pink-400/20" },
            { label: "Rusuk", value: "2n buah", color: "bg-rose-500/10 border-rose-400/20" },
            { label: "Titik Sudut", value: "n + 1 buah", color: "bg-fuchsia-500/10 border-fuchsia-400/20" },
            { label: "Tinggi Limas (t)", value: "Jarak tegak dari puncak ke bidang alas", color: "bg-pink-500/10 border-pink-400/20" },
            { label: "Tinggi Sisi Tegak (ts)", value: "Tinggi segitiga pada sisi tegak (apotema)", color: "bg-rose-500/10 border-rose-400/20" },
            { label: "Apotema Alas (a)", value: "Jarak pusat alas ke tengah sisi alas", color: "bg-fuchsia-500/10 border-fuchsia-400/20" },
          ]} />
          <FormulaCards items={[
            { label: "Luas Permukaan", formula: <span>L = <M math="L_a" /> + ΣLuas sisi tegak</span>, color: "bg-pink-900/40 border-pink-400/30" },
            { label: "Volume", formula: <M math="V = \frac{1}{3} \times L_a \times t" />, color: "bg-rose-900/40 border-rose-400/30" },
          ]} />
          <div className="mb-3">
            <p className="mb-2 font-body text-xs font-bold uppercase tracking-wider text-white/50">📊 Tabel Unsur Limas Segi-n</p>
            <div className="overflow-x-auto rounded-xl border border-pink-400/20">
              <table className="w-full text-center font-body text-xs text-white/80">
                <thead className="bg-pink-900/40 text-pink-300">
                  <tr>
                    <th className="px-3 py-2 text-left">Limas</th>
                    <th className="px-3 py-2">Sisi</th>
                    <th className="px-3 py-2">Rusuk</th>
                    <th className="px-3 py-2">Titik Sudut</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Segitiga (n=3)", 4, 6, 4],
                    ["Segiempat (n=4)", 5, 8, 5],
                    ["Segilima (n=5)", 6, 10, 6],
                    ["Segienam (n=6)", 7, 12, 7],
                  ].map(([name, sides, edges, vertices], index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-pink-900/10" : "bg-pink-900/20"}>
                      <td className="px-3 py-2 text-left text-pink-200">{name}</td>
                      <td className="px-3 py-2">{sides}</td>
                      <td className="px-3 py-2">{edges}</td>
                      <td className="px-3 py-2">{vertices}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mb-3 rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 font-body text-xs text-white/80">
            <p className="mb-2 font-bold text-rose-300">🔑 Rumus Limas Segiempat Beraturan (sisi alas = a, tinggi = t)</p>
            <ul className="space-y-1">
              <li>• Tinggi sisi tegak: <M math="t_s = \sqrt{t^2 + \left(\frac{a}{2}\right)^2}" /></li>
              <li>• Luas sisi tegak: <M math="\frac{1}{2} \times a \times t_s" /> (tiap segitiga)</li>
              <li>• Luas permukaan: <M math="a^2 + 4 \times \frac{1}{2} \times a \times t_s" /></li>
              <li>• Volume: <M math="\frac{1}{3} \times a^2 \times t" /></li>
            </ul>
          </div>
          <Rangkuman>
            <ul className="space-y-1">
              <li>✦ Limas = bangun yang menyempit dari alas ke satu titik puncak</li>
              <li>✦ Volume limas = ⅓ × volume prisma dengan alas dan tinggi sama</li>
              <li>✦ Limas segiempat beraturan: semua rusuk tegak sama panjang</li>
              <li>✦ Piramida Mesir adalah contoh limas segiempat di dunia nyata</li>
              <li>✦ Hubungan: V_limas = ⅓ × V_prisma (alas & tinggi sama)</li>
            </ul>
          </Rangkuman>
        </div>
      </section>

    </div>
  </>
);

export default BangunRuangSisiDatarRingkasanMateri;
