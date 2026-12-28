import { Calculator, Target } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

const id = {
  introRule: "Dua segitiga sebangun jika memenuhi salah satu syarat berikut:",
  introAA: "Sudut-sudut yang bersesuaian sama besar",
  introSSS: "Sisi-sisi yang bersesuaian sebanding",
  introSAS: "Dua pasang sisi sebanding dan sudut apit sama besar",
  aaHeader: "📘 Sub-Bab 1: Syarat Kesebangunan Segitiga",
  aaCriterion: "Syarat Sd, Sd (Sudut-Sudut):",
  aaExplanation: "Jika dua pasang sudut bersesuaian dari dua segitiga sama besar, sudut ketiga juga sama besar karena jumlah sudut segitiga adalah 180°. Jadi, kedua segitiga sebangun.",
  sssCriterion: "Syarat S, S, S (Sisi-Sisi-Sisi):",
  sasCriterion: "Syarat S, Sd, S (Sisi-Sudut-Sisi):",
  positionsHeader: "🔷 Sub-Bab 2: Posisi Dua Segitiga Sebangun",
  positionsIntro: "Dua segitiga sebangun dapat muncul dalam berbagai konfigurasi. Walaupun tampilannya berbeda, kesebangunan tetap berlaku; perhatikan tanda busur berwarna yang sama pada sudut-sudut bersesuaian.",
  positionCaption: "△ADE di dalam △ABC (DE ∥ BC)",
  positions: [
    { title: "Terpisah", sub: "Dua segitiga bebas", info: "Kedua segitiga terpisah dan tidak saling bersentuhan. Busur berwarna sama menandai sudut-sudut bersesuaian yang sama besar. Ini adalah konfigurasi yang umum dijumpai dalam soal.", condition: "Sd, Sd, Sd — ketiga pasang sudut sama besar" },
    { title: "Bertolak Belakang", sub: "Sudut bertolak belakang", info: "Kedua segitiga bertemu di titik E. Sudut AEB dan CED sama besar karena merupakan sudut bertolak belakang. Jika AB sejajar dengan DC, sudut-sudut bersesuaian pada A dan D serta B dan C juga sama besar.", condition: "∠AEB = ∠CED (bertolak belakang) dan AB ∥ DC" },
    { title: "Di Dalam", sub: "Garis sejajar memotong", info: "Segitiga kecil PTS berada di dalam segitiga besar PRQ dan berbagi sudut P. Karena TS sejajar dengan RQ, sudut-sudut bersesuaian sama besar; maka segitiga PTS sebangun dengan PRQ.", condition: "Sudut P sama dan TS ∥ RQ → kriteria AA terpenuhi" },
    { title: "Siku-siku dan Garis Tinggi", sub: "Tiga segitiga sebangun", info: "Pada segitiga siku-siku ACB dengan sudut siku-siku di C, garis tinggi CD membentuk segitiga ADC dan CDB. Ketiganya saling sebangun karena masing-masing berbagi sudut dengan segitiga induk.", condition: "△ADC ∼ △CDB ∼ △ACB (siku-siku dan sudut)" },
    { title: "Sudut Berimpit", sub: "Sudut sekutu di satu titik", info: "Kedua segitiga berbagi sudut P. Busur dan tanda sama menunjukkan bahwa sudut T dan Q juga sama besar. Karena TS tidak sejajar dengan RQ, kesebangunan PTS dan PQR berasal dari dua pasang sudut yang sama besar, bukan dari garis sejajar.", condition: "Sudut P sama dan ∠PTS = ∠PQR → kriteria AA terpenuhi" },
  ],
  sectionPart: "Bagian",
  conditionLabel: "✅ Syarat yang terpenuhi:",
  examplesHeader: "📝 Contoh Soal — Segitiga Sebangun",
  example3Question: "Pada gambar, D terletak pada AC dan E terletak pada BC. Diketahui AD = 12 cm, DC = 8 cm, DE = 6 cm, dan EC = 10 cm. Tanda busur menunjukkan ∠ABC = ∠CDE, sedangkan sudut di C sama besar. Tentukan x (panjang BE) dan y (panjang AB).",
  example3Reason: "Tanda busur menunjukkan ∠CDE = ∠ABC. Sudut di C juga sama besar, yaitu ∠DCE = ∠BCA. Jadi, berdasarkan kriteria AA, △DEC ∼ △BAC, dengan pasangan titik D ↔ B, E ↔ A, dan C ↔ C.",
  redrawTip: "💡 Trik: gambar ulang dengan orientasi yang sama",
  redrawExplanation: "Agar orientasi segitiga lebih jelas, gambar ulang △ABC seperti pada soal. Di sebelah kanannya, tambahkan segitiga yang sama tetapi lebih kecil, lalu beri label D, E, dan C. Dengan begitu, titik-titik bersesuaian berada pada posisi yang sama.",
  pointPairs: "Pembahasan tetap menggunakan pasangan titik pada gambar soal:",
  triangleOrder: "Urutan nama segitiga harus mengikuti pasangan titik:",
  findAC: "Tentukan AC:",
  findY: "Cari y = AB:",
  findX: "Cari x = BE:",
  example3Result: "x = BE = 6 cm dan y = AB = 12 cm.",
  back: "← Kembali ke Kesebangunan dan Kekongruenan",
  svgSimilarAngles: "Sudut-sudut bersesuaian sama besar",
  svgInsideTitle: "△PTS di dalam △PRQ",
  svgInsideCaption: "Segitiga kecil △PTS berada di dalam △PRQ",
  takeaway: "🎯 Ringkasan Intisari",
  medium: "SEDANG",
  example: (n: number) => `Contoh ${n}`,
  illustration: "📐 ILUSTRASI:",
  solution: "PEMBAHASAN:",
  step: (n: number) => `Langkah ${n}:`,

};
type T = typeof id;
const en: T = {
  introRule: "Two triangles are similar if they satisfy either of these conditions:",
  introAA: "Corresponding angles are equal",
  introSSS: "Corresponding sides are proportional",
  introSAS: "Two pairs of proportional sides and an equal included angle",
  aaHeader: "📘 Subtopic 1: Triangle Similarity Criteria",
  aaCriterion: "AA criterion (Angle-Angle):",
  aaExplanation: "If two pairs of corresponding angles in two triangles are equal, the third pair is equal too because the angles in a triangle sum to 180°. Therefore, the triangles are similar.",
  sssCriterion: "SSS criterion (Side-Side-Side):",
  sasCriterion: "SAS criterion (Side-Angle-Side):",
  positionsHeader: "🔷 Subtopic 2: Configurations of Similar Triangles",
  positionsIntro: "Similar triangles can appear in many configurations. Even when they look different, the similarity criteria still hold; look for matching colored arcs on corresponding angles.",
  positionCaption: "△ADE inside △ABC (DE ∥ BC)",
  positions: [
    { title: "Separate", sub: "Two independent triangles", info: "The triangles are separate and do not touch. Matching colored arcs mark equal corresponding angles. This is a common configuration in geometry problems.", condition: "AAA — all three pairs of angles are equal" },
    { title: "Vertically Opposite", sub: "Vertically opposite angles", info: "The triangles meet at point E. Angles AEB and CED are equal because they are vertically opposite. If AB is parallel to DC, the corresponding angles at A and D, and at B and C, are also equal.", condition: "∠AEB = ∠CED (vertically opposite) and AB ∥ DC" },
    { title: "Nested", sub: "A parallel line cuts the triangle", info: "The small triangle PTS lies inside the larger triangle PRQ and shares angle P. Since TS is parallel to RQ, corresponding angles are equal, so PTS is similar to PRQ.", condition: "Equal angle P and TS ∥ RQ → AA criterion" },
    { title: "Right Angle and Altitude", sub: "Three similar triangles", info: "In right triangle ACB, with the right angle at C, altitude CD forms triangles ADC and CDB. All three are similar because each shares an angle with the original triangle.", condition: "△ADC ∼ △CDB ∼ △ACB (right angle and angle)" },
    { title: "Shared Angle", sub: "A common angle at one point", info: "The triangles share angle P. The arcs and matching marks show that angles T and Q are also equal. Since TS is not parallel to RQ, triangles PTS and PQR are similar because two pairs of angles are equal, not because of parallel lines.", condition: "Equal angle P and ∠PTS = ∠PQR → AA criterion" },
  ],
  sectionPart: "Part",
  conditionLabel: "✅ Criterion satisfied:",
  examplesHeader: "📝 Worked Examples — Similar Triangles",
  example3Question: "In the diagram, D lies on AC and E lies on BC. Given AD = 12 cm, DC = 8 cm, DE = 6 cm, and EC = 10 cm, the arcs indicate ∠ABC = ∠CDE, and the angles at C are equal. Find x (the length of BE) and y (the length of AB).",
  example3Reason: "The arcs show that ∠CDE = ∠ABC. The angles at C are also equal: ∠DCE = ∠BCA. Therefore, by AA, △DEC ∼ △BAC, with corresponding vertices D ↔ B, E ↔ A, and C ↔ C.",
  redrawTip: "💡 Tip: redraw the triangles with the same orientation",
  redrawExplanation: "To see the orientation clearly, redraw △ABC as it appears in the problem. Add a smaller copy to its right, labeled D, E, and C. This places corresponding vertices in matching positions.",
  pointPairs: "The solution still uses the corresponding vertices from the original diagram:",
  triangleOrder: "Write triangle names in the order of their corresponding vertices:",
  findAC: "Find AC:",
  findY: "Find y = AB:",
  findX: "Find x = BE:",
  example3Result: "x = BE = 6 cm and y = AB = 12 cm.",
  back: "← Back to Similarity and Congruence",
  svgSimilarAngles: "Corresponding angles are equal",
  svgInsideTitle: "△PTS inside △PRQ",
  svgInsideCaption: "The small triangle △PTS lies inside △PRQ",
  takeaway: "🎯 Key Takeaways",
  medium: "MEDIUM",
  example: (n: number) => `Example ${n}`,
  illustration: "📐 DIAGRAM:",
  solution: "SOLUTION:",
  step: (n: number) => `Step ${n}:`,

};
const msMY: T = {
  introRule: "Dua segi tiga serupa jika memenuhi salah satu syarat berikut:",
  introAA: "Sudut sepadan sama besar",
  introSSS: "Sisi sepadan berkadaran",
  introSAS: "Dua pasang sisi berkadaran dan sudut apit sama besar",
  aaHeader: "📘 Subtopik 1: Syarat Keserupaan Segi Tiga",
  aaCriterion: "Syarat Sd, Sd (Sudut-Sudut):",
  aaExplanation: "Jika dua pasang sudut sepadan bagi dua segi tiga sama besar, pasangan ketiga juga sama kerana jumlah sudut segi tiga ialah 180°. Maka, kedua-dua segi tiga serupa.",
  sssCriterion: "Syarat S, S, S (Sisi-Sisi-Sisi):",
  sasCriterion: "Syarat S, Sd, S (Sisi-Sudut-Sisi):",
  positionsHeader: "🔷 Subtopik 2: Kedudukan Dua Segi Tiga Serupa",
  positionsIntro: "Segi tiga serupa boleh muncul dalam pelbagai susunan. Walaupun rupanya berbeza, syarat keserupaan tetap dipenuhi; perhatikan tanda lengkok berwarna sama pada sudut sepadan.",
  positionCaption: "△ADE di dalam △ABC (DE ∥ BC)",
  positions: [
    { title: "Berasingan", sub: "Dua segi tiga bebas", info: "Kedua-dua segi tiga terpisah dan tidak bersentuhan. Lengkok berwarna sama menandakan sudut sepadan yang sama besar. Susunan ini kerap ditemui dalam soalan geometri.", condition: "Sd, Sd, Sd — ketiga-tiga pasang sudut sama besar" },
    { title: "Bertentangan Menegak", sub: "Sudut bertentangan menegak", info: "Kedua-dua segi tiga bertemu di titik E. Sudut AEB dan CED sama besar kerana merupakan sudut bertentangan menegak. Jika AB selari dengan DC, sudut sepadan di A dan D serta B dan C juga sama besar.", condition: "∠AEB = ∠CED (bertentangan menegak) dan AB ∥ DC" },
    { title: "Di Dalam", sub: "Garis selari memotong segi tiga", info: "Segi tiga kecil PTS berada di dalam segi tiga besar PRQ dan berkongsi sudut P. Oleh sebab TS selari dengan RQ, sudut sepadan sama besar, maka PTS serupa dengan PRQ.", condition: "Sudut P sama dan TS ∥ RQ → syarat AA dipenuhi" },
    { title: "Sudut Tegak dan Garis Tinggi", sub: "Tiga segi tiga serupa", info: "Dalam segi tiga bersudut tegak ACB dengan sudut tegak di C, garis tinggi CD membentuk segi tiga ADC dan CDB. Ketiga-tiganya serupa kerana setiap segi tiga berkongsi sudut dengan segi tiga asal.", condition: "△ADC ∼ △CDB ∼ △ACB (sudut tegak dan sudut)" },
    { title: "Sudut Sepunya", sub: "Sudut sepunya pada satu titik", info: "Kedua-dua segi tiga berkongsi sudut P. Lengkok dan tanda yang sepadan menunjukkan sudut T dan Q juga sama besar. Oleh sebab TS tidak selari dengan RQ, segi tiga PTS dan PQR serupa kerana dua pasang sudut sama besar, bukannya kerana garis selari.", condition: "Sudut P sama dan ∠PTS = ∠PQR → syarat AA dipenuhi" },
  ],
  sectionPart: "Bahagian",
  conditionLabel: "✅ Syarat dipenuhi:",
  examplesHeader: "📝 Contoh Soalan — Segi Tiga Serupa",
  example3Question: "Dalam rajah, D terletak pada AC dan E terletak pada BC. Diberi AD = 12 cm, DC = 8 cm, DE = 6 cm dan EC = 10 cm. Lengkok menunjukkan ∠ABC = ∠CDE, manakala sudut di C adalah sama. Cari x (panjang BE) dan y (panjang AB).",
  example3Reason: "Tanda lengkok menunjukkan ∠CDE = ∠ABC. Sudut di C juga sama, iaitu ∠DCE = ∠BCA. Maka, mengikut syarat AA, △DEC ∼ △BAC dengan pasangan titik D ↔ B, E ↔ A dan C ↔ C.",
  redrawTip: "💡 Petua: lukis semula dengan orientasi yang sama",
  redrawExplanation: "Untuk melihat orientasi dengan jelas, lukis semula △ABC seperti dalam soalan. Tambahkan salinan yang lebih kecil di sebelah kanannya dan labelkan D, E dan C. Dengan itu, titik sepadan berada pada kedudukan yang sama.",
  pointPairs: "Penyelesaian masih menggunakan pasangan titik daripada rajah soalan:",
  triangleOrder: "Nama segi tiga perlu mengikut susunan pasangan titik:",
  findAC: "Cari AC:",
  findY: "Cari y = AB:",
  findX: "Cari x = BE:",
  example3Result: "x = BE = 6 cm dan y = AB = 12 cm.",
  back: "← Kembali ke Keserupaan dan Kekongruenan",
  svgSimilarAngles: "Sudut sepadan sama besar",
  svgInsideTitle: "△PTS di dalam △PRQ",
  svgInsideCaption: "Segi tiga kecil △PTS terletak di dalam △PRQ",
  takeaway: "🎯 Ringkasan Utama",
  medium: "SEDERHANA",
  example: (n: number) => `Contoh ${n}`,
  illustration: "📐 ILUSTRASI:",
  solution: "PENYELESAIAN:",
  step: (n: number) => `Langkah ${n}:`,

};
const ja: T = {
  introRule: "次のいずれかの条件を満たすと、2つの三角形は相似です。",
  introAA: "対応する角が等しい",
  introSSS: "対応する辺の比が等しい",
  introSAS: "2組の辺の比が等しく、その間の角も等しい",
  aaHeader: "📘 小節1：三角形の相似条件",
  aaCriterion: "角・角（AA）の条件：",
  aaExplanation: "2つの三角形で対応する2組の角が等しければ、第3の角も等しくなります。三角形の内角の和は180°だからです。したがって相似です。",
  sssCriterion: "辺・辺・辺（SSS）の条件：",
  sasCriterion: "辺・角・辺（SAS）の条件：",
  positionsHeader: "🔷 小節2：相似な三角形の配置",
  positionsIntro: "相似な三角形はさまざまな配置で現れます。見た目が違っても相似条件は成り立ちます。対応する角に同じ色の弧が付いていることに注目しましょう。",
  positionCaption: "△ADEは△ABCの内側（DE ∥ BC）",
  positions: [
    { title: "分離", sub: "離れた2つの三角形", info: "2つの三角形は離れていて、接していません。同じ色の弧は、等しい対応する角を示します。問題でよく見られる配置です。", condition: "角・角・角 — 3組すべての角が等しい" },
    { title: "対頂角", sub: "対頂角を利用", info: "2つの三角形は点Eで交わります。∠AEBと∠CEDは対頂角なので等しくなります。AB ∥ DCなら、AとD、BとCの対応する角も等しくなります。", condition: "∠AEB = ∠CED（対頂角）かつ AB ∥ DC" },
    { title: "内側", sub: "平行線が三角形を横切る", info: "小さい三角形PTSは大きい三角形PRQの内側にあり、角Pを共有します。TS ∥ RQなので対応する角が等しく、PTSとPRQは相似です。", condition: "角Pが等しく、TS ∥ RQ → AA条件を満たす" },
    { title: "直角と高さ", sub: "3つの相似な三角形", info: "Cが直角の直角三角形ACBで、高さCDは三角形ADCとCDBを作ります。それぞれが元の三角形と角を共有するため、3つの三角形は相似です。", condition: "△ADC ∼ △CDB ∼ △ACB（直角と角）" },
    { title: "共通の角", sub: "1つの頂点にある共通角", info: "2つの三角形は角Pを共有します。弧と同じ印は、角Tと角Qも等しいことを示します。TSはRQと平行ではないため、平行線ではなく2組の角が等しいことから相似が分かります。", condition: "角Pが等しく、∠PTS = ∠PQR → AA条件を満たす" },
  ],
  sectionPart: "部分",
  conditionLabel: "✅ 成り立つ条件：",
  examplesHeader: "📝 例題 — 相似な三角形",
  example3Question: "図でDはAC上、EはBC上にあります。AD = 12 cm、DC = 8 cm、DE = 6 cm、EC = 10 cmです。弧は∠ABC = ∠CDEを示し、Cの角も等しいとします。x（BEの長さ）とy（ABの長さ）を求めましょう。",
  example3Reason: "弧から∠CDE = ∠ABCが分かります。またCの角も等しく、∠DCE = ∠BCAです。したがってAA条件より△DEC ∼ △BACで、対応する頂点はD ↔ B、E ↔ A、C ↔ Cです。",
  redrawTip: "💡 コツ：向きをそろえて描き直す",
  redrawExplanation: "三角形の向きを分かりやすくするため、問題と同じ△ABCを描き直します。右側に小さい同じ形の三角形を加えてD、E、Cと記すと、対応する頂点が同じ位置にそろいます。",
  pointPairs: "解答では、問題の図にある頂点の対応をそのまま使います。",
  triangleOrder: "三角形の名前は対応する頂点の順に書きます。",
  findAC: "ACを求める：",
  findY: "y = ABを求める：",
  findX: "x = BEを求める：",
  example3Result: "x = BE = 6 cm、y = AB = 12 cmです。",
  back: "← 相似と合同に戻る",
  svgSimilarAngles: "対応する角は等しい",
  svgInsideTitle: "△PTSは△PRQの内側",
  svgInsideCaption: "小さい三角形△PTSは△PRQの内側にあります",
  takeaway: "🎯 要点",
  medium: "標準",
  example: (n: number) => `例題 ${n}`,
  illustration: "📐 図：",
  solution: "解答：",
  step: (n: number) => `手順${n}：`,

};
const zhCN: T = {
  introRule: "两个三角形满足以下任一条件即可相似：",
  introAA: "对应角相等",
  introSSS: "对应边成比例",
  introSAS: "两组对应边成比例，且夹角相等",
  aaHeader: "📘 子主题 1：三角形相似条件",
  aaCriterion: "角角（AA）条件：",
  aaExplanation: "如果两个三角形的两组对应角相等，由于三角形内角和为180°，第三组角也必然相等。因此，这两个三角形相似。",
  sssCriterion: "边边边（SSS）条件：",
  sasCriterion: "边角边（SAS）条件：",
  positionsHeader: "🔷 子主题 2：相似三角形的位置关系",
  positionsIntro: "相似三角形可能以多种位置关系出现。即使外观不同，相似条件依然成立；请留意对应角上颜色相同的弧线标记。",
  positionCaption: "△ADE位于△ABC内（DE ∥ BC）",
  positions: [
    { title: "分离", sub: "两个独立的三角形", info: "两个三角形彼此分开，没有接触。颜色相同的弧线表示相等的对应角。这是题目中常见的位置关系。", condition: "角角角——三组角都相等" },
    { title: "对顶角", sub: "利用对顶角", info: "两个三角形在点E相交。∠AEB与∠CED是对顶角，因此相等。如果AB平行于DC，那么A与D、B与C处的对应角也相等。", condition: "∠AEB = ∠CED（对顶角），且 AB ∥ DC" },
    { title: "内部", sub: "平行线截三角形", info: "小三角形PTS位于大三角形PRQ内，并共用角P。因为TS平行于RQ，对应角相等，所以PTS与PRQ相似。", condition: "角P相等且 TS ∥ RQ → 满足AA条件" },
    { title: "直角与高", sub: "三个相似三角形", info: "在C处为直角的直角三角形ACB中，高CD将其分成三角形ADC和CDB。它们都与原三角形共享一个角，因此三个三角形相似。", condition: "△ADC ∼ △CDB ∼ △ACB（直角与角）" },
    { title: "共用角", sub: "同一点处的公共角", info: "两个三角形共用角P。弧线和相同标记表明角T与角Q也相等。由于TS不平行于RQ，PTS与PQR相似是因为两组角相等，而不是因为平行线。", condition: "角P相等且 ∠PTS = ∠PQR → 满足AA条件" },
  ],
  sectionPart: "部分",
  conditionLabel: "✅ 满足的条件：",
  examplesHeader: "📝 例题 — 相似三角形",
  example3Question: "如图，D在AC上，E在BC上。已知 AD = 12 cm、DC = 8 cm、DE = 6 cm、EC = 10 cm。弧线表示 ∠ABC = ∠CDE，C处的角也相等。求 x（BE的长度）和 y（AB的长度）。",
  example3Reason: "弧线标记表示 ∠CDE = ∠ABC。C处的角也相等，即 ∠DCE = ∠BCA。因此，根据AA条件，△DEC ∼ △BAC，对应顶点为 D ↔ B、E ↔ A、C ↔ C。",
  redrawTip: "💡 技巧：按相同方向重新画图",
  redrawExplanation: "为了清楚看出三角形的方向，按题目中的样子重新画出△ABC。在右侧添加一个较小的相同三角形，并标记D、E、C。这样对应顶点就处于相同位置。",
  pointPairs: "解题时仍使用原图中的对应顶点：",
  triangleOrder: "三角形名称的顶点顺序必须与对应关系一致：",
  findAC: "求 AC：",
  findY: "求 y = AB：",
  findX: "求 x = BE：",
  example3Result: "x = BE = 6 cm，y = AB = 12 cm。",
  back: "← 返回相似与全等",
  svgSimilarAngles: "对应角相等",
  svgInsideTitle: "△PTS位于△PRQ内",
  svgInsideCaption: "小三角形△PTS位于△PRQ内",
  takeaway: "🎯 要点摘要",
  medium: "中等",
  example: (n: number) => `例题 ${n}`,
  illustration: "📐 示意图：",
  solution: "解答：",
  step: (n: number) => `步骤 ${n}：`,

};
const ru: T = {
  introRule: "Два треугольника подобны, если выполняется одно из условий:",
  introAA: "Соответствующие углы равны",
  introSSS: "Соответствующие стороны пропорциональны",
  introSAS: "Две пары сторон пропорциональны, а угол между ними равен",
  aaHeader: "📘 Раздел 1: Признаки подобия треугольников",
  aaCriterion: "Признак УУ (угол-угол):",
  aaExplanation: "Если две пары соответствующих углов двух треугольников равны, то равны и третьи углы, поскольку сумма углов треугольника равна 180°. Значит, треугольники подобны.",
  sssCriterion: "Признак ССС (сторона-сторона-сторона):",
  sasCriterion: "Признак СУС (сторона-угол-сторона):",
  positionsHeader: "🔷 Раздел 2: Расположение подобных треугольников",
  positionsIntro: "Подобные треугольники могут располагаться по-разному. Даже если они выглядят неодинаково, признаки подобия сохраняются; обратите внимание на дуги одного цвета у соответствующих углов.",
  positionCaption: "△ADE внутри △ABC (DE ∥ BC)",
  positions: [
    { title: "Раздельно", sub: "Два отдельных треугольника", info: "Треугольники расположены отдельно и не соприкасаются. Одинаковые цветные дуги отмечают равные соответствующие углы. Такое расположение часто встречается в задачах.", condition: "УУУ — равны все три пары углов" },
    { title: "Вертикальные углы", sub: "Используем вертикальные углы", info: "Треугольники пересекаются в точке E. Углы AEB и CED равны как вертикальные. Если AB параллельна DC, то соответствующие углы при A и D, а также B и C тоже равны.", condition: "∠AEB = ∠CED (вертикальные углы) и AB ∥ DC" },
    { title: "Внутри", sub: "Параллельная прямая пересекает треугольник", info: "Малый треугольник PTS находится внутри большого PRQ и имеет общий угол P. Так как TS параллельна RQ, соответствующие углы равны, поэтому PTS подобен PRQ.", condition: "Угол P общий и TS ∥ RQ → признак УУ" },
    { title: "Прямой угол и высота", sub: "Три подобных треугольника", info: "В прямоугольном треугольнике ACB с прямым углом при C высота CD образует треугольники ADC и CDB. Все три треугольника подобны, поскольку каждый имеет общий угол с исходным треугольником.", condition: "△ADC ∼ △CDB ∼ △ACB (прямой угол и угол)" },
    { title: "Общий угол", sub: "Общий угол в одной точке", info: "Треугольники имеют общий угол P. Дуги и одинаковые отметки показывают, что углы T и Q также равны. Поскольку TS не параллельна RQ, подобие PTS и PQR следует из равенства двух пар углов, а не из параллельности прямых.", condition: "Угол P общий и ∠PTS = ∠PQR → признак УУ" },
  ],
  sectionPart: "Часть",
  conditionLabel: "✅ Выполненный признак:",
  examplesHeader: "📝 Примеры — Подобные треугольники",
  example3Question: "На рисунке D лежит на AC, а E — на BC. Дано AD = 12 см, DC = 8 см, DE = 6 см и EC = 10 см. Дуги показывают, что ∠ABC = ∠CDE, а углы при C равны. Найдите x (длину BE) и y (длину AB).",
  example3Reason: "По дугам ∠CDE = ∠ABC. Углы при C также равны: ∠DCE = ∠BCA. Поэтому по признаку УУ △DEC ∼ △BAC, соответствуют вершины D ↔ B, E ↔ A и C ↔ C.",
  redrawTip: "💡 Приём: перерисуйте треугольники в одинаковом положении",
  redrawExplanation: "Чтобы лучше увидеть ориентацию, перерисуйте △ABC так же, как в условии. Справа добавьте такой же, но меньший треугольник и обозначьте вершины D, E и C. Тогда соответствующие вершины окажутся в одинаковых положениях.",
  pointPairs: "В решении сохраняется соответствие вершин исходного рисунка:",
  triangleOrder: "Вершины в обозначении треугольника записывают в порядке соответствия:",
  findAC: "Найти AC:",
  findY: "Найти y = AB:",
  findX: "Найти x = BE:",
  example3Result: "x = BE = 6 см, y = AB = 12 см.",
  back: "← Назад к теме «Подобие и конгруэнтность»",
  svgSimilarAngles: "Соответствующие углы равны",
  svgInsideTitle: "△PTS внутри △PRQ",
  svgInsideCaption: "Малый треугольник △PTS находится внутри △PRQ",
  takeaway: "🎯 Кратко о главном",
  medium: "СРЕДНИЙ",
  example: (n: number) => `Пример ${n}`,
  illustration: "📐 РИСУНОК:",
  solution: "РЕШЕНИЕ:",
  step: (n: number) => `Шаг ${n}:`,

};
const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;

