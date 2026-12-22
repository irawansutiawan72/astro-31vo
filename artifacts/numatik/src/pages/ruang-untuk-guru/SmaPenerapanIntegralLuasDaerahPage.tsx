import { useState } from "react";
import type { ReactNode } from "react";
import { AreaChart, BookOpen, Calculator, CheckCircle2, Lightbulb, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

const id = {
  badge:"Ruang untuk Guru · SMA", title:"Penerapan Integral: Luas Daerah",
  subtitle:"Yuk, gunakan integral untuk menghitung luas di bawah kurva, terhadap sumbu-Y, dan antara dua kurva!",
  greeting:"Hai, Sobat Numatik! Dengan integral, kita dapat mengubah bentuk daerah yang melengkung menjadi jumlah luas yang dapat dihitung dengan pasti.",
  introTitle:"10.4 Penerapan luas daerah yang dibatasi oleh dua kurva atau bidang datar",
  intro:"Topik ini menghubungkan geometri dan integral tertentu. Kita menentukan batas daerah, melihat kurva mana yang berada di atas atau di kanan, lalu menyusun integral yang tepat.",
  xTitle:"10.4.1 Luas Daerah antara Kurva dan Sumbu X",
  xEyebrow:"Potongan persegi panjang vertikal",
  xIntro:"Gambar 10.6 memperlihatkan kurva y=f(x), garis BC dan DH, serta garis-garis PQ dan MN yang membentuk persegi panjang tipis. Jika lebar persegi panjang δx kecil dan tingginya mendekati y=f(x), luasnya mendekati yδx.",
  xStrip:"Untuk sebuah potongan dengan lebar δx dan tinggi y:",
  xDerive:"Jika dua garis berbeda digeser mendekati garis x=a dan x=b, jumlah potongan semakin banyak. Luas daerah dapat dinyatakan sebagai integral:",
  xPositive:"Apabila kurva berada di atas sumbu-X pada [a,b], ambil f(x)≥0.",
  xNegative:"Apabila kurva seluruhnya berada di bawah sumbu-X, integral bernilai negatif. Luas dipandang sebagai nilai positif:",
  xCross:"Apabila kurva memotong sumbu-X, pecah daerah pada titik potongnya. Luas adalah jumlah bagian positif dan negatifnya.",
  xFormulaTitle:"Rumus luas terhadap sumbu-X",
  yTitle:"10.4.2 Luas Daerah antara Kurva dan Sumbu Y",
  yEyebrow:"Potongan persegi panjang horizontal",
  yIntro:"Dengan membalik peran variabel, daerah dapat dipotong mendatar. Jika kurva dinyatakan x=f(y), persegi panjang tipis memiliki lebar δy dan panjang x.",
  yFormulaTitle:"Rumus luas terhadap sumbu-Y",
  yNote:"Jika daerah terletak di kiri sumbu-Y atau kedua sisi berbeda, gunakan luas positif serta pecah interval pada titik yang diperlukan.",
  twoTitle:"10.4.3 Luas Daerah antara Dua Kurva",
  twoEyebrow:"Kurva atas dikurangi kurva bawah",
  twoIntro:"Untuk daerah yang dibatasi y=f(x) dan y=g(x), temukan dahulu titik potongnya. Pada interval yang sama, tinggi daerah adalah selisih ordinat kurva atas dan kurva bawah.",
  twoFormulaTitle:"Rumus luas antara dua kurva",
  ex24Title:"Contoh 24 · Luas terhadap sumbu-X",
  ex24Question:"Hitung luas daerah yang dibatasi kurva y=x², sumbu-X, dan garis-garis x=1 serta x=3.",
  ex24Step:"Karena kurva berada di atas sumbu-X pada interval 1≤x≤3:",
  ex24Answer:"Jadi, luas daerah tersebut adalah 26/3 satuan luas.",
  ex25Title:"Contoh 25 · Kurva yang memotong sumbu-X",
  ex25Question:"Hitung luas daerah yang dibatasi kurva y=x², sumbu-X, dan garis-garis x=−1 serta x=1.",
  ex25TableHead:"Titik",
  ex25Step1:"Pada interval −1≤x≤1, kurva y=x² tidak berada di bawah sumbu-X dan bernilai nol hanya pada x=0.",
  ex25Step2:"Cara pertama menghitung satu integral penuh. Cara kedua menghitung kedua sisi secara terpisah menghasilkan hasil yang sama.",
  ex25Answer:"Jadi, luas daerah adalah 2/3 satuan luas.",
  ex26Title:"Contoh 26 · Luas terhadap sumbu-Y",
  ex26Question:"Hitung luas daerah yang dibatasi kurva y=x²+1, sumbu-Y, dan garis-garis y=1 serta y=3.",
  ex26Step:"Nyatakan x sebagai fungsi y:",
  ex26Answer:"Jadi, luas daerah adalah 4√2/3 satuan luas.",
  ex27Title:"Contoh 27 · Luas daerah yang dibatasi kurva",
  ex27Question:"Tentukan luas daerah yang dibatasi kurva y=8−x², sumbu-X, serta garis-garis x=0 dan x=2.",
  ex27Step:"Pada interval 0≤x≤2, kurva berada di atas sumbu-X:",
  ex27Answer:"Jadi, luas daerah adalah 40/3 satuan luas.",
  ex28Title:"Contoh 28 · Menentukan luas kurva dan sumbu-X",
  ex28Question:"Hitung luas daerah yang dibatasi y=3x−x² dan sumbu-X pada x=0 sampai x=3.",
  ex28Step:"Kurva berada di atas sumbu-X pada 0≤x≤3:",
  ex28Answer:"Jadi, luas daerah adalah 9/2 satuan luas.",
  ex29Title:"Contoh 29 · Luas antara kurva dan garis",
  ex29Question:"Hitung luas daerah yang dibatasi y=3x−x² dan y=x.",
  ex29Step:"Titik potong diperoleh dari 3x−x²=x:",
  ex29Answer:"Jadi, luas daerah adalah 4/3 satuan luas.",
  ex30Title:"Contoh 30 · Dua kurva",
  ex30Question:"Hitung luas daerah yang dibatasi y=x² dan y=2x.",
  ex30Step:"Samakan kedua persamaan untuk menemukan batas integral:",
  ex30Answer:"Jadi, luas daerah adalah 4/3 satuan luas.",
  ex31Title:"Contoh 31 · Dua kurva berpotongan",
  ex31Question:"Hitung luas daerah yang dibatasi y=x²+2x dan y=x+2.",
  ex31Step:"Titik potong dan selisih ordinatnya adalah:",
  ex31Answer:"Jadi, luas daerah adalah 9/2 satuan luas.",
  ex32Title:"Contoh 32 · Dua kurva dan satu titik potong",
  ex32Question:"Hitung luas daerah yang dibatasi y=x² dan y=6−x.",
  ex32Step:"Titik potong memenuhi x²=6−x:",
  ex32Answer:"Jadi, luas daerah adalah 125/6 satuan luas.",
  ex33Title:"Contoh 33 · Luas di antara garis dan parabola",
  ex33Question:"Hitung luas daerah yang dibatasi y=x²−2x dan y=6−x.",
  ex33Step:"Samakan kedua kurva untuk memperoleh batas −3 dan 2:",
  ex33Answer:"Jadi, luas daerah adalah 125/6 satuan luas.",
  ex34Title:"Contoh 34 · Menentukan perbandingan luas dua daerah",
  ex34Question:"Diketahui D₁ dibatasi y=1/x², y=x, dan x=1/2. D₂ dibatasi y=x dan x=2. Tentukan rasio luas D₁ terhadap D₂.",
  ex34Step:"Gunakan tabel titik potong dan susun luasnya sebagai selisih kurva atas dan bawah:",
  ex34Answer:"Luas D₁:Luas D₂=5:8.",
  interactiveTitle:"Animasi interaktif · pilih orientasi potongan",
  interactiveIntro:"Pilih potongan vertikal atau horizontal, kemudian geser posisi garis batas untuk melihat tinggi atau lebar daerah.",
  vertical:"Potongan vertikal",
  horizontal:"Potongan horizontal",
  boundary:"Geser batas kanan",
  currentArea:"Luas model saat ini",
  diagramXAxis:"Ilustrasi luas terhadap sumbu-X",
  diagramYAxis:"Ilustrasi luas terhadap sumbu-Y",
  diagramBetween:"Ilustrasi luas antara dua kurva",
  challengeTitle:"Tantangan untuk Sobat Numatik",
  challengeIntro:"Coba kerjakan tiga tingkat ini, lalu buka pembahasan untuk memeriksa strategi dan jawabanmu.",
  easy:"Mudah", medium:"Sedang", hard:"Sulit",
  easyQuestion:"Hitung luas di bawah y=x dari x=0 sampai x=4.",
  easyHint:"Karena kurva di atas sumbu-X, gunakan integral fungsi linier.",
  easySolution:"\\int_0^4x\\,dx=\\left[\\frac{x^2}{2}\\right]_0^4=8",
  mediumQuestion:"Hitung luas antara y=x² dan y=x pada 0≤x≤1.",
  mediumHint:"Kurva atas adalah y=x. Hitung selisih ordinat x−x².",
  mediumSolution:"\\int_0^1(x-x^2)\\,dx=\\left[\\frac{x^2}{2}-\\frac{x^3}{3}\\right]_0^1=\\frac16",
  hardQuestion:"Hitung luas antara y=x² dan y=6−x.",
  hardHint:"Temukan titik potong, tentukan kurva atas, lalu integralkan selisihnya.",
  hardSolution:"\\int_{-3}^{2}(6-x-x^2)\\,dx=\\frac{125}{6}",
  show:"Lihat pembahasan", hide:"Tutup pembahasan",
  tipsTitle:"Tips dan trik luas daerah",
  tip1Title:"Gambar atau sketsa",
  tip1:"Tentukan kurva atas/bawah atau kanan/kiri sebelum menyusun integral.",
  tip2Title:"Temukan titik potong",
  tip2:"Samakan persamaan kurva untuk memperoleh batas integral dan titik pemisah.",
  tip3Title:"Pecah jika perlu",
  tip3:"Kurva yang berubah posisi atau memotong sumbu perlu dipecah menjadi beberapa interval.",
  tip4Title:"Gunakan orientasi yang lebih mudah",
  tip4:"Jika potongan horizontal lebih sederhana, ubah persamaan menjadi x=f(y) dan integralkan terhadap y.",
  summaryTitle:"Rangkuman luas daerah",
  summary1:"Terhadap sumbu-X: L=∫ₐᵇ y dx untuk daerah di atas sumbu-X.",
  summary2:"Terhadap sumbu-Y: L=∫cᵈ x dy untuk potongan horizontal.",
  summary3:"Antara dua kurva: tinggi = kurva atas − kurva bawah.",
  summary4:"Pecah interval pada titik potong atau titik saat kurva memotong sumbu.",
  closing:"Hebat, Sobat Numatik! Kamu telah berlatih mengubah potongan kecil, batas integral, dan selisih kurva menjadi luas daerah. Terus semangat—sketsa selalu membantu!",
  back:"Kembali ke daftar Integral Fungsi",
};

type T = typeof id;

const en: T = { ...id,
  badge:"Teacher Resources · High School", title:"Applications of Integrals: Area",
  subtitle:"Let's use integrals to find area below curves, relative to the y-axis, and between two curves!",
  greeting:"Hi, Numatik friends! With integrals, we can turn a curved region into an area that can be calculated precisely.",
  introTitle:"10.4 Applying integrals to areas bounded by two curves or plane regions",
  intro:"This topic connects geometry and definite integrals. We identify the boundaries, determine which curve is above or to the right, and build the appropriate integral.",
  xTitle:"10.4.1 Area between a curve and the x-axis",
  xEyebrow:"Vertical rectangular strips",
  xIntro:"The diagram shows y=f(x), boundary lines, and narrow vertical strips. If the strip width δx is small and its height is approximately y=f(x), its area is approximately yδx.",
  xStrip:"For a strip of width δx and height y:",
  xDerive:"As the strips become increasingly numerous, the area is expressed by the integral:",
  xPositive:"When the curve lies above the x-axis on [a,b], take f(x)≥0.",
  xNegative:"When the curve lies below the x-axis, the integral is negative. Area is taken as the positive value:",
  xCross:"If the curve crosses the x-axis, split the region at each crossing and add the positive areas.",
  xFormulaTitle:"Area formula relative to the x-axis",
  yTitle:"10.4.2 Area between a curve and the y-axis",
  yEyebrow:"Horizontal rectangular strips",
  yIntro:"By reversing the variables, a region can be divided into horizontal strips. If x=f(y), a thin strip has width δy and length x.",
  yFormulaTitle:"Area formula relative to the y-axis",
  yNote:"If the region lies left of the y-axis or on both sides, use positive area and split the interval where needed.",
  twoTitle:"10.4.3 Area between two curves",
  twoEyebrow:"Upper curve minus lower curve",
  twoIntro:"For a region bounded by y=f(x) and y=g(x), first find intersection points. On a common interval, the height is the upper curve minus the lower curve.",
  twoFormulaTitle:"Area formula between two curves",
  ex24Title:"Example 24 · Area relative to the x-axis",
  ex24Question:"Find the area bounded by y=x², the x-axis, and x=1 and x=3.",
  ex24Step:"The curve is above the x-axis on 1≤x≤3:",
  ex24Answer:"The area is 26/3 square units.",
  ex25Title:"Example 25 · A curve crossing the x-axis",
  ex25Question:"Find the area bounded by y=x², the x-axis, and x=−1 and x=1.",
  ex25TableHead:"Point",
  ex25Step1:"On −1≤x≤1, y=x² is never below the x-axis and equals zero at x=0.",
  ex25Step2:"One integral gives the result, while splitting both sides gives the same area.",
  ex25Answer:"The area is 2/3 square units.",
  ex26Title:"Example 26 · Area relative to the y-axis",
  ex26Question:"Find the area bounded by y=x²+1, the y-axis, and y=1 and y=3.",
  ex26Step:"Write x as a function of y:",
  ex26Answer:"The area is 2/3(2√2−1) square units.",
  ex27Title:"Example 27 · Area bounded by a curve",
  ex27Question:"Find the area bounded by y=8−x², the x-axis, and x=0 and x=2.",
  ex27Step:"On 0≤x≤2, the curve is above the x-axis:",
  ex27Answer:"The area is 40/3 square units.",
  ex28Title:"Example 28 · Area of a curve and the x-axis",
  ex28Question:"Find the area bounded by y=3x−x² and the x-axis from x=0 to x=3.",
  ex28Step:"The curve is above the x-axis on 0≤x≤3:",
  ex28Answer:"The area is 9/2 square units.",
  ex29Title:"Example 29 · Area between a curve and a line",
  ex29Question:"Find the area bounded by y=3x−x² and y=x.",
  ex29Step:"The intersection satisfies 3x−x²=x:",
  ex29Answer:"The area is 4/3 square units.",
  ex30Title:"Example 30 · Two curves",
  ex30Question:"Find the area bounded by y=x² and y=2x.",
  ex30Step:"Equate both equations to find the bounds:",
  ex30Answer:"The area is 4/3 square units.",
  ex31Title:"Example 31 · Two intersecting curves",
  ex31Question:"Find the area bounded by y=x²+2x and y=x+2.",
  ex31Step:"The intersections and difference of ordinates are:",
  ex31Answer:"The area is 9/2 square units.",
  ex32Title:"Example 32 · A parabola and a line",
  ex32Question:"Find the area bounded by y=x² and y=6−x.",
  ex32Step:"The intersection satisfies x²=6−x:",
  ex32Answer:"The area is 125/6 square units.",
  ex33Title:"Example 33 · Area between a line and a parabola",
  ex33Question:"Find the area bounded by y=x²−2x and y=6−x.",
  ex33Step:"Equate the curves to obtain bounds −3 and 2:",
  ex33Answer:"The area is 125/6 square units.",
  ex34Title:"Example 34 · Ratio of two areas",
  ex34Question:"D₁ is bounded by y=1/x², y=x, and x=1/2. D₂ is bounded by y=x and x=2. Find area D₁ : area D₂.",
  ex34Step:"Use the point table and write each area as upper minus lower:",
  ex34Answer:"Area D₁ : area D₂ = 5:8.",
  interactiveTitle:"Interactive animation · choose strip orientation",
  interactiveIntro:"Choose vertical or horizontal strips, then move the right boundary to see the height or width change.",
  vertical:"Vertical strip", horizontal:"Horizontal strip", boundary:"Move right boundary", currentArea:"Current model area",
  diagramXAxis:"Area relative to the x-axis", diagramYAxis:"Area relative to the y-axis", diagramBetween:"Area between two curves",
  challengeTitle:"Challenges for Numatik friends", challengeIntro:"Try all three levels, then reveal the solutions to check your work.",
  easy:"Easy", medium:"Medium", hard:"Hard",
  easyQuestion:"Find the area below y=x from x=0 to x=4.",
  easyHint:"The curve is above the x-axis, so integrate the linear function.",
  easySolution:"\\int_0^4x\\,dx=\\left[\\frac{x^2}{2}\\right]_0^4=8",
  mediumQuestion:"Find the area between y=x² and y=x on 0≤x≤1.",
  mediumHint:"The upper curve is y=x. Integrate x−x².",
  mediumSolution:"\\int_0^1(x-x^2)\\,dx=\\left[\\frac{x^2}{2}-\\frac{x^3}{3}\\right]_0^1=\\frac16",
  hardQuestion:"Find the area between y=x² and y=6−x.",
  hardHint:"Find the intersections, identify the upper curve, then integrate the difference.",
  hardSolution:"\\int_{-3}^{2}(6-x-x^2)\\,dx=\\frac{125}{6}",
  show:"Show solution", hide:"Hide solution",
  tipsTitle:"Area tips and tricks",
  tip1Title:"Sketch first",
  tip1:"Determine upper/lower or right/left curves before writing the integral.",
  tip2Title:"Find intersections",
  tip2:"Set curve equations equal to obtain bounds and splitting points.",
  tip3Title:"Split when needed",
  tip3:"If curves change position or cross an axis, split into several intervals.",
  tip4Title:"Choose the easier orientation",
  tip4:"If horizontal strips are simpler, write x=f(y) and integrate with respect to y.",
  summaryTitle:"Area summary",
  summary1:"Relative to the x-axis: L=∫ₐᵇ y dx when above the axis.",
  summary2:"Relative to the y-axis: L=∫cᵈ x dy for horizontal strips.",
  summary3:"Between curves: height = upper curve − lower curve.",
  summary4:"Split at intersections or at points where a curve crosses an axis.",
  closing:"Great work, Numatik friends! You practised converting small strips and curve differences into area. Keep sketching—it helps!",
  back:"Back to Integral Functions",
};

const msMY: T = { ...en,
  badge:"Sumber Guru · Sekolah Menengah Atas", title:"Aplikasi Kamiran: Luas Daerah",
  subtitle:"Jom gunakan kamiran untuk mencari luas di bawah lengkung, terhadap paksi-y dan antara dua lengkung!",
  greeting:"Hai, Sahabat Numatik! Dengan kamiran, kawasan melengkung dapat diubah menjadi luas yang boleh dihitung dengan tepat.",
  introTitle:"10.4 Penerapan kamiran untuk luas kawasan yang dibatasi dua lengkung",
  xTitle:"10.4.1 Luas Daerah antara Lengkung dan Paksi-X",
  yTitle:"10.4.2 Luas Daerah antara Lengkung dan Paksi-Y",
  twoTitle:"10.4.3 Luas Daerah antara Dua Lengkung",
  ex34Answer:"Luas D₁ : luas D₂ = 5:8.",
  ex34Title:"Contoh 34 · Nisbah dua luas",
  challengeTitle:"Cabaran untuk Sahabat Numatik", challengeIntro:"Cuba semua tiga tahap, kemudian buka jalan kerja untuk menyemak jawapan.",
  easy:"Mudah", medium:"Sederhana", hard:"Sukar",
  show:"Lihat jalan kerja", hide:"Tutup jalan kerja",
  tipsTitle:"Petua dan trik luas daerah",
  summaryTitle:"Rumusan luas daerah",
  closing:"Hebat, Sahabat Numatik! Kamu telah berlatih menukar jalur kecil dan beza lengkung kepada luas daerah.",
  back:"Kembali ke senarai Fungsi Kamiran",
};

const ja: T = { ...en,
  badge:"教師向け · 高校", title:"積分の応用：面積",
  subtitle:"積分を使って曲線の下の面積、y軸に関する面積、2曲線の間の面積を求めましょう！",
  greeting:"こんにちは、Numatikの仲間たち！積分を使えば、曲線で囲まれた図形の面積を正確に求められます。",
  introTitle:"10.4 2つの曲線または平面図形で囲まれた面積への応用",
  xTitle:"10.4.1 曲線とx軸に挟まれる面積",
  yTitle:"10.4.2 曲線とy軸に挟まれる面積",
  twoTitle:"10.4.3 2つの曲線に挟まれる面積",
  ex34Answer:"D₁の面積:D₂の面積 = 5:8。",
  ex34Title:"例34 · 2つの面積の比",
  challengeTitle:"Numatikの仲間へのチャレンジ", challengeIntro:"まず3つのレベルに挑戦し、解答を開いて確認しましょう。",
  easy:"基本", medium:"標準", hard:"発展",
  show:"解答を見る", hide:"解答を閉じる",
  tipsTitle:"面積のヒント",
  summaryTitle:"面積のまとめ",
  closing:"よくできました、Numatikの仲間たち！細い帯と曲線の差から面積を求める練習ができました。",
  back:"積分関数の一覧に戻る",
};

const zhCN: T = { ...en,
  badge:"教师资源 · 高中", title:"积分的应用：面积",
  subtitle:"用积分求曲线下方的面积、关于y轴的面积以及两条曲线之间的面积！",
  greeting:"嗨，Numatik伙伴们！使用积分可以把弯曲区域准确地转换为可计算的面积。",
  introTitle:"10.4 两条曲线或平面图形所围区域面积的应用",
  xTitle:"10.4.1 曲线与x轴之间的面积",
  yTitle:"10.4.2 曲线与y轴之间的面积",
  twoTitle:"10.4.3 两条曲线之间的面积",
  ex34Answer:"D₁面积:D₂面积 = 5:8。",
  ex34Title:"例34 · 两个面积的比",
  challengeTitle:"给Numatik伙伴们的挑战", challengeIntro:"先尝试三种难度，再展开解答检查步骤和答案。",
  easy:"简单", medium:"中等", hard:"困难",
  show:"查看解答", hide:"收起解答",
  tipsTitle:"面积小技巧",
  summaryTitle:"面积小结",
  closing:"做得好，Numatik伙伴们！你已经练习了用小窄条和曲线差求面积。",
  back:"返回积分函数列表",
};

const ru: T = { ...en,
  badge:"Материалы для учителя · старшая школа", title:"Применение интеграла: площадь",
  subtitle:"Найдём площади под кривой, относительно оси y и между двумя кривыми с помощью интеграла!",
  greeting:"Привет, друзья Numatik! Интеграл помогает точно вычислить площадь криволинейной области.",
  introTitle:"10.4 Применение интеграла к площади областей, ограниченных двумя кривыми",
  xTitle:"10.4.1 Площадь между кривой и осью X",
  yTitle:"10.4.2 Площадь между кривой и осью Y",
  twoTitle:"10.4.3 Площадь между двумя кривыми",
  ex34Answer:"Площадь D₁ : площадь D₂ = 5:8.",
  ex34Title:"Пример 34 · Отношение двух площадей",
  challengeTitle:"Задания для друзей Numatik", challengeIntro:"Сначала решите три уровня, затем откройте решения и проверьте ответы.",
  easy:"Лёгкий", medium:"Средний", hard:"Сложный",
  show:"Показать решение", hide:"Скрыть решение",
  tipsTitle:"Советы по вычислению площади",
  summaryTitle:"Итог о площади",
  closing:"Отличная работа, друзья Numatik! Вы научились превращать малые полоски и разность кривых в площадь.",
  back:"Назад к разделу «Интегральные функции»",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const Panel = ({ title, eyebrow, icon, children }: { title:string; eyebrow:string; icon:ReactNode; children:ReactNode }) => (
  <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-xl shadow-black/20 backdrop-blur">
    <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-cyan-400/[.08] to-violet-400/[.06] px-5 py-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/10 text-cyan-100">{icon}</span>
      <div><p className="text-[10px] font-black uppercase tracking-[.18em] text-cyan-200/70">{eyebrow}</p><h2 className="font-display text-lg font-bold text-white md:text-xl">{title}</h2></div>
    </div>
    <div className="space-y-4 p-5 text-sm leading-relaxed text-slate-200 md:p-6">{children}</div>
  </section>
);

const Formula = ({ math, label }: { math:string; label?:string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-cyan-200/[.045] px-3 py-1 text-center text-cyan-50">
    {label && <p className="pt-2 text-xs font-semibold text-cyan-100/80">{label}</p>}
    <BlockMath math={math} />
  </div>
);

const Challenge = ({ label, question, math, hint, solution, tone, t }: {label:string; question:string; math:string; hint:string; solution:string; tone:"emerald"|"amber"|"rose"; t:T}) => {
  const [open,setOpen] = useState(false);
  const toneClass = {emerald:"border-emerald-300/30 bg-gradient-to-br from-emerald-400/15 to-teal-400/[.04] text-emerald-100",amber:"border-amber-300/30 bg-gradient-to-br from-amber-400/15 to-orange-400/[.04] text-amber-100",rose:"border-rose-300/30 bg-gradient-to-br from-rose-400/15 to-fuchsia-400/[.04] text-rose-100"}[tone];
  return <article className={`rounded-2xl border p-4 ${toneClass}`}>
    <h3 className="font-display text-sm font-black uppercase tracking-wider">{label}</h3>
    <p className="mt-2 text-sm text-white">{question} <InlineMath math={math}/></p>
    <p className="mt-2 text-xs leading-relaxed text-white/70">{hint}</p>
    <button type="button" aria-expanded={open} onClick={()=>setOpen(v=>!v)} className="mt-3 rounded-lg border border-white/15 bg-black/15 px-3 py-2 text-xs font-semibold text-white">{open?t.hide:t.show}</button>
    {open && <div className="mt-3 rounded-xl bg-slate-950/50 p-2 text-cyan-100"><BlockMath math={solution}/></div>}
  </article>;
};

type AreaCaseDiagramProps = {
  label: string;
  mode: "x-axis" | "y-axis" | "between";
  lower: number;
  upper: number;
  lowerBoundLabel?: string;
  upperBoundLabel?: string;
  curve: (value: number) => number;
  other?: (value: number) => number;
  xDomain: [number, number];
  yDomain: [number, number];
};

const AreaCaseDiagram = ({ label, mode, lower, upper, lowerBoundLabel, upperBoundLabel, curve, other, xDomain, yDomain }: AreaCaseDiagramProps) => {
  const width = 460;
  const height = 250;
  const margin = 30;
  const scaleX = (value: number) => margin + ((value - xDomain[0]) / (xDomain[1] - xDomain[0])) * (width - margin * 2);
  const scaleY = (value: number) => height - margin - ((value - yDomain[0]) / (yDomain[1] - yDomain[0])) * (height - margin * 2);
  const sampleCount = 64;
  const samples = Array.from({ length: sampleCount + 1 }, (_, index) => lower + ((upper - lower) * index) / sampleCount);
  const point = (first: number, second: number) => mode === "y-axis"
    ? `${scaleX(first)},${scaleY(second)}`
    : `${scaleX(first)},${scaleY(second)}`;
  const curvePoints = samples.map((value) => mode === "y-axis"
    ? point(curve(value), value)
    : point(value, curve(value))).join(" ");
  const otherValues = samples.map((value) => other?.(value) ?? 0);
  const regionPoints = mode === "y-axis"
    ? [
        ...samples.map((value) => point(curve(value), value)),
        ...samples.slice().reverse().map((value) => point(other?.(value) ?? 0, value)),
      ].join(" ")
    : [
        ...samples.map((value, index) => point(value, Math.max(curve(value), otherValues[index]))),
        ...samples.slice().reverse().map((value, reverseIndex) => {
          const index = sampleCount - reverseIndex;
          return point(value, Math.min(curve(value), otherValues[index]));
        }),
      ].join(" ");
  const otherPoints = mode === "y-axis"
    ? samples.map((value) => point(other?.(value) ?? 0, value)).join(" ")
    : samples.map((value, index) => point(value, otherValues[index])).join(" ");
  const xAxisVisible = yDomain[0] <= 0 && yDomain[1] >= 0;
  const yAxisVisible = xDomain[0] <= 0 && xDomain[1] >= 0;
  const defaultBoundLabels = mode === "y-axis" ? ["c", "d"] : ["a", "b"];
  const displayedLowerBound = lowerBoundLabel ?? defaultBoundLabels[0];
  const displayedUpperBound = upperBoundLabel ?? defaultBoundLabels[1];

  return (
    <figure className="overflow-hidden rounded-2xl border border-violet-200/15 bg-slate-950/45 p-2">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
        <title>{label}</title>
        <polygon points={regionPoints} fill="#22d3ee" fillOpacity=".24" stroke="#67e8f9" strokeOpacity=".3" />
        {xAxisVisible && <line x1={margin} y1={scaleY(0)} x2={width - margin} y2={scaleY(0)} stroke="#cbd5e1" strokeOpacity=".8" />}
        {yAxisVisible && <line x1={scaleX(0)} y1={margin} x2={scaleX(0)} y2={height - margin} stroke="#cbd5e1" strokeOpacity=".8" />}
        <polyline points={curvePoints} fill="none" stroke="#f0abfc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {other && <polyline points={otherPoints} fill="none" stroke="#a5f3fc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
        {mode !== "y-axis" && <g stroke="#fbbf24" strokeOpacity=".8" strokeDasharray="4 4">
          <line x1={scaleX(lower)} y1={margin} x2={scaleX(lower)} y2={height - margin} />
          <line x1={scaleX(upper)} y1={margin} x2={scaleX(upper)} y2={height - margin} />
          <text x={scaleX(lower)} y={height - margin + 15} textAnchor="middle" fill="#fde68a" stroke="none" fontSize="11" fontWeight="700">{`x=${displayedLowerBound}`}</text>
          <text x={scaleX(upper)} y={height - margin + 15} textAnchor="middle" fill="#fde68a" stroke="none" fontSize="11" fontWeight="700">{`x=${displayedUpperBound}`}</text>
        </g>}
        {mode === "y-axis" && <g stroke="#fbbf24" strokeOpacity=".8" strokeDasharray="4 4">
          <line x1={margin} y1={scaleY(lower)} x2={width - margin} y2={scaleY(lower)} />
          <line x1={margin} y1={scaleY(upper)} x2={width - margin} y2={scaleY(upper)} />
          <text x={width - margin - 4} y={scaleY(lower) - 5} textAnchor="end" fill="#fde68a" stroke="none" fontSize="11" fontWeight="700">{`y=${displayedLowerBound}`}</text>
          <text x={width - margin - 4} y={scaleY(upper) - 5} textAnchor="end" fill="#fde68a" stroke="none" fontSize="11" fontWeight="700">{`y=${displayedUpperBound}`}</text>
        </g>}
        <text x={width - margin + 5} y={xAxisVisible ? scaleY(0) - 6 : height - margin + 15} fill="#e2e8f0" fontSize="13">x</text>
        <text x={yAxisVisible ? scaleX(0) + 6 : margin - 12} y={margin - 8} fill="#e2e8f0" fontSize="13">y</text>
      </svg>
    </figure>
  );
};

const AreaDiagram = ({ t, language }: {t:T; language:Language}) => {
  const [mode,setMode] = useState<"vertical"|"horizontal">("vertical");
  const [b,setB] = useState(2);
  const area = mode==="vertical" ? b*b/2 : b*b/2;
  const format = (value:number) => new Intl.NumberFormat(language,{maximumFractionDigits:1}).format(value);
  const sx = (x:number) => 35 + x*110;
  const sy = (y:number) => 155 - y*55;
  return <Panel title={t.interactiveTitle} eyebrow={t.twoEyebrow} icon={<AreaChart className="h-5 w-5" aria-hidden="true"/>}>
    <p>{t.interactiveIntro}</p>
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={()=>setMode("vertical")} className={`rounded-xl border px-4 py-2 text-sm ${mode==="vertical"?"border-cyan-300/40 bg-cyan-300/15 text-cyan-100":"border-white/10 text-white/70"}`}>{t.vertical}</button>
      <button type="button" onClick={()=>setMode("horizontal")} className={`rounded-xl border px-4 py-2 text-sm ${mode==="horizontal"?"border-violet-300/40 bg-violet-300/15 text-violet-100":"border-white/10 text-white/70"}`}>{t.horizontal}</button>
    </div>
    <label className="block rounded-xl border border-white/10 bg-white/[.03] p-3">
      <span className="flex justify-between text-sm"><span>{t.boundary}</span><strong>{format(b)}</strong></span>
      <input aria-label={t.boundary} type="range" min="0.5" max="3" step="0.5" value={b} onChange={e=>setB(Number(e.currentTarget.value))} className="mt-3 w-full accent-cyan-300"/>
    </label>
    <div className="overflow-x-auto rounded-2xl border border-violet-200/15 bg-slate-950/40 p-3">
      <svg viewBox="0 0 420 210" role="img" aria-label={mode==="vertical"?t.diagramXAxis:t.diagramYAxis} className="mx-auto w-full max-w-xl">
        <defs><linearGradient id="area-strip" x1="0" x2="1"><stop stopColor="#22d3ee" stopOpacity=".65"/><stop offset="1" stopColor="#a78bfa" stopOpacity=".35"/></linearGradient></defs>
        <line x1="35" y1={sy(0)} x2="390" y2={sy(0)} stroke="#94a3b8"/><line x1={sx(0)} y1="20" x2={sx(0)} y2="170" stroke="#94a3b8"/>
        {mode==="vertical" ? <>
          <path d={`M ${sx(0)} ${sy(0)} L ${sx(b)} ${sy(b)} L ${sx(b)} ${sy(0)} Z`} fill="url(#area-strip)" stroke="#67e8f9"/>
          <line x1={sx(b)} y1={sy(0)} x2={sx(b)} y2={sy(b)} stroke="#f0abfc" strokeWidth="3"/>
        </> : <>
          <path d={`M ${sx(0)} ${sy(0)} L ${sx(b)} ${sy(b)} L ${sx(b)} ${sy(0)} Z`} fill="url(#area-strip)" stroke="#67e8f9"/>
          <line x1={sx(0)} y1={sy(b)} x2={sx(b)} y2={sy(b)} stroke="#f0abfc" strokeWidth="3"/>
        </>}
        <text x={sx(b)} y={sy(b)-8} fill="#f8fafc" fontSize="12">y=x</text>
      </svg>
    </div>
    <div className="rounded-xl border border-emerald-200/20 bg-emerald-300/[.06] p-3 text-center"><p className="text-xs uppercase text-emerald-100/80">{t.currentArea}</p><BlockMath math={`L=\\int_0^{${format(b)}}x\\,dx=${format(area)}`}/></div>
  </Panel>;
};

const SmaPenerapanIntegralLuasDaerahPage = () => {
  const {language}=useLanguage();
  const t=pickLang(translations,language);
  return <div className="relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
    <Starfield/><div className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.2),_transparent_65%)]"/>
    <PageNavigation prevPath="/sma/buku-animasi/integral-fungsi"/>
    <main className="relative z-10 mx-auto w-full max-w-5xl space-y-5 px-4 pb-20 pt-16">
      <header className="rounded-[2rem] border border-cyan-200/30 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-violet-600/20 p-6 text-center shadow-2xl shadow-cyan-950/30 md:p-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-200/10 px-4 py-2 text-[10px] font-black uppercase tracking-[.18em] text-cyan-100"><Sparkles className="h-4 w-4 text-amber-200"/>{t.badge}</div>
        <h1 className="font-display text-3xl font-black leading-tight text-cyan-100 md:text-5xl">{t.title}</h1>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/70 md:text-base">{t.subtitle}</p>
        <p className="mx-auto mt-5 max-w-3xl rounded-2xl border border-amber-200/20 bg-amber-300/[.07] p-4 font-display text-base font-semibold text-amber-50 md:text-lg">{t.greeting}</p>
      </header>
      <Panel title={t.introTitle} eyebrow={t.xEyebrow} icon={<BookOpen className="h-5 w-5"/>}><p>{t.intro}</p></Panel>
      <Panel title={t.xTitle} eyebrow={t.xEyebrow} icon={<AreaChart className="h-5 w-5"/>}>
        <p>{t.xIntro}</p><p className="font-semibold text-cyan-100">{t.xStrip}</p>
        <Formula math="\delta L \approx y\,\delta x"/>
        <p>{t.xDerive}</p><Formula math="L=\int_a^b f(x)\,dx=\left[F(x)\right]_a^b" label={t.xFormulaTitle}/>
        <p className="rounded-xl border border-cyan-200/15 bg-cyan-200/[.045] p-3">{t.xPositive}</p>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2"><p className="text-center text-cyan-100"><InlineMath math="y=0.45x+0.25"/></p><AreaCaseDiagram label={`${t.diagramXAxis}: y=0.45x+0.25`} mode="x-axis" lower={0.5} upper={2.5} curve={(x) => 0.45 * x + 0.25} xDomain={[-0.3, 3]} yDomain={[-1, 2]} /></div>
          <div className="space-y-2"><p className="text-center text-cyan-100"><InlineMath math="y=x^2"/></p><AreaCaseDiagram label={`${t.diagramXAxis}: y=x^2`} mode="x-axis" lower={0.5} upper={2.5} curve={(x) => x * x} xDomain={[-0.3, 3]} yDomain={[-1, 8]} /></div>
        </div>
        <p>{t.xNegative}</p><Formula math="L=\int_a^b[-f(x)]\,dx,\qquad f(x)\le0"/>
        <AreaCaseDiagram label={t.diagramXAxis} mode="x-axis" lower={0} upper={2.2} curve={(x) => -0.35 * x - 0.25} xDomain={[-0.5, 2.8]} yDomain={[-1.5, 0.5]} />
        <p>{t.xCross}</p><Formula math="L=\int_a^c f(x)\,dx+\int_c^b[-f(x)]\,dx"/>
        <AreaCaseDiagram label={t.diagramXAxis} mode="x-axis" lower={-2} upper={2} curve={(x) => 0.45 * x} xDomain={[-2.8, 2.8]} yDomain={[-1.5, 1.5]} />
      </Panel>
      <Panel title={t.yTitle} eyebrow={t.yEyebrow} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.yIntro}</p><Formula math="\delta L \approx x\,\delta y"/><Formula math="L=\int_c^d f(y)\,dy" label={t.yFormulaTitle}/>
        <AreaCaseDiagram label={t.diagramYAxis} mode="y-axis" lower={0.5} upper={2.5} curve={(y) => 0.35 * y + 0.35} xDomain={[-0.5, 1.5]} yDomain={[-0.5, 3]} />
        <AreaCaseDiagram label={t.diagramYAxis} mode="y-axis" lower={0.5} upper={2.5} curve={(y) => -0.3 * y - 0.2} xDomain={[-1.5, 0.5]} yDomain={[-0.5, 3]} />
        <p>{t.yNote}</p>
      </Panel>
      <Panel title={t.twoTitle} eyebrow={t.twoEyebrow} icon={<Target className="h-5 w-5"/>}>
        <p>{t.twoIntro}</p><Formula math="L=\int_a^b\bigl[f(x)-g(x)\bigr]\,dx" label={t.twoFormulaTitle}/>
        <AreaCaseDiagram label={t.diagramBetween} mode="between" lower={0} upper={2} curve={(x) => 2 * x} other={(x) => x * x} xDomain={[-0.5, 2.5]} yDomain={[-0.5, 5]} />
      </Panel>
      <Panel title={t.ex24Title} eyebrow={t.xTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex24Question}</p><AreaCaseDiagram label={t.ex24Title} mode="x-axis" lower={1} upper={3} lowerBoundLabel="1" upperBoundLabel="3" curve={(x) => x * x} xDomain={[-0.3, 3.5]} yDomain={[-1, 10]} /><Formula math="L=\int_1^3x^2\,dx"/><p>{t.ex24Step}</p><Formula math="L=\left[\frac{x^3}{3}\right]_1^3=\frac{27}{3}-\frac13=\frac{26}{3}"/><p className="font-semibold text-emerald-100">{t.ex24Answer}</p>
      </Panel>
      <Panel title={t.ex25Title} eyebrow={t.xTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex25Question}</p><AreaCaseDiagram label={t.ex25Title} mode="x-axis" lower={-1} upper={1} lowerBoundLabel="-1" upperBoundLabel="1" curve={(x) => x * x} xDomain={[-1.5, 1.5]} yDomain={[-0.5, 2]} /><Formula math="L=\int_{-1}^{1}x^2\,dx"/><p>{t.ex25Step1}</p><Formula math="L=2\int_0^1x^2\,dx=2\left[\frac{x^3}{3}\right]_0^1=\frac23"/><p>{t.ex25Step2}</p><p className="font-semibold text-emerald-100">{t.ex25Answer}</p>
      </Panel>
      <Panel title={t.ex26Title} eyebrow={t.yTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex26Question}</p><AreaCaseDiagram label={t.ex26Title} mode="y-axis" lower={1} upper={3} lowerBoundLabel="1" upperBoundLabel="3" curve={(y) => Math.sqrt(y - 1)} xDomain={[-0.5, 2]} yDomain={[0.5, 3.5]} /><p>{t.ex26Step}</p><Formula math="x=\sqrt{y-1},\qquad L=\int_1^3\sqrt{y-1}\,dy"/><Formula math="L=\left[\frac2{3}(y-1)^{3/2}\right]_1^3=\frac{4\sqrt2}{3}"/><p className="font-semibold text-emerald-100">{t.ex26Answer}</p>
      </Panel>
      <Panel title={t.ex27Title} eyebrow={t.xTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex27Question}</p><AreaCaseDiagram label={t.ex27Title} mode="x-axis" lower={0} upper={2} lowerBoundLabel="0" upperBoundLabel="2" curve={(x) => 8 - x * x} xDomain={[-0.5, 2.5]} yDomain={[-1, 9]} /><p>{t.ex27Step}</p><Formula math="L=\int_0^2(8-x^2)\,dx=\left[8x-\frac{x^3}{3}\right]_0^2=16-\frac83=\frac{40}{3}"/><p className="font-semibold text-emerald-100">{t.ex27Answer}</p>
      </Panel>
      <Panel title={t.ex28Title} eyebrow={t.xTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex28Question}</p><AreaCaseDiagram label={t.ex28Title} mode="x-axis" lower={0} upper={3} lowerBoundLabel="0" upperBoundLabel="3" curve={(x) => 3 * x - x * x} xDomain={[-0.5, 3.5]} yDomain={[-1, 3]} /><p>{t.ex28Step}</p><Formula math="L=\int_0^3(3x-x^2)\,dx=\left[\frac{3x^2}{2}-\frac{x^3}{3}\right]_0^3=\frac92"/><p className="font-semibold text-emerald-100">{t.ex28Answer}</p>
      </Panel>
      <Panel title={t.ex29Title} eyebrow={t.twoTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex29Question}</p><AreaCaseDiagram label={t.ex29Title} mode="between" lower={0} upper={2} lowerBoundLabel="0" upperBoundLabel="2" curve={(x) => 3 * x - x * x} other={(x) => x} xDomain={[-0.5, 2.5]} yDomain={[-0.5, 3]} /><p>{t.ex29Step}</p><Formula math="3x-x^2=x\Rightarrow x(x-2)=0\Rightarrow x=0,2"/><Formula math="L=\int_0^2\bigl(3x-x^2-x\bigr)\,dx=\int_0^2(2x-x^2)\,dx=\frac43"/><p className="font-semibold text-emerald-100">{t.ex29Answer}</p>
      </Panel>
      <Panel title={t.ex30Title} eyebrow={t.twoTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex30Question}</p><AreaCaseDiagram label={t.ex30Title} mode="between" lower={0} upper={2} lowerBoundLabel="0" upperBoundLabel="2" curve={(x) => 2 * x} other={(x) => x * x} xDomain={[-0.5, 2.5]} yDomain={[-0.5, 5]} /><p>{t.ex30Step}</p><Formula math="x^2=2x\Rightarrow x=0,2"/><Formula math="L=\int_0^2(2x-x^2)\,dx=\frac43"/><p className="font-semibold text-emerald-100">{t.ex30Answer}</p>
      </Panel>
      <Panel title={t.ex31Title} eyebrow={t.twoTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex31Question}</p><AreaCaseDiagram label={t.ex31Title} mode="between" lower={-2} upper={1} lowerBoundLabel="-2" upperBoundLabel="1" curve={(x) => x + 2} other={(x) => x * x + 2 * x} xDomain={[-2.5, 1.5]} yDomain={[-2, 4]} /><p>{t.ex31Step}</p><Formula math="x^2+2x=x+2\Rightarrow x=-2,1"/><Formula math="L=\int_{-2}^{1}\bigl((x+2)-(x^2+2x)\bigr)\,dx=\int_{-2}^{1}(2-x-x^2)\,dx=\frac92"/><p className="font-semibold text-emerald-100">{t.ex31Answer}</p>
      </Panel>
      <Panel title={t.ex32Title} eyebrow={t.twoTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex32Question}</p><AreaCaseDiagram label={t.ex32Title} mode="between" lower={-3} upper={2} lowerBoundLabel="-3" upperBoundLabel="2" curve={(x) => 6 - x} other={(x) => x * x} xDomain={[-3.5, 2.5]} yDomain={[-1, 10]} /><p>{t.ex32Step}</p><Formula math="x^2=6-x\Rightarrow x=-3,2"/><Formula math="L=\int_{-3}^{2}(6-x-x^2)\,dx=\frac{125}{6}"/><p className="font-semibold text-emerald-100">{t.ex32Answer}</p>
      </Panel>
      <Panel title={t.ex33Title} eyebrow={t.twoTitle} icon={<Calculator className="h-5 w-5"/>}>
        <p>{t.ex33Question}</p><AreaCaseDiagram label={t.ex33Title} mode="between" lower={-3} upper={2} lowerBoundLabel="-3" upperBoundLabel="2" curve={(x) => 6 - x} other={(x) => x * x - 2 * x} xDomain={[-3.5, 2.5]} yDomain={[-3, 10]} /><p>{t.ex33Step}</p><Formula math="x^2-2x=6-x\Rightarrow x=-3,2"/><Formula math="L=\int_{-3}^{2}\bigl(6-x-(x^2-2x)\bigr)\,dx=\int_{-3}^{2}(6+x-x^2)\,dx=\frac{125}{6}"/><p className="font-semibold text-emerald-100">{t.ex33Answer}</p>
      </Panel>
      <Panel title={t.ex34Title} eyebrow={t.twoTitle} icon={<Target className="h-5 w-5"/>}>
        <p>{t.ex34Question}</p><p>{t.ex34Step}</p>
        <table className="w-full border-collapse text-center text-sm"><thead><tr className="bg-cyan-400/10"><th className="border border-cyan-200/20 p-2">x</th><th className="border border-cyan-200/20 p-2">1/2</th><th className="border border-cyan-200/20 p-2">1</th><th className="border border-cyan-200/20 p-2">2</th></tr></thead><tbody><tr><td className="border border-cyan-200/20 p-2">y=1/x²</td><td className="border border-cyan-200/20 p-2">4</td><td className="border border-cyan-200/20 p-2">1</td><td className="border border-cyan-200/20 p-2">1/4</td></tr><tr><td className="border border-cyan-200/20 p-2">y=x</td><td className="border border-cyan-200/20 p-2">1/2</td><td className="border border-cyan-200/20 p-2">1</td><td className="border border-cyan-200/20 p-2">2</td></tr></tbody></table>
        <AreaCaseDiagram label={`${t.ex34Title} D_1`} mode="between" lower={0.5} upper={1} lowerBoundLabel="1/2" upperBoundLabel="1" curve={(x) => 1 / (x * x)} other={(x) => x} xDomain={[0, 1.5]} yDomain={[0, 5]} />
        <AreaCaseDiagram label={`${t.ex34Title} D_2`} mode="between" lower={1} upper={2} lowerBoundLabel="1" upperBoundLabel="2" curve={(x) => x} other={(x) => 1 / (x * x)} xDomain={[0.5, 2.5]} yDomain={[0, 3]} />
        <Formula math="D_1=\int_{1/2}^{1}\left(\frac1{x^2}-x\right)dx,\qquad D_2=\int_1^2\left(x-\frac1{x^2}\right)\,dx"/>
        <Formula math="D_1=\left[-\frac1x-\frac{x^2}{2}\right]_{1/2}^{1}=\frac58,\qquad D_2=\left[\frac{x^2}{2}+\frac1x\right]_1^2=1"/>
        <p className="font-semibold text-emerald-100">{t.ex34Answer}</p>
      </Panel>
      <AreaDiagram t={t} language={language}/>
      <Panel title={t.challengeTitle} eyebrow={`${t.easy} · ${t.medium} · ${t.hard}`} icon={<Target className="h-5 w-5"/>}>
        <p>{t.challengeIntro}</p><div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-3"><AreaCaseDiagram label={t.easyQuestion} mode="x-axis" lower={0} upper={4} lowerBoundLabel="0" upperBoundLabel="4" curve={(x) => x} xDomain={[-0.5, 4.5]} yDomain={[-0.5, 4.5]} /><Challenge label={t.easy} question={t.easyQuestion} math="" hint={t.easyHint} solution={t.easySolution} tone="emerald" t={t}/></div>
          <div className="space-y-3"><AreaCaseDiagram label={t.mediumQuestion} mode="between" lower={0} upper={1} lowerBoundLabel="0" upperBoundLabel="1" curve={(x) => x} other={(x) => x*x} xDomain={[-0.5, 1.5]} yDomain={[-0.5, 1.5]} /><Challenge label={t.medium} question={t.mediumQuestion} math="" hint={t.mediumHint} solution={t.mediumSolution} tone="amber" t={t}/></div>
          <div className="space-y-3"><AreaCaseDiagram label={t.hardQuestion} mode="between" lower={-3} upper={2} lowerBoundLabel="-3" upperBoundLabel="2" curve={(x) => 6-x} other={(x) => x*x} xDomain={[-3.5, 2.5]} yDomain={[-0.5, 10.5]} /><Challenge label={t.hard} question={t.hardQuestion} math="" hint={t.hardHint} solution={t.hardSolution} tone="rose" t={t}/></div>
        </div>
      </Panel>
      <Panel title={t.tipsTitle} eyebrow={t.twoEyebrow} icon={<Lightbulb className="h-5 w-5"/>}>
        <div className="grid gap-3 sm:grid-cols-2">{[t.tip1Title,t.tip2Title,t.tip3Title,t.tip4Title].map((title,i)=><article key={title} className={`rounded-2xl border p-4 ${["border-cyan-200/25 bg-cyan-400/10","border-violet-200/25 bg-violet-400/10","border-amber-200/25 bg-amber-400/10","border-emerald-200/25 bg-emerald-400/10"][i]}`}><h3 className="font-display font-bold">0{i+1} · {title}</h3><p className="mt-2 text-sm text-white/75">{[t.tip1,t.tip2,t.tip3,t.tip4][i]}</p></article>)}</div>
      </Panel>
      <Panel title={t.summaryTitle} eyebrow={t.xEyebrow} icon={<CheckCircle2 className="h-5 w-5"/>}><ol className="list-decimal space-y-2 pl-5 marker:text-cyan-200"><li>{t.summary1}</li><li>{t.summary2}</li><li>{t.summary3}</li><li>{t.summary4}</li></ol><p className="rounded-xl border border-emerald-200/15 bg-emerald-200/[.045] p-3 text-emerald-50/90">{t.closing}</p></Panel>
      <div className="flex flex-col items-center gap-3 pt-3 text-center"><p className="text-xs text-white/45">{t.title} · Numatik</p><a className="rounded-xl border border-cyan-200/20 bg-cyan-300/[.06] px-4 py-2 text-sm text-cyan-100" href="/sma/buku-animasi/integral-fungsi">{t.back}</a></div>
    </main>
  </div>;
};

export default SmaPenerapanIntegralLuasDaerahPage;