const DiagramSegitigaSebangun = ({ t }: { t: T }) => (
  <svg viewBox="0 0 340 175" className="w-full max-w-sm mx-auto">
    {/* Triangle 1 */}
    <polygon points="20,150 120,150 70,60" fill="#3b82f6" fillOpacity="0.3" stroke="#60a5fa" strokeWidth="2" />
    <text x="70" y="167" textAnchor="middle" fontSize="9" fill="#93c5fd" fontWeight="bold">△ABC</text>
    <text x="9"  y="151" fontSize="8" fill="#93c5fd">A</text>
    <text x="122" y="151" fontSize="8" fill="#93c5fd">B</text>
    <text x="66"  y="56"  fontSize="8" fill="#93c5fd">C</text>
    {/* Arcs triangle 1 — proper SVG arcs */}
    <path d="M 30 150 A 10 10 0 0 1 24.9 141.3" fill="none" stroke="#f97316" strokeWidth="1.5"/>
    <path d="M 110 150 A 10 10 0 0 0 115.2 141.3" fill="none" stroke="#22c55e" strokeWidth="1.5"/>
    <path d="M 65.2 68.7 A 10 10 0 0 1 74.9 68.7" fill="none" stroke="#a855f7" strokeWidth="1.5"/>
    {/* Triangle 2 */}
    <polygon points="165,155 305,155 235,35" fill="#22c55e" fillOpacity="0.2" stroke="#4ade80" strokeWidth="2" />
    <text x="235" y="170" textAnchor="middle" fontSize="9" fill="#86efac" fontWeight="bold">△PQR</text>
    <text x="155" y="156" fontSize="8" fill="#86efac">P</text>
    <text x="307" y="156" fontSize="8" fill="#86efac">Q</text>
    <text x="231" y="30"  fontSize="8" fill="#86efac">R</text>
    {/* Arcs triangle 2 — proper SVG arcs */}
    <path d="M 179 155 A 14 14 0 0 1 172.0 142.9" fill="none" stroke="#f97316" strokeWidth="1.5"/>
    <path d="M 291 155 A 14 14 0 0 0 298.0 142.9" fill="none" stroke="#22c55e" strokeWidth="1.5"/>
    <path d="M 228.0 47.1 A 14 14 0 0 1 242.0 47.1" fill="none" stroke="#a855f7" strokeWidth="1.5"/>
    {/* Tilde */}
    <text x="135" y="105" fontSize="16" fill="#facc15">~</text>
    {/* Labels */}
    <text x="170" y="15" fontSize="9" fill="#fde68a" fontWeight="bold">{t.svgSimilarAngles}</text>
    <text x="30"  y="141" fontSize="7" fill="#f97316">∠A</text>
    <text x="98"  y="141" fontSize="7" fill="#22c55e">∠B</text>
    <text x="58"  y="81"  fontSize="7" fill="#a855f7">∠C</text>
    <text x="176" y="145" fontSize="7" fill="#f97316">∠P</text>
    <text x="280" y="145" fontSize="7" fill="#22c55e">∠Q</text>
    <text x="228" y="64"  fontSize="7" fill="#a855f7">∠R</text>
  </svg>
);

const DiagramGarisSejajar = () => (
  <svg viewBox="0 0 300 220" className="w-full max-w-lg mx-auto">
    {/* Main triangle */}
    <polygon points="150,22 28,192 272,192" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
    <text x="150" y="14" textAnchor="middle" fontSize="14" fill="#93c5fd" fontWeight="bold">A</text>
    <text x="14"  y="207" fontSize="14" fill="#93c5fd" fontWeight="bold">B</text>
    <text x="275" y="207" fontSize="14" fill="#93c5fd" fontWeight="bold">C</text>
    {/* Parallel line XY */}
    <line x1="82" y1="122" x2="216" y2="122" stroke="#facc15" strokeWidth="2.5" />
    <text x="64"  y="127" fontSize="13" fill="#fde68a" fontWeight="bold">X</text>
    <text x="220" y="127" fontSize="13" fill="#fde68a" fontWeight="bold">Y</text>
    {/* Parallel markers — XY (1 tick) */}
    <line x1="145" y1="116" x2="145" y2="128" stroke="#facc15" strokeWidth="2" />
    {/* Parallel markers — BC (2 ticks) */}
    <line x1="143" y1="185" x2="143" y2="199" stroke="#facc15" strokeWidth="2" />
    <line x1="152" y1="185" x2="152" y2="199" stroke="#facc15" strokeWidth="2" />
    {/* Labels on sides */}
    <text x="94"  y="76"  fontSize="12" fill="#c084fc" fontWeight="bold">AX</text>
    <text x="188" y="76"  fontSize="12" fill="#4ade80" fontWeight="bold">AY</text>
    <text x="40"  y="160" fontSize="12" fill="#c084fc" fontWeight="bold">XB</text>
    <text x="240" y="160" fontSize="12" fill="#4ade80" fontWeight="bold">YC</text>
    {/* Proportional label box */}
    <rect x="48" y="4" width="204" height="18" rx="4" fill="#1e293b" />
    <text x="150" y="17" textAnchor="middle" fontSize="10.5" fill="#fde68a" fontWeight="bold">XY // BC  →  AX/XB = AY/YC</text>
    {/* Dotted triangle △AXY */}
    <polygon points="150,22 82,122 216,122" fill="#facc15" fillOpacity="0.10" stroke="#facc15" strokeWidth="1.5" strokeDasharray="5,3" />
  </svg>
);

const DiagramContoh3 = () => {
  // Oblique triangle: B top-center, A bottom-left, C bottom-right
  // AD=12, DC=8, AC=20. DE=6, EC=10, BE=6(x), AB=12(y)
  const A = { x: 28,  y: 195 };
  const B = { x: 105, y: 18  };
  const C = { x: 308, y: 195 };
  // D on AC: AD/AC = 12/20 = 0.6
  const D = { x: Math.round(28 + 0.6 * 280), y: 195 }; // x=196
  // E on BC: BE/BC = 6/16 = 0.375
  const tE = 0.375;
  const E = { x: Math.round(105 + tE * (308 - 105)), y: Math.round(18 + tE * (195 - 18)) }; // ≈(181,84)

  // Arc helper (inline, same logic as ap)
  const arc = (cx:number,cy:number,p1x:number,p1y:number,p2x:number,p2y:number,r:number) => {
    const d1x=p1x-cx,d1y=p1y-cy,l1=Math.sqrt(d1x*d1x+d1y*d1y);
    const d2x=p2x-cx,d2y=p2y-cy,l2=Math.sqrt(d2x*d2x+d2y*d2y);
    const u1x=d1x/l1,u1y=d1y/l1,u2x=d2x/l2,u2y=d2y/l2;
    const sw=(u1x*u2y-u1y*u2x)>0?1:0;
    return `M ${(cx+r*u1x).toFixed(1)} ${(cy+r*u1y).toFixed(1)} A ${r} ${r} 0 0 ${sw} ${(cx+r*u2x).toFixed(1)} ${(cy+r*u2y).toFixed(1)}`;
  };

  return (
    <svg viewBox="0 0 340 220" className="w-full max-w-sm mx-auto">
      {/* △DEC shaded */}
      <polygon points={`${D.x},${D.y} ${E.x},${E.y} ${C.x},${C.y}`} fill="#facc15" fillOpacity="0.14" stroke="#facc15" strokeWidth="1.5" strokeDasharray="5,3"/>
      {/* △ABC main */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#3b82f6" fillOpacity="0.12" stroke="#60a5fa" strokeWidth="2.5"/>
      {/* DE segment (green vertical) */}
      <line x1={D.x} y1={D.y} x2={E.x} y2={E.y} stroke="#4ade80" strokeWidth="2.2"/>
      {/* Equal arc marks at ∠B and ∠CDE — same color, same radius */}
      <path d={arc(B.x,B.y, A.x,A.y, C.x,C.y, 22)} fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round"/>
      <path d={arc(D.x,D.y, C.x,C.y, E.x,E.y, 22)} fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round"/>

      {/* Vertex labels */}
      <text x={A.x-13} y={A.y+12} fontSize="13" fill="#93c5fd" fontWeight="bold">A</text>
      <text x={B.x-4}  y={B.y-6}  fontSize="13" fill="#93c5fd" fontWeight="bold">B</text>
      <text x={C.x+4}  y={C.y+12} fontSize="13" fill="#93c5fd" fontWeight="bold">C</text>
      <text x={D.x+3}  y={D.y+14} fontSize="13" fill="#fde68a" fontWeight="bold">D</text>
      <text x={E.x+5}  y={E.y+5}  fontSize="13" fill="#4ade80" fontWeight="bold">E</text>

      {/* Side labels */}
      <text x="50"  y="115" fontSize="12" fill="#c084fc" fontWeight="bold">y</text>
      <text x="100" y="210" fontSize="11" fill="#f97316" fontWeight="bold">12 cm</text>
      <text x="235" y="210" fontSize="11" fill="#f97316" fontWeight="bold">8 cm</text>
      <text x={D.x-8} y={(D.y+E.y)/2+5} textAnchor="end" fontSize="11" fill="#4ade80" fontWeight="bold">6 cm</text>
      <text x={(E.x+C.x)/2+8} y={(E.y+C.y)/2-5} fontSize="11" fill="#86efac" fontWeight="bold">10 cm</text>
      <text x={(B.x+E.x)/2-4} y={(B.y+E.y)/2-4} fontSize="12" fill="#fbbf24" fontWeight="bold">x</text>
    </svg>
  );
};

const DiagramTrikArahSama = () => {
  const A = { x: 28, y: 195 };
  const B = { x: 105, y: 18 };
  const C = { x: 308, y: 195 };
  // The smaller triangle on the right keeps the same shape and direction:
  // D ↔ B, E ↔ A, and C ↔ C.
  const D = { x: 470, y: 70 };
  const E = { x: 428, y: 167 };
  const Ckecil = { x: 582, y: 167 };

  const arc = (cx:number,cy:number,p1x:number,p1y:number,p2x:number,p2y:number,r:number) => {
    const d1x=p1x-cx,d1y=p1y-cy,l1=Math.sqrt(d1x*d1x+d1y*d1y);
    const d2x=p2x-cx,d2y=p2y-cy,l2=Math.sqrt(d2x*d2x+d2y*d2y);
    const u1x=d1x/l1,u1y=d1y/l1,u2x=d2x/l2,u2y=d2y/l2;
    const sw=(u1x*u2y-u1y*u2x)>0?1:0;
    return `M ${(cx+r*u1x).toFixed(1)} ${(cy+r*u1y).toFixed(1)} A ${r} ${r} 0 0 ${sw} ${(cx+r*u2x).toFixed(1)} ${(cy+r*u2y).toFixed(1)}`;
  };

  return (
    <svg viewBox="0 0 620 220" className="w-full max-w-2xl mx-auto">
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="#3b82f6"
        fillOpacity="0.12"
        stroke="#60a5fa"
        strokeWidth="2.5"
      />
      <path d={arc(B.x,B.y, A.x,A.y, C.x,C.y, 22)} fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round"/>
      <text x={A.x-13} y={A.y+12} fontSize="13" fill="#93c5fd" fontWeight="bold">A</text>
      <text x={B.x-4} y={B.y-6} fontSize="13" fill="#93c5fd" fontWeight="bold">B</text>
      <text x={C.x+4} y={C.y+12} fontSize="13" fill="#93c5fd" fontWeight="bold">C</text>
      <text x="168" y="204" textAnchor="middle" fontSize="10" fill="#93c5fd" fontWeight="bold">AC = 20 cm</text>
      <text x="168" y="218" textAnchor="middle" fontSize="10" fill="#93c5fd">△ABC</text>

      <polygon
        points={`${D.x},${D.y} ${E.x},${E.y} ${Ckecil.x},${Ckecil.y}`}
        fill="#facc15"
        fillOpacity="0.16"
        stroke="#fbbf24"
        strokeWidth="2"
      />
      <path d={arc(D.x,D.y, E.x,E.y, Ckecil.x,Ckecil.y, 13)} fill="none" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round"/>
      <text x={D.x} y={D.y-7} textAnchor="middle" fontSize="12" fill="#fde68a" fontWeight="bold">D</text>
      <text x={E.x-10} y={E.y+13} fontSize="12" fill="#fde68a" fontWeight="bold">E</text>
      <text x={Ckecil.x+5} y={Ckecil.y+13} fontSize="12" fill="#fde68a" fontWeight="bold">C</text>
      <text x="408" y="120" fontSize="10" fill="#fde68a" fontWeight="bold">DE = 6 cm</text>
      <text x="505" y="179" textAnchor="middle" fontSize="10" fill="#fde68a" fontWeight="bold">EC = 10 cm</text>
      <text x="538" y="116" fontSize="10" fill="#fde68a" fontWeight="bold">DC = 8 cm</text>
      <text x="505" y="196" textAnchor="middle" fontSize="10" fill="#fde68a">△CDE</text>
    </svg>
  );
};

/* Tick mark helper: draws a cross (×) at midpoint of segment for equal-length marking */
const CrossTick = ({ x1,y1,x2,y2,color="white",offset=0 }:{x1:number,y1:number,x2:number,y2:number,color?:string,offset?:number}) => {
  const mx=(x1+x2)/2, my=(y1+y2)/2;
  const dx=x2-x1, dy=y2-y1, len=Math.sqrt(dx*dx+dy*dy);
  const ux=dx/len, uy=dy/len, px=-uy, py=ux; // perpendicular
  const s=5;
  // shift along segment by offset
  const cx=mx+ux*offset, cy=my+uy*offset;
  return (
    <g>
      <line x1={cx-ux*s} y1={cy-uy*s} x2={cx+ux*s} y2={cy+uy*s} stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1={cx-px*s} y1={cy-py*s} x2={cx+px*s} y2={cy+py*s} stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </g>
  );
};

/* Double hash mark: two parallel ticks perpendicular to segment */
const HashTick = ({ x1,y1,x2,y2,color="white" }:{x1:number,y1:number,x2:number,y2:number,color?:string}) => {
  const mx=(x1+x2)/2, my=(y1+y2)/2;
  const dx=x2-x1, dy=y2-y1, len=Math.sqrt(dx*dx+dy*dy);
  const ux=dx/len, uy=dy/len, px=-uy, py=ux;
  const s=5, gap=3.5;
  return (
    <g>
      <line x1={mx-px*s-ux*gap} y1={my-py*s-uy*gap} x2={mx+px*s-ux*gap} y2={my+py*s-uy*gap} stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1={mx-px*s+ux*gap} y1={my-py*s+uy*gap} x2={mx+px*s+ux*gap} y2={my+py*s+uy*gap} stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </g>
  );
};

/* Chevron arrow (→) along a horizontal segment, pointing right, at centre */
const ArrowRight = ({ cx,cy,color="#fbbf24" }:{cx:number,cy:number,color?:string}) => (
  <path d={`M ${cx-7},${cy-5} L ${cx+7},${cy} L ${cx-7},${cy+5}`} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>
);

/* ── shared geometry helpers ─────────────────────────────── */
const ap = (cx:number,cy:number,p1x:number,p1y:number,p2x:number,p2y:number,r:number) => {
  const d1x=p1x-cx,d1y=p1y-cy,l1=Math.sqrt(d1x*d1x+d1y*d1y);
  const d2x=p2x-cx,d2y=p2y-cy,l2=Math.sqrt(d2x*d2x+d2y*d2y);
  const u1x=d1x/l1,u1y=d1y/l1,u2x=d2x/l2,u2y=d2y/l2;
  const sw=(u1x*u2y-u1y*u2x)>0?1:0;
  return `M ${(cx+r*u1x).toFixed(1)} ${(cy+r*u1y).toFixed(1)} A ${r} ${r} 0 0 ${sw} ${(cx+r*u2x).toFixed(1)} ${(cy+r*u2y).toFixed(1)}`;
};
const ra = (cx:number,cy:number,p1x:number,p1y:number,p2x:number,p2y:number,s=7) => {
  const d1x=p1x-cx,d1y=p1y-cy,l1=Math.sqrt(d1x*d1x+d1y*d1y);
  const d2x=p2x-cx,d2y=p2y-cy,l2=Math.sqrt(d2x*d2x+d2y*d2y);
  const u1x=d1x/l1*s,u1y=d1y/l1*s,u2x=d2x/l2*s,u2y=d2y/l2*s;
  return `M ${(cx+u1x).toFixed(1)} ${(cy+u1y).toFixed(1)} L ${(cx+u1x+u2x).toFixed(1)} ${(cy+u1y+u2y).toFixed(1)} L ${(cx+u2x).toFixed(1)} ${(cy+u2y).toFixed(1)}`;
};

/* ── Diagram 1 – Terpisah ───────────────────────────────── */
const DiagTerpisah = () => {
  // T1: A=(37,59) B=(12,127) C=(76,127)
  const [A1,B1,C1] = [{x:37,y:59},{x:12,y:127},{x:76,y:127}];
  // T2: P=(153,32) Q=(118,127) R=(208,127) — alas QR sejajar dengan BC
  const [A2,B2,C2] = [{x:153,y:32},{x:118,y:127},{x:208,y:127}];
  return (
    <svg viewBox="0 0 225 165" className="w-full rounded-lg bg-slate-950/50">
      {/* T1 */}
      <polygon points={`${B1.x},${B1.y} ${C1.x},${C1.y} ${A1.x},${A1.y}`} fill="#7dd3fc" fillOpacity=".40" stroke="#60a5fa" strokeWidth="1.8"/>
      <path d={ap(A1.x,A1.y,B1.x,B1.y,C1.x,C1.y,9)}  fill="none" stroke="#a855f7" strokeWidth="1.5"/>
      <path d={ap(B1.x,B1.y,C1.x,C1.y,A1.x,A1.y,12)} fill="none" stroke="#f97316" strokeWidth="1.5"/>
      <path d={ap(C1.x,C1.y,B1.x,B1.y,A1.x,A1.y,10)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      {/* tanda sudut T1: 1 garis=∠A, 2 garis=∠B, 3 garis=∠C */}
      {/* ∠A — 1 tanda (ungu), tengah busur ≈ (38, 68), tegak lurus (-0.995, 0.102) */}
      <line x1="39.5" y1="67.9" x2="36.5" y2="68.2" stroke="#a855f7" strokeWidth="1.4" strokeLinecap="round"/>
      {/* ∠B — 2 tanda (oranye), tengah busur ≈ (21.5, 119.7), tegak lurus (0.605, 0.792) */}
      <line x1="19.8" y1="119.1" x2="21.6" y2="121.5" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="21.4" y1="117.9" x2="23.2" y2="120.3" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round"/>
      {/* ∠C — 3 tanda (hijau), tengah busur ≈ (67.6, 121.5), tegak lurus (0.551, -0.835) */}
      <line x1="68.1" y1="123.6" x2="69.7" y2="121.1" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="66.8" y1="122.8" x2="68.4" y2="120.3" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="65.5" y1="122.0" x2="67.1" y2="119.5" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>

      <text x={A1.x-4} y={A1.y-5}  fontSize="8" fill="#c4b5fd" fontWeight="bold">A</text>
      <text x={B1.x-9} y={B1.y+9}  fontSize="8" fill="#93c5fd" fontWeight="bold">B</text>
      <text x={C1.x+2} y={C1.y+9}  fontSize="8" fill="#93c5fd" fontWeight="bold">C</text>
      <text x={(B1.x+C1.x)/2-7} y={B1.y+20} fontSize="7.5" fill="#93c5fd">△ABC</text>

      {/* T2 */}
      <polygon points={`${B2.x},${B2.y} ${C2.x},${C2.y} ${A2.x},${A2.y}`} fill="#86efac" fillOpacity=".38" stroke="#4ade80" strokeWidth="1.8"/>
      <path d={ap(A2.x,A2.y,B2.x,B2.y,C2.x,C2.y,10)} fill="none" stroke="#a855f7" strokeWidth="1.5"/>
      <path d={ap(B2.x,B2.y,C2.x,C2.y,A2.x,A2.y,13)} fill="none" stroke="#f97316" strokeWidth="1.5"/>
      <path d={ap(C2.x,C2.y,B2.x,B2.y,A2.x,A2.y,11)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      {/* tanda sudut T2: 1 garis=∠P, 2 garis=∠Q, 3 garis=∠R */}
      {/* ∠P — 1 tanda (ungu), tengah busur ≈ (154, 42), tegak lurus (-0.995, 0.105) */}
      <line x1="155.5" y1="41.8" x2="152.5" y2="42.2" stroke="#a855f7" strokeWidth="1.4" strokeLinecap="round"/>
      {/* ∠Q — 2 tanda (oranye), tengah busur ≈ (128.4, 119.1), tegak lurus (0.606, 0.797) */}
      <line x1="126.7" y1="118.5" x2="128.5" y2="120.9" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="128.3" y1="117.3" x2="130.1" y2="119.7" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round"/>
      {/* ∠R — 3 tanda (hijau), tengah busur ≈ (198.8, 120.9), tegak lurus (0.549, -0.838) */}
      <line x1="199.3" y1="123.0" x2="200.9" y2="120.4" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="198.0" y1="122.2" x2="199.6" y2="119.6" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="196.7" y1="121.4" x2="198.3" y2="118.8" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>

      <text x={A2.x-4} y={A2.y-5}  fontSize="8" fill="#c4b5fd" fontWeight="bold">P</text>
      <text x={B2.x-9} y={B2.y+9}  fontSize="8" fill="#86efac" fontWeight="bold">Q</text>
      <text x={C2.x+2} y={C2.y+9}  fontSize="8" fill="#86efac" fontWeight="bold">R</text>
      <text x={(B2.x+C2.x)/2-7} y={B2.y+20} fontSize="7.5" fill="#86efac">△PQR</text>

    </svg>
  );
};

/* ── Diagram 2 – Bertolak Belakang (Kupu-kupu) ──────────── */
const DiagBertolakBelakang = () => {
  // Lines A→C and B→D cross at E
  const [A,B,D,C,E] = [{x:50,y:22},{x:190,y:22},{x:90,y:140},{x:170,y:140},{x:126,y:97}];
  return (
    <svg viewBox="0 0 248 158" className="w-full rounded-lg bg-slate-950/50">
      {/* guide lines */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#334155" strokeWidth="1" strokeDasharray="3,3"/>
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#334155" strokeWidth="1" strokeDasharray="3,3"/>
      {/* T1 △ABE */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${E.x},${E.y}`} fill="#7dd3fc" fillOpacity=".40" stroke="#60a5fa" strokeWidth="1.8"/>
      {/* T2 △DCE */}
      <polygon points={`${D.x},${D.y} ${C.x},${C.y} ${E.x},${E.y}`} fill="#86efac" fillOpacity=".38" stroke="#4ade80" strokeWidth="1.8"/>
      {/* angle marks – A↔C orange (1 tanda = sama besar) */}
      <path d={ap(A.x,A.y,B.x,B.y,E.x,E.y,13)} fill="none" stroke="#f97316" strokeWidth="1.5"/>
      <path d={ap(C.x,C.y,D.x,D.y,E.x,E.y,13)} fill="none" stroke="#f97316" strokeWidth="1.5"/>
      {/* tanda sudut ∠A = ∠C — 1 tick (oranye) */}
      {/* ∠A: tengah busur ≈ (62.0, 26.9), tegak lurus (-0.379, 0.925) */}
      <line x1="61.4" y1="28.3" x2="62.6" y2="25.5" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round"/>
      {/* ∠C: tengah busur ≈ (158.0, 135.1), tegak lurus (0.378, -0.926) */}
      <line x1="158.6" y1="133.7" x2="157.4" y2="136.5" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round"/>
      {/* B↔D green (2 tanda = sama besar) */}
      <path d={ap(B.x,B.y,A.x,A.y,E.x,E.y,13)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      <path d={ap(D.x,D.y,C.x,C.y,E.x,E.y,13)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      {/* tanda sudut ∠B = ∠D — 2 ticks (hijau) */}
      {/* ∠B: tengah busur ≈ (178.2, 27.4), tegak lurus (-0.419, -0.908) */}
      <line x1="176.5" y1="26.5" x2="177.7" y2="29.3" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="178.7" y1="25.5" x2="179.9" y2="28.3" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>
      {/* ∠D: tengah busur ≈ (101.8, 134.5), tegak lurus (0.423, 0.906) */}
      <line x1="103.5" y1="135.4" x2="102.3" y2="132.6" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="101.3" y1="136.4" x2="100.1" y2="133.6" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>
      {/* E vertical angles purple – two radii */}
      <path d={ap(E.x,E.y,A.x,A.y,B.x,B.y,12)} fill="none" stroke="#a855f7" strokeWidth="1.5"/>
      <path d={ap(E.x,E.y,D.x,D.y,C.x,C.y,10)} fill="none" stroke="#a855f7" strokeWidth="1.5"/>
      {/* labels */}
      <text x={A.x-9} y={A.y+1}  fontSize="8.5" fill="#93c5fd" fontWeight="bold">A</text>
      <text x={B.x+3} y={B.y+1}  fontSize="8.5" fill="#93c5fd" fontWeight="bold">B</text>
      <text x={E.x+4} y={E.y+4}  fontSize="8.5" fill="#fde68a" fontWeight="bold">E</text>
      <text x={D.x-9} y={D.y+11} fontSize="8.5" fill="#86efac" fontWeight="bold">D</text>
      <text x={C.x+3} y={C.y+11} fontSize="8.5" fill="#86efac" fontWeight="bold">C</text>
      {/* tanda panah sejajar — AB (y=22) dan DC (y=140), keduanya mengarah ke kanan */}
      <path d="M 115,18 L 121,22 L 115,26" fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
      <path d="M 125,136 L 131,140 L 125,144" fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
      <text x="90" y="10" fontSize="7" fill="#fbbf24">AB // DC</text>
      <text x={(A.x+E.x+B.x)/3-10} y="76" fontSize="7.5" fill="#93c5fd">△ABE</text>
      <text x={(D.x+E.x+C.x)/3-10} y="130" fontSize="7.5" fill="#86efac">△DCE</text>
    </svg>
  );
};

/* ── Diagram 3 – Di Dalam / Garis Sejajar ───────────────── */
const DiagDiDalam = () => {
  const [A,B,C,D,E] = [{x:128,y:12},{x:15,y:155},{x:241,y:155},{x:62,y:95},{x:194,y:95}];
  return (
    <svg viewBox="0 0 265 170" style={{ height: 120 }} className="mx-auto w-full rounded-lg bg-slate-950/50 object-contain">
      {/* big △ABC */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#7dd3fc" fillOpacity=".35" stroke="#60a5fa" strokeWidth="1.8"/>
      {/* small △ADE shaded */}
      <polygon points={`${A.x},${A.y} ${D.x},${D.y} ${E.x},${E.y}`} fill="#22c55e" fillOpacity=".40" stroke="#4ade80" strokeWidth="1.8"/>
      {/* DE parallel arrows – chevron pointing right at midpoint of DE (128,95) */}
      <path d="M 122,92 L 127,95 L 122,98" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M 128,92 L 133,95 L 128,98" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinejoin="round"/>
      {/* BC parallel arrows – chevron pointing right at midpoint of BC (128,155) */}
      <path d="M 122,152 L 127,155 L 122,158" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M 128,152 L 133,155 L 128,158" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinejoin="round"/>
      {/* labels */}
      <text x={A.x-4} y={A.y-5}  fontSize="8.5" fill="#fde68a" fontWeight="bold">A</text>
      <text x={B.x-11} y={B.y+10} fontSize="8.5" fill="#93c5fd" fontWeight="bold">B</text>
      <text x={C.x+3}  y={C.y+10} fontSize="8.5" fill="#93c5fd" fontWeight="bold">C</text>
      <text x={D.x-11} y={D.y-3}  fontSize="8.5" fill="#4ade80" fontWeight="bold">D</text>
      <text x={E.x+3}  y={E.y-3}  fontSize="8.5" fill="#4ade80" fontWeight="bold">E</text>
      <text x="208" y="78" fontSize="7.5" fill="#4ade80" fontWeight="bold">△ADE</text>
      <text x="208" y="89" fontSize="7.5" fill="#4ade80" fontWeight="bold">~ △ABC</text>
    </svg>
  );
};

/* ── Diagram 3b – Di Dalam PTS / PRQ (sesuai gambar) ────── */
const DiagDiDalamPTS = ({ t }: { t: T }) => {
  // P=bottom-left, R=top-right, Q=bottom-right
  const P = {x:18, y:185}, R = {x:250, y:35}, Q = {x:300, y:185};
  // T on PR ~42%, S on PQ ~42%
  const T = {x:115, y:122}, S = {x:136, y:185};
  return (
    <svg viewBox="0 0 325 208" style={{ height: 120 }} className="mx-auto w-full rounded-lg bg-slate-950/50 object-contain">
      {/* judul */}
      <text x="162" y="13" textAnchor="middle" fontSize="8.5" fill="#fde68a" fontWeight="bold">{t.svgInsideTitle}</text>
      {/* segitiga besar PRQ — cyan */}
      <polygon points={`${P.x},${P.y} ${R.x},${R.y} ${Q.x},${Q.y}`} fill="#06b6d4" fillOpacity=".12" stroke="#06b6d4" strokeWidth="2"/>
      {/* segitiga kecil PTS — magenta */}
      <polygon points={`${P.x},${P.y} ${T.x},${T.y} ${S.x},${S.y}`} fill="#d946ef" fillOpacity=".30" stroke="#d946ef" strokeWidth="2"/>

      {/* sudut P bersama — oranye, dua busur */}
      <path d={ap(P.x,P.y,R.x,R.y,Q.x,Q.y,22)} fill="none" stroke="#f97316" strokeWidth="1.5"/>
      <path d={ap(P.x,P.y,T.x,T.y,S.x,S.y,13)} fill="none" stroke="#f97316" strokeWidth="1.5"/>

      {/* ∠R = ∠T — hijau */}
      <path d={ap(R.x,R.y,P.x,P.y,Q.x,Q.y,18)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      <path d={ap(T.x,T.y,P.x,P.y,S.x,S.y,13)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      {/* tanda 1 garis pada ∠R dan ∠T */}
      <line x1="242.3" y1="51.4" x2="245.7" y2="52.6" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="109.3" y1="133.8" x2="112.1" y2="134.8" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/>

      {/* ∠Q = ∠S — cyan */}
      <path d={ap(Q.x,Q.y,R.x,R.y,P.x,P.y,18)} fill="none" stroke="#06b6d4" strokeWidth="1.5"/>
      <path d={ap(S.x,S.y,T.x,T.y,P.x,P.y,13)} fill="none" stroke="#06b6d4" strokeWidth="1.5"/>

      {/* tanda panah sejajar TS // RQ — oranye diagonal */}
      {/* pada TS: midpoint ≈ (125.5, 153.5), arah (0.316, 0.949) */}
      <path d="M 120.8,151.9 L 126.8,157.3 L 128.3,149.4" fill="none" stroke="#f97316" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
      {/* pada RQ: midpoint ≈ (275, 110), arah (0.316, 0.949) */}
      <path d="M 270.3,108.4 L 276.3,113.8 L 277.8,105.9" fill="none" stroke="#f97316" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>

      {/* label titik */}
      <text x={P.x-14} y={P.y+4}  fontSize="10" fill="#fde68a" fontWeight="bold">P</text>
      <text x={R.x+5}  y={R.y+4}  fontSize="10" fill="#93c5fd" fontWeight="bold">R</text>
      <text x={Q.x+4}  y={Q.y+5}  fontSize="10" fill="#93c5fd" fontWeight="bold">Q</text>
      <text x={T.x-4}  y={T.y-7}  fontSize="9"  fill="#f0abfc" fontWeight="bold">T</text>
      <text x={S.x-4}  y={S.y+13} fontSize="9"  fill="#f0abfc" fontWeight="bold">S</text>
      {/* keterangan */}
      <text x="10" y="27" fontSize="7.5" fill="#d946ef" fontWeight="bold">TS // RQ →</text>
      <text x="10" y="38" fontSize="7.5" fill="#d946ef" fontWeight="bold">△PTS ~ △PRQ</text>
    </svg>
  );
};

/* ── Diagram 4 – Siku-siku & Altitude ───────────────────── */
const DiagSikuTinggi = () => {
  const [A,B,C,D] = [{x:15,y:140},{x:230,y:140},{x:70,y:46},{x:70,y:140}];
  return (
    <svg viewBox="0 0 252 158" className="w-full rounded-lg bg-slate-950/50">
      {/* △ACB full */}
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}`} fill="#7dd3fc" fillOpacity=".30" stroke="#60a5fa" strokeWidth="1.8"/>
      {/* altitude line */}
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4,3"/>
      {/* △ADC shaded */}
      <polygon points={`${A.x},${A.y} ${D.x},${D.y} ${C.x},${C.y}`} fill="#f0abfc" fillOpacity=".42" stroke="#d946ef" strokeWidth="1.2"/>
      {/* △CDB shaded */}
      <polygon points={`${C.x},${C.y} ${D.x},${D.y} ${B.x},${B.y}`} fill="#86efac" fillOpacity=".40" stroke="#4ade80" strokeWidth="1.2"/>
      {/* right angle marks */}
      <path d={ra(D.x,D.y,A.x,A.y,C.x,C.y,7)} fill="none" stroke="var(--icon-stroke)" strokeWidth="1.2"/>
      <path d={ra(D.x,D.y,B.x,B.y,C.x,C.y,7)} fill="none" stroke="var(--icon-stroke)" strokeWidth="1.2"/>
      <path d={ra(C.x,C.y,A.x,A.y,B.x,B.y,7)} fill="none" stroke="var(--icon-stroke)" strokeWidth="1.2"/>
      {/* ∠A orange – shared in △ADC & △ACB */}
      <path d={ap(A.x,A.y,D.x,D.y,C.x,C.y,12)} fill="none" stroke="#f97316" strokeWidth="1.5"/>
      <path d={ap(A.x,A.y,D.x,D.y,C.x,C.y,16)} fill="none" stroke="#f97316" strokeWidth="1" strokeDasharray="2,2"/>
      {/* ∠B green – shared in △CDB & △ACB */}
      <path d={ap(B.x,B.y,D.x,D.y,C.x,C.y,12)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      <path d={ap(B.x,B.y,D.x,D.y,C.x,C.y,16)} fill="none" stroke="#22c55e" strokeWidth="1" strokeDasharray="2,2"/>
      {/* ∠ACD = ∠B green (at C in △ADC) */}
      <path d={ap(C.x,C.y,A.x,A.y,D.x,D.y,11)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      {/* ∠DCB = ∠A orange (at C in △CDB) */}
      <path d={ap(C.x,C.y,D.x,D.y,B.x,B.y,11)} fill="none" stroke="#f97316" strokeWidth="1.5"/>
      {/* labels */}
      <text x={A.x-10} y={A.y+11} fontSize="8.5" fill="#93c5fd" fontWeight="bold">A</text>
      <text x={B.x+3}  y={B.y+11} fontSize="8.5" fill="#93c5fd" fontWeight="bold">B</text>
      <text x={C.x-10} y={C.y-4}  fontSize="8.5" fill="#fde68a" fontWeight="bold">C</text>
      <text x={D.x+3}  y={D.y+11} fontSize="8.5" fill="#e2e8f0" fontWeight="bold">D</text>
      <text x="22"  y="120" fontSize="7.5" fill="#d946ef">△ADC</text>
      <text x="128" y="120" fontSize="7.5" fill="#4ade80">△CDB</text>
      <text x="90"  y="18"  fontSize="7.5" fill="#93c5fd">△ACB</text>
      <text x="55"  y="136" fontSize="7" fill="#fbbf24">D</text>
    </svg>
  );
};

/* ── Diagram 5 – Sudut Berimpit ─────────────────────────── */
const DiagSudutBerimpit = () => {
  // Layout matches reference: P bottom-left, Q bottom-right, R top-right
  // S on base PQ: PS=9cm, SQ=11cm   T on side PR: PT=12cm
  // Scale ≈ 9.6 px/cm, PQ = 192px
  const P = {x:18, y:148}, Q = {x:210, y:148}, R = {x:195, y:18};
  const S = {x:104, y:148};   // PS = 86px ≈ 9cm
  const T = {x:111, y:80};    // T on PR at ~52.5%, PT ≈ 12cm
  return (
    <svg viewBox="0 0 238 170" className="w-full rounded-lg bg-slate-950/50">
      {/* big △PRQ */}
      <polygon points={`${P.x},${P.y} ${R.x},${R.y} ${Q.x},${Q.y}`} fill="#7dd3fc" fillOpacity=".35" stroke="#60a5fa" strokeWidth="1.8"/>
      {/* small △PTS */}
      <polygon points={`${P.x},${P.y} ${T.x},${T.y} ${S.x},${S.y}`} fill="#22c55e" fillOpacity=".40" stroke="#4ade80" strokeWidth="1.8"/>
      {/* shared ∠P – outer arc (△PRQ) orange, inner arc (△PTS) green */}
      <path d={ap(P.x,P.y,R.x,R.y,Q.x,Q.y,22)} fill="none" stroke="#f97316" strokeWidth="1.5"/>
      <path d={ap(P.x,P.y,T.x,T.y,S.x,S.y,15)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      {/* ∠T = ∠Q – green arcs (radius pushed out so circle sits inside without overlap) */}
      <path d={ap(T.x,T.y,P.x,P.y,S.x,S.y,19)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      <path d={ap(Q.x,Q.y,R.x,R.y,P.x,P.y,17)} fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      {/* tanda sama ○ — circles at ~r=12 from vertex, inside the arcs above */}
      <circle cx="105" cy="91" r="3" fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      <circle cx="201" cy="140" r="3" fill="none" stroke="#22c55e" strokeWidth="1.5"/>
      {/* ∠S = ∠R (cyan) */}
      <path d={ap(S.x,S.y,T.x,T.y,P.x,P.y,12)} fill="none" stroke="#06b6d4" strokeWidth="1.5"/>
      <path d={ap(R.x,R.y,P.x,P.y,Q.x,Q.y,18)} fill="none" stroke="#06b6d4" strokeWidth="1.5"/>
      {/* S and T point dots */}
      <circle cx={S.x} cy={S.y} r="2.5" fill="#4ade80"/>
      <circle cx={T.x} cy={T.y} r="2.5" fill="#4ade80"/>
      {/* vertex labels */}
      <text x="3"        y={P.y+4}  fontSize="9" fill="#fde68a" fontWeight="bold">P</text>
      <text x={R.x+3}   y={R.y-3}  fontSize="9" fill="#93c5fd" fontWeight="bold">R</text>
      <text x={Q.x+3}   y={Q.y+4}  fontSize="9" fill="#93c5fd" fontWeight="bold">Q</text>
      <text x={T.x+4}   y={T.y-3}  fontSize="9" fill="#4ade80" fontWeight="bold">T</text>
      <text x={S.x-4}   y={S.y+13} fontSize="9" fill="#4ade80" fontWeight="bold">S</text>
    </svg>
  );
};

/* ── Bagian 1: Terpisah ────────────────────────────────── */
const BagianTerpisahCard = ({ t }: { t: T }) => {
  const text = t.positions[0];
  const color = '#60a5fa';

  return (
    <section
      className="mx-5 mb-4 rounded-xl border p-3 space-y-3"
      style={{
        background: `color-mix(in srgb, ${color} 7%, transparent)`,
        borderColor: `color-mix(in srgb, ${color} 30%, transparent)`,
      }}
    >
      <div className="flex items-baseline gap-2">
        <span className="font-body text-xs font-bold" style={{ color }}>{t.sectionPart} 1</span>
        <h3 className="font-body text-sm font-semibold" style={{ color }}>{text.title}</h3>
        <span className="font-body text-xs text-white/40">— {text.sub}</span>
      </div>
      <div className="mx-auto max-w-[280px]">
        <DiagTerpisah />
      </div>
    </section>
  );
};

/* ── Posisi Sebangun Section ────────────────────────────── */
const PosisiSebangunSection = ({ t }: { t: T }) => {
  const configs = t.positions.map((text, i) => [
    {
      title: text.title,
      sub: text.sub,
      color: '#60a5fa',
      bg: 'bg-blue-500/20 border-blue-500/50',
      active: 'bg-blue-500/30 border-blue-400',
      diagram: <DiagTerpisah />,
      info: text.info,
      syarat: text.condition,
    },
    {
      title: text.title,
      sub: text.sub,
      color: '#f97316',
      bg: 'bg-orange-500/20 border-orange-500/50',
      active: 'bg-orange-500/30 border-orange-400',
      diagram: <DiagBertolakBelakang />,
      info: text.info,
      syarat: text.condition,
    },
    {
      title: text.title,
      sub: text.sub,
      color: '#a855f7',
      bg: 'bg-purple-500/20 border-purple-500/50',
      active: 'bg-purple-500/30 border-purple-400',
      diagram: (
        <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
          <div className="min-w-0">
            <p className="mb-1 text-center text-[10px] leading-tight text-purple-300/70 font-body">{t.positionCaption}</p>
            <DiagDiDalam />
          </div>
          <div className="min-w-0">
            <DiagDiDalamPTS t={t} />
          </div>
        </div>
      ),
      info: text.info,
      syarat: text.condition,
    },
    {
      title: text.title,
      sub: text.sub,
      color: '#fbbf24',
      bg: 'bg-yellow-500/20 border-yellow-500/50',
      active: 'bg-yellow-500/30 border-yellow-400',
      diagram: <DiagSikuTinggi />,
      info: text.info,
      syarat: text.condition,
    },
    {
      title: text.title,
      sub: text.sub,
      color: '#e879f9',
      bg: 'bg-fuchsia-500/20 border-fuchsia-500/50',
      active: 'bg-fuchsia-500/30 border-fuchsia-400',
      diagram: <DiagSudutBerimpit />,
      info: text.info,
      syarat: text.condition,
    },
  ][i]);
  return (
    <div className="grid grid-cols-2 gap-2">
      {configs.map((cfg, i) => i === 0 ? null : (
        <section
          key={cfg.title}
          className="min-w-0 rounded-lg border p-2 space-y-2"
          style={{
            background: `color-mix(in srgb, ${cfg.color} 7%, transparent)`,
            borderColor: `color-mix(in srgb, ${cfg.color} 30%, transparent)`,
          }}
        >
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
            <span className="font-body text-[10px] font-bold" style={{ color: cfg.color }}>{t.sectionPart} {i + 1}</span>
            <h3 className="font-body text-xs font-semibold" style={{ color: cfg.color }}>{cfg.title}</h3>
          </div>
          <p className="font-body text-[10px] leading-snug text-white/40">{cfg.sub}</p>
          <div className="min-h-[92px] [&>svg]:h-[92px] [&>svg]:object-contain">
            {cfg.diagram}
          </div>
          <div className="rounded-md p-2 space-y-1" style={{ background: `color-mix(in srgb, ${cfg.color} 8%, transparent)`, border: `1px solid color-mix(in srgb, ${cfg.color} 30%, transparent)` }}>
            <p className="font-body text-[10px] leading-snug text-white/65">{cfg.info}</p>
            <p className="font-body text-[10px] leading-snug text-white/40">{t.conditionLabel} <span className="text-white/60">{cfg.syarat}</span></p>
          </div>
        </section>
      ))}
    </div>
  );
};

const SegitigaSebangunPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const Header = ({ icon, color, label }: { icon: React.ReactNode; color: string; label: string }) => (
    <div className="w-full flex items-center px-5 py-4">
      <div className="flex items-center gap-3"><span style={{ color }}>{icon}</span><span className="font-body font-semibold text-white">{label}</span></div>
    </div>
  );

  return (
    <div className="relative flex flex-col items-center kesebangunan-kekongruenan-route">
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <div className="flex flex-col gap-4 animate-slide-up">

          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <div className="px-5 py-5">
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 space-y-2">
                <p className="font-body text-sm text-cyan-200 font-semibold">{t.introRule}</p>
                <div className="font-body text-sm text-cyan-100 space-y-1">
                  <p>🔹 <strong>AA:</strong> {t.introAA}</p>
                  <p>🔹 <strong>SSS:</strong> {t.introSSS}</p>
                  <p>🔹 <strong>SAS:</strong> {t.introSAS}</p>
                </div>
              </div>
            </div>
          </div>

          {/* SYARAT AA */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header icon={<Target className="w-5 h-5" />} color="#4ade80" label={t.aaHeader} />
            <BagianTerpisahCard t={t} />
            <div className="px-5 pb-5 space-y-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-green-300">{t.takeaway}</p>
                  <div className="space-y-3 font-body text-sm text-white/80">
                    <div className="bg-slate-900/60 rounded-lg p-3">
                      <p className="text-green-300 font-semibold mb-1">{t.aaCriterion}</p>
                      <p>{t.aaExplanation}</p>
                      <BlockMath math="\angle A = \angle P,\quad \angle B = \angle Q \Rightarrow \triangle ABC \sim \triangle PQR" />
                    </div>
                    <div className="bg-slate-900/60 rounded-lg px-3 pb-3 pt-5">
                      <p className="text-blue-300 font-semibold mb-1">{t.sssCriterion}</p>
                      <BlockMath math="\frac{AB}{PQ} = \frac{BC}{QR} = \frac{CA}{RP} \Rightarrow \triangle ABC \sim \triangle PQR" />
                    </div>
                    <div className="bg-slate-900/60 rounded-lg px-3 pb-3 pt-5">
                      <p className="text-purple-300 font-semibold mb-1">{t.sasCriterion}</p>
                      <BlockMath math="\frac{AB}{PQ} = \frac{BC}{QR},\quad \angle B = \angle Q \Rightarrow \triangle ABC \sim \triangle PQR" />
                    </div>
                  </div>
                </div>
              </div>
          </div>

          {/* POSISI SEGITIGA SEBANGUN */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header icon={<Target className="w-5 h-5" />} color="#a855f7" label={t.positionsHeader} />
            <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {t.positionsIntro}
                </p>
                <PosisiSebangunSection t={t} />
              </div>
          </div>

          {/* CONTOH SOAL */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header icon={<Calculator className="w-5 h-5" />} color="#60a5fa" label={t.examplesHeader} />
            <div className="px-5 pb-5 space-y-6">
                {/* SEDANG — contoh lama digeser menjadi contoh 3 */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.medium}</span>
                    <span className="font-body font-semibold text-white">{t.example(3)}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.example3Question}
                    </p>
                  </div>
                  <div className="bg-slate-800/60 border border-slate-600/40 rounded-lg p-3">
                    <p className="font-body text-xs font-semibold text-slate-300 mb-2">{t.illustration}</p>
                      <DiagramContoh3 />
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.solution}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p>{t.example3Reason}</p>
                      <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-3 space-y-2">
                        <p className="text-purple-200 font-semibold">{t.redrawTip}</p>
                        <p>{t.redrawExplanation}</p>
                        <DiagramTrikArahSama />
                        <p>{t.pointPairs}</p>
                        <BlockMath math="DE \leftrightarrow BA,\qquad EC \leftrightarrow AC,\qquad DC \leftrightarrow BC" />
                        <p className="text-purple-200 text-xs">{t.triangleOrder} △DEC ∼ △BAC.</p>
                      </div>
                      <p><strong>{t.step(1)}</strong> {t.findAC}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="AC = AD + DC = 12 + 8 = 20\,\mathrm{cm}" />
                      </div>
                      <p><strong>{t.step(2)}</strong> {t.findY}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="\frac{DE}{BA} = \frac{EC}{AC} \Rightarrow \frac{6}{y} = \frac{10}{20} \Rightarrow y = \frac{6 \times 20}{10} = 12\,\mathrm{cm}" />
                      </div>
                      <p><strong>{t.step(3)}</strong> {t.findX}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="\frac{DC}{BC} = \frac{EC}{AC} \Rightarrow \frac{8}{BC} = \frac{10}{20} \Rightarrow BC = 16\,\mathrm{cm}" />
                        <BlockMath math="x = BE = BC - EC = 16 - 10 = 6\,\mathrm{cm}" />
                      </div>
                      <p className="text-yellow-300 font-semibold">
                        <strong>{t.example3Result}</strong>
                      </p>
                    </div>
                  </div>
                </div>

              </div>
          </div>



        </div>
      </div>
    </div>
  );
};
export default SegitigaSebangunPage;
