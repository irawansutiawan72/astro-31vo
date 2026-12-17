import type { Language } from "@/contexts/LanguageContext";
import type { ShapeKey } from "@/data/sdMengenalBentuk";

export type Grade2PlaneShapeLessonId =
  | "k2-plane-shapes"
  | "k2-plane-features"
  | "k2-plane-compose-split";

type Difficulty = "easy" | "medium" | "hard";
type Example = {
  difficulty: Difficulty;
  title: string;
  question: string;
  explanation: string;
  shape: ShapeKey;
};

type Lesson = {
  title: string;
  subtitle: string;
  highlightTerm: string;
  summary: string;
  stepsTitle: string;
  steps: string[];
  quote: string;
  visualLabel: string;
  activityTitle: string;
  activityDescription: string;
  choices: ShapeKey[];
  examples: Example[];
  playground?: {
    title: string;
    description: string;
    combineLabel: string;
    splitLabel: string;
    combinedStatus: string;
    splitStatus: string;
  };
};

type Content = {
  common: { grade2Label: string };
  lessons: Record<Grade2PlaneShapeLessonId, Lesson>;
};

const id = {
  common: { grade2Label: "KELAS 2 · GEOMETRI" },
  lessons: {
    "k2-plane-shapes": {
      title: "Mengenal Bangun Datar",
      subtitle: "Jelajahi bentuk-bentuk di sekitar kita dan temukan ciri yang membuat setiap bentuk istimewa.",
      highlightTerm: "Bangun datar",
      summary: "adalah bentuk dua dimensi yang memiliki panjang dan lebar, tetapi tidak memiliki ketebalan seperti benda yang dapat dipegang. Bangun ini dapat digambar pada permukaan rata, misalnya kertas atau papan. Perhatikan garis pembatasnya: lingkaran memiliki tepi melengkung, sedangkan segitiga dan berbagai segiempat memiliki sisi lurus. Persegi dan persegi panjang termasuk kelompok segiempat karena masing-masing memiliki empat sisi dan empat sudut. Warna dan ukuran boleh berbeda; nama bentuk tetap ditentukan oleh ciri-cirinya.",
      stepsTitle: "Cara mengenali bangun datar",
      steps: [
        "Amati seluruh garis tepi dan bentuk keseluruhannya.",
        "Periksa apakah tepinya tersusun dari garis lurus, garis lengkung, atau gabungan keduanya.",
        "Hitung sisi dan sudut untuk membantu mengenali bentuk bersisi lurus.",
        "Bandingkan ciri-cirinya: tiga sisi menunjukkan segitiga, sedangkan empat sisi menunjukkan segiempat.",
        "Tentukan nama yang paling tepat; persegi dan persegi panjang adalah dua jenis segiempat.",
      ],
      quote: "Bentuk ditentukan oleh ciri-cirinya, bukan oleh warna, ukuran, atau arah posisinya.",
      visualLabel: "Galeri bangun datar berwarna yang menari bersama Piko",
      activityTitle: "Permainan: Detektif Bentuk",
      activityDescription: "Amati gambar yang bergerak, baca petunjuknya, lalu pilih nama bangun datar yang cocok.",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "Roda bundar", question: "Roda memiliki satu tepi melengkung dan tidak mempunyai sudut. Bangun datar apakah yang bentuknya sama dengan roda?", explanation: "Tepi roda melengkung mengelilingi bagian tengah dan tidak bertemu membentuk sudut. Ciri tersebut sesuai dengan lingkaran.", shape: "circle" },
        { difficulty: "easy", title: "Bendera tiga sisi", question: "Bendera hias ini dibatasi oleh tiga garis lurus. Apa nama bangun datarnya?", explanation: "Bangun datar yang memiliki tiga sisi lurus dan tiga sudut disebut segitiga.", shape: "triangle" },
        { difficulty: "medium", title: "Ubin sama sisi", question: "Ubin memiliki empat sisi sama panjang dan empat sudut siku-siku. Bentuk apakah yang cocok?", explanation: "Empat sisi sama panjang dan empat sudut siku-siku adalah ciri persegi. Persegi merupakan salah satu jenis segiempat.", shape: "square" },
        { difficulty: "medium", title: "Sampul buku", question: "Sampul buku memiliki empat sisi. Sisi yang berhadapan sama panjang, tetapi sisi panjang dan sisi lebarnya berbeda. Bentuk apakah itu?", explanation: "Persegi panjang mempunyai empat sisi dan empat sudut. Dua sisi yang berhadapan sama panjang, sementara dua pasang sisinya memiliki panjang yang berbeda.", shape: "rectangle" },
        { difficulty: "hard", title: "Memilih nama kelompok", question: "Persegi dan persegi panjang mempunyai empat sisi. Nama kelompok yang mencakup keduanya adalah ....", explanation: "Segiempat adalah kelompok bangun datar yang mempunyai empat sisi. Persegi dan persegi panjang termasuk di dalamnya, walaupun ciri panjang sisinya berbeda.", shape: "quadrilateral" },
      ],
    },
    "k2-plane-features": {
      title: "Ciri-Ciri Sisi dan Sudut",
      subtitle: "Hitung, telusuri, dan bandingkan sisi serta sudut untuk mengungkap rahasia bentuk.",
      highlightTerm: "Sisi dan sudut",
      summary: "membantu kita menjelaskan dan membedakan bangun datar. Sisi lurus adalah garis pembatas yang menghubungkan dua titik sudut, sedangkan sudut terbentuk ketika dua sisi lurus bertemu. Segitiga memiliki tiga sisi dan tiga sudut; persegi memiliki empat sisi sama panjang dan empat sudut; persegi panjang memiliki empat sudut dengan sisi berhadapan sama panjang. Lingkaran berbeda karena tepinya melengkung terus-menerus, tanpa sisi lurus dan tanpa sudut. Menghitung dengan urut membantu kita tidak melewatkan atau menghitung bagian yang sama dua kali.",
      stepsTitle: "Langkah mengamati sisi dan sudut",
      steps: [
        "Mulai dari satu titik yang mudah dikenali, lalu telusuri tepi bentuk searah jarum jam.",
        "Hitung setiap sisi lurus satu kali; berhenti saat kembali ke titik awal.",
        "Tandai setiap pojok tempat dua sisi lurus bertemu sebagai satu sudut.",
        "Untuk lingkaran, amati tepi lengkungnya dan ingat bahwa lingkaran tidak memiliki sudut.",
        "Gunakan jumlah sisi, jumlah sudut, dan panjang sisi untuk menjelaskan nama bentuk.",
      ],
      quote: "Sudut adalah pojok tempat dua sisi lurus bertemu; lengkungan lingkaran bukan sudut.",
      visualLabel: "Sisi dan sudut menyala bergantian saat bentuk berputar",
      activityTitle: "Permainan: Detektif Sisi dan Sudut",
      activityDescription: "Perhatikan titik-titik sudut yang berkilau dan ikuti garis tepinya. Lalu pilih bentuk yang memenuhi petunjuk.",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "Tiga sisi dan tiga sudut", question: "Bangun datar apakah yang memiliki tepat $3$ sisi lurus dan $3$ sudut?", explanation: "Mulai dari satu pojok dan telusuri tepinya. Ada tiga sisi lurus dan tiga titik pertemuan, jadi bangun tersebut adalah segitiga.", shape: "triangle" },
        { difficulty: "easy", title: "Empat sisi yang sama panjang", question: "Bentuk ini mempunyai $4$ sisi sama panjang dan $4$ sudut siku-siku. Apa namanya?", explanation: "Empat sisi sama panjang dan empat sudut siku-siku merupakan ciri persegi.", shape: "square" },
        { difficulty: "medium", title: "Empat sudut dengan dua pasang sisi", question: "Sebuah bangun mempunyai $4$ sudut. Sisi yang berhadapan sama panjang, sedangkan sisi panjang berbeda dari sisi lebar. Bentuk apakah itu?", explanation: "Ciri itu menunjukkan persegi panjang: ada empat sudut, dua sisi panjang yang sama, dan dua sisi lebar yang sama.", shape: "rectangle" },
        { difficulty: "medium", title: "Tepi yang terus melengkung", question: "Bangun manakah yang mempunyai tepi melengkung, tetapi tidak mempunyai sisi lurus dan sudut?", explanation: "Lingkaran memiliki satu tepi lengkung yang tertutup. Tidak ada dua sisi lurus yang bertemu, sehingga tidak ada sudut.", shape: "circle" },
        { difficulty: "hard", title: "Membedakan dua segiempat", question: "Persegi dan persegi panjang sama-sama memiliki $4$ sisi dan $4$ sudut. Ciri tambahan apa yang memastikan suatu bentuk adalah persegi?", explanation: "Periksa panjang semua sisinya. Pada persegi, keempat sisi sama panjang. Pada persegi panjang yang bukan persegi, hanya sisi yang berhadapan yang sama panjang.", shape: "square" },
        { difficulty: "hard", title: "Nama untuk empat sisi", question: "Bangun datar ini mempunyai $4$ sisi lurus dan $4$ sudut, tetapi panjang sisi-sisinya belum diketahui. Apa nama kelompok besarnya?", explanation: "Setiap bangun datar dengan empat sisi lurus termasuk kelompok segiempat. Persegi dan persegi panjang adalah dua contohnya.", shape: "quadrilateral" },
      ],
    },
    "k2-plane-compose-split": {
      title: "Menyusun dan Membagi Bangun Datar",
      subtitle: "Jadilah arsitek cilik: gabungkan kepingan menjadi bentuk baru, lalu uraikan kembali dengan cermat.",
      highlightTerm: "Menyusun dan membagi bangun datar",
      summary: "berarti bekerja dengan bagian-bagian bentuk. Beberapa potongan dapat disatukan pada sisi yang cocok untuk membuat bangun yang lebih besar; satu bangun juga dapat dibagi menjadi beberapa potongan yang lebih kecil. Contohnya, sebuah persegi dapat dibagi dengan satu garis diagonal menjadi dua segitiga. Jika kedua segitiga diputar dan dipertemukan kembali pada garis potongnya, persegi semula terbentuk lagi. Saat menyusun, cocokkan sisi-sisinya agar tidak ada celah atau tumpang tindih. Bentuk potongan boleh berubah posisi, tetapi setiap potongan tetap memiliki bentuk dan ukuran yang sama.",
      stepsTitle: "Strategi menyusun dan membagi bentuk",
      steps: [
        "Amati bentuk utuh dan perhatikan garis yang akan menjadi garis potong.",
        "Bayangkan bagian-bagian yang terbentuk; garis diagonal pada persegi menghasilkan dua segitiga.",
        "Geser atau putar potongan sampai sisi-sisi yang cocok saling bertemu.",
        "Periksa susunan: semua potongan digunakan, tidak ada celah, dan tidak saling menumpuk.",
        "Coba susun kembali potongan untuk membentuk bangun semula atau bangun baru.",
      ],
      quote: "Satu bangun dapat dibuat dari beberapa potongan; potongan yang sama juga dapat disusun dengan cara berbeda.",
      visualLabel: "Dua segitiga mungil menyatu dan terpisah menjadi persegi",
      activityTitle: "Bengkel Bentuk Piko",
      activityDescription: "Tekan tombol untuk memisahkan persegi menjadi dua segitiga, lalu satukan kembali potongannya. Amati bagaimana sisi diagonalnya bertemu!",
      choices: ["square", "triangle", "rectangle", "circle"],
      playground: {
        title: "Coba sendiri: potong dan susun",
        description: "Persegi ini tersusun dari dua segitiga. Pilih aksi, amati gerakan potongan, lalu susun kembali hingga rapat.",
        combineLabel: "Satukan jadi persegi",
        splitLabel: "Pisahkan jadi dua segitiga",
        combinedStatus: "Hebat! Dua segitiga bertemu dan membentuk satu persegi utuh.",
        splitStatus: "Persegi terbagi menjadi dua segitiga yang sama bentuk dan ukurannya.",
      },
      examples: [
        { difficulty: "easy", title: "Persegi menjadi dua bagian", question: "Jika sebuah persegi dipotong dari satu sudut ke sudut yang berseberangan, bangun apakah yang terbentuk pada setiap bagian?", explanation: "Garis potong diagonal membagi persegi menjadi dua bagian. Setiap bagian dibatasi oleh tiga sisi, sehingga berbentuk segitiga.", shape: "triangle" },
        { difficulty: "easy", title: "Dua segitiga menjadi persegi", question: "Dua segitiga siku-siku sama kaki yang sama dapat disusun untuk membentuk bangun apa?", explanation: "Pertemukan sisi miring kedua segitiga. Karena kedua kaki setiap segitiga sama panjang, sisi luar yang terbentuk juga sama panjang dan membentuk empat sudut siku-siku, sehingga susunannya menjadi persegi.", shape: "square" },
        { difficulty: "medium", title: "Dua persegi menjadi satu bentuk", question: "Dua persegi sama besar disusun berdampingan tanpa celah. Bentuk gabungannya adalah ....", explanation: "Sisi kedua persegi yang bertemu berada di bagian dalam. Garis tepi luar memiliki empat sisi dan empat sudut, dengan sisi panjang dua kali sisi pendek, sehingga membentuk persegi panjang.", shape: "rectangle" },
        { difficulty: "medium", title: "Membagi persegi panjang", question: "Sebuah persegi panjang dibagi dengan garis lurus dari atas ke bawah tepat di tengah. Bangun apa yang dapat terbentuk pada kedua bagiannya?", explanation: "Jika garis membagi persegi panjang menjadi dua bagian sama lebar, setiap bagian dapat berbentuk persegi panjang yang lebih kecil.", shape: "rectangle" },
        { difficulty: "hard", title: "Menyusun tanpa celah", question: "Saat menyusun potongan menjadi bangun baru, apa yang harus dilakukan pada sisi-sisi yang bertemu?", explanation: "Pertemukan sisi yang cocok dengan rapat. Jika masih ada ruang kosong berarti ada celah; jika potongan menutupi potongan lain berarti terjadi tumpang tindih.", shape: "square" },
      ],
    },
  },
} satisfies Content;

type Translation = typeof id;

const en: Translation = {
  common: { grade2Label: "GRADE 2 · GEOMETRY" },
  lessons: {
    "k2-plane-shapes": {
      title: "Getting to Know Plane Shapes",
      subtitle: "Explore shapes around you and discover what makes each one special.",
      highlightTerm: "A plane shape",
      summary: "is a two-dimensional shape with length and width but no thickness like a solid object. It can be drawn on a flat surface such as paper or a board. Look at its boundary: a circle has a curved edge, while triangles and quadrilaterals have straight sides. A square and a rectangle belong to the quadrilateral family because each has four sides and four corners. Their colors and sizes may differ; their shape names depend on their features.",
      stepsTitle: "How to recognize plane shapes",
      steps: ["Look at the whole outline.", "Check whether its boundary uses straight lines, curves, or both.", "Count sides and corners to identify shapes with straight sides.", "Compare the clues: three sides make a triangle, while four sides make a quadrilateral.", "Choose the best name; squares and rectangles are both quadrilaterals."],
      quote: "A shape is named by its features, not its color, size, or direction.",
      visualLabel: "Colorful plane shapes dancing with Piko",
      activityTitle: "Game: Shape Detectives",
      activityDescription: "Study the moving picture, read the clue, and choose the matching plane shape.",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "Round wheel", question: "A wheel has one curved edge and no corners. Which plane shape has the same outline?", explanation: "The wheel’s curved edge surrounds its center without meeting to make a corner. This is the feature of a circle.", shape: "circle" },
        { difficulty: "easy", title: "Three-sided flag", question: "This decoration is bounded by three straight lines. What plane shape is it?", explanation: "A plane shape with three straight sides and three corners is a triangle.", shape: "triangle" },
        { difficulty: "medium", title: "Equal-sided tile", question: "A tile has four equal sides and four right-angle corners. Which shape matches?", explanation: "Four equal sides and four right-angle corners are features of a square. A square is a kind of quadrilateral.", shape: "square" },
        { difficulty: "medium", title: "Book cover", question: "A book cover has four sides. Opposite sides match, but its length and width are different. What shape is it?", explanation: "A rectangle has four sides and four corners. Its opposite sides match, while its two pairs of sides have different lengths.", shape: "rectangle" },
        { difficulty: "hard", title: "Name the family", question: "A square and a rectangle both have four sides. Which shape family includes them both?", explanation: "A quadrilateral is a shape with four sides. Squares and rectangles both belong to this family, even though their side lengths have different features.", shape: "quadrilateral" },
      ],
    },
    "k2-plane-features": {
      title: "Sides and Corners",
      subtitle: "Count, trace, and compare sides and corners to uncover each shape’s clues.",
      highlightTerm: "Sides and corners",
      summary: "help us describe and distinguish plane shapes. A straight side is a boundary joining two corners, and a corner is made where two straight sides meet. A triangle has three sides and three corners; a square has four equal sides and four corners; a rectangle has four corners and equal opposite sides. A circle is different: its boundary curves all the way around, with no straight sides or corners. Counting in order helps us avoid skipping a part or counting the same part twice.",
      stepsTitle: "How to inspect sides and corners",
      steps: ["Start at an easy-to-spot point and trace the boundary in one direction.", "Count each straight side once; stop when you return to your starting point.", "Mark each place where two straight sides meet as one corner.", "For a circle, notice its curved boundary and remember it has no corners.", "Use the number of sides, corners, and side lengths to describe the shape."],
      quote: "A corner is where two straight sides meet; a circle’s curve is not a corner.",
      visualLabel: "Sides and corners light up as the shapes turn",
      activityTitle: "Game: Side-and-Corner Detectives",
      activityDescription: "Watch the sparkling corners and trace the outline. Then choose the shape that fits the clue.",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "Three sides and corners", question: "Which plane shape has exactly $3$ straight sides and $3$ corners?", explanation: "Start at one corner and trace the outline. There are three straight sides and three meeting points, so the shape is a triangle.", shape: "triangle" },
        { difficulty: "easy", title: "Four equal sides", question: "This shape has $4$ equal sides and $4$ right angles. What is its name?", explanation: "Four equal sides and four right-angle corners are features of a square.", shape: "square" },
        { difficulty: "medium", title: "Four corners, two pairs of sides", question: "A shape has $4$ corners. Opposite sides are equal, and its length differs from its width. Which shape is it?", explanation: "These clues describe a rectangle: four corners, two equal longer sides, and two equal shorter sides.", shape: "rectangle" },
        { difficulty: "medium", title: "A boundary that keeps curving", question: "Which shape has a curved boundary but no straight sides or corners?", explanation: "A circle has one continuous, closed curved boundary. No two straight sides meet, so it has no corners.", shape: "circle" },
        { difficulty: "hard", title: "Tell two quadrilaterals apart", question: "A square and a rectangle both have $4$ sides and $4$ corners. What extra clue confirms a shape is a square?", explanation: "Check every side. A square has four equal sides. A rectangle that is not a square has equal opposite sides only.", shape: "square" },
        { difficulty: "hard", title: "A name for four sides", question: "This plane shape has $4$ straight sides and $4$ corners, but its side lengths are unknown. What is its general family name?", explanation: "Every plane shape with four straight sides belongs to the quadrilateral family. Squares and rectangles are two examples.", shape: "quadrilateral" },
      ],
    },
    "k2-plane-compose-split": {
      title: "Putting Together and Splitting Plane Shapes",
      subtitle: "Be a little architect: join shape pieces to make a new shape, then carefully take it apart.",
      highlightTerm: "Putting together and splitting plane shapes",
      summary: "means working with shape pieces. Pieces can be joined along matching sides to make a larger shape, and one shape can also be split into smaller pieces. For example, one diagonal line can split a square into two triangles. Turn the triangles and bring their cut sides together to make the original square again. When you build a shape, match the sides so there are no gaps or overlaps. The pieces may move to new positions, but each piece keeps its own shape and size.",
      stepsTitle: "A strategy for joining and splitting shapes",
      steps: ["Look at the whole shape and find the line where it can be split.", "Imagine the pieces: a diagonal across a square makes two triangles.", "Slide or turn the pieces until matching sides meet.", "Check the arrangement: use every piece, leave no gaps, and avoid overlaps.", "Try joining the pieces again to make the original shape or a new one."],
      quote: "One shape can be made from several pieces; the same pieces can also be arranged in different ways.",
      visualLabel: "Two tiny triangles join and separate to make a square",
      activityTitle: "Piko’s Shape Workshop",
      activityDescription: "Press a button to split the square into two triangles, then join the pieces again. Watch their diagonal sides meet!",
      choices: ["square", "triangle", "rectangle", "circle"],
      playground: {
        title: "Try it yourself: split and join",
        description: "This square is made from two triangles. Choose an action, watch the pieces move, then join them neatly again.",
        combineLabel: "Join into a square",
        splitLabel: "Split into two triangles",
        combinedStatus: "Great! The two triangles meet to make one whole square.",
        splitStatus: "The square is split into two triangles with the same shape and size.",
      },
      examples: [
        { difficulty: "easy", title: "One square, two pieces", question: "If a square is cut diagonally from one corner to the opposite corner, what shape is each piece?", explanation: "The diagonal cut divides the square into two pieces. Each piece has three sides, so each one is a triangle.", shape: "triangle" },
        { difficulty: "easy", title: "Two triangles make a square", question: "Two matching isosceles right triangles can be joined to make which shape?", explanation: "Match the sloping sides of the triangles. Since each triangle has equal legs, the outer boundary has four equal sides and four right-angle corners, making a square.", shape: "square" },
        { difficulty: "medium", title: "Two squares make one shape", question: "Two equal squares are placed side by side with no gap. What shape does the outline make?", explanation: "The touching sides become an inside line. The outside boundary has four sides and four corners, with its longer sides twice the shorter side, making a rectangle.", shape: "rectangle" },
        { difficulty: "medium", title: "Split a rectangle", question: "A vertical line splits a rectangle exactly down its middle. What shape can each half be?", explanation: "When the line divides the rectangle into two equally wide pieces, each piece can be a smaller rectangle.", shape: "rectangle" },
        { difficulty: "hard", title: "Join without gaps", question: "When joining pieces to make a new shape, what should happen where their sides meet?", explanation: "Fit matching sides together neatly. An empty space is a gap; if one piece covers another, the pieces overlap.", shape: "square" },
      ],
    },
  },
};

const msMY: Translation = {
  common: { grade2Label: "TAHUN 2 · GEOMETRI" },
  lessons: {
    "k2-plane-shapes": {
      title: "Mengenal Bentuk 2D",
      subtitle: "Terokai bentuk di sekeliling dan kenali ciri istimewa setiap bentuk.",
      highlightTerm: "Bentuk 2D",
      summary: "ialah bentuk dua dimensi yang mempunyai panjang dan lebar, tetapi tiada ketebalan seperti objek yang boleh dipegang. Bentuk ini boleh dilukis pada permukaan rata seperti kertas atau papan. Perhatikan sempadannya: bulatan mempunyai tepi melengkung, manakala segi tiga dan segi empat mempunyai sisi lurus. Segi empat sama dan segi empat tepat termasuk dalam kumpulan segi empat kerana masing-masing mempunyai empat sisi dan empat bucu. Warna dan saiz mungkin berbeza; nama bentuk ditentukan oleh ciri-cirinya.",
      stepsTitle: "Cara mengenal bentuk 2D",
      steps: ["Perhatikan keseluruhan garisan tepi.", "Lihat sama ada sempadannya menggunakan garis lurus, lengkung atau kedua-duanya.", "Kira sisi dan bucu untuk mengenal bentuk bersisi lurus.", "Bandingkan petunjuk: tiga sisi ialah segi tiga, manakala empat sisi ialah segi empat.", "Pilih nama yang tepat; segi empat sama dan segi empat tepat ialah segi empat."],
      quote: "Nama bentuk ditentukan oleh cirinya, bukan warna, saiz atau arah kedudukan.",
      visualLabel: "Bentuk 2D berwarna menari bersama Piko",
      activityTitle: "Permainan: Detektif Bentuk",
      activityDescription: "Perhatikan gambar yang bergerak, baca petunjuk, kemudian pilih nama bentuk 2D yang sepadan.",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "Roda bulat", question: "Roda mempunyai satu tepi melengkung dan tiada bucu. Bentuk 2D apakah yang serupa?", explanation: "Tepi roda melengkung mengelilingi bahagian tengah tanpa membentuk bucu. Ciri ini sepadan dengan bulatan.", shape: "circle" },
        { difficulty: "easy", title: "Bendera tiga sisi", question: "Hiasan ini dibatasi oleh tiga garis lurus. Apakah bentuk 2Dnya?", explanation: "Bentuk 2D yang mempunyai tiga sisi lurus dan tiga bucu ialah segi tiga.", shape: "triangle" },
        { difficulty: "medium", title: "Jubin bersisi sama", question: "Jubin mempunyai empat sisi sama panjang dan empat sudut tegak. Bentuk apakah yang sepadan?", explanation: "Empat sisi sama panjang dan empat sudut tegak ialah ciri segi empat sama. Segi empat sama ialah sejenis segi empat.", shape: "square" },
        { difficulty: "medium", title: "Kulit buku", question: "Kulit buku mempunyai empat sisi. Sisi bertentangan sama panjang, tetapi panjang dan lebarnya berbeza. Apakah bentuknya?", explanation: "Segi empat tepat mempunyai empat sisi dan empat bucu. Sisi bertentangan sama panjang, manakala dua pasang sisi mempunyai panjang yang berbeza.", shape: "rectangle" },
        { difficulty: "hard", title: "Nama kumpulan", question: "Segi empat sama dan segi empat tepat mempunyai empat sisi. Apakah nama kumpulan yang merangkumi kedua-duanya?", explanation: "Segi empat ialah bentuk yang mempunyai empat sisi. Segi empat sama dan segi empat tepat termasuk dalam kumpulan ini walaupun panjang sisinya berbeza.", shape: "quadrilateral" },
      ],
    },
    "k2-plane-features": {
      title: "Sisi dan Bucu",
      subtitle: "Kira, jejak dan bandingkan sisi serta bucu untuk mengenali bentuk.",
      highlightTerm: "Sisi dan bucu",
      summary: "membantu kita menerangkan dan membezakan bentuk 2D. Sisi lurus ialah sempadan yang menyambungkan dua bucu, manakala bucu terbentuk apabila dua sisi lurus bertemu. Segi tiga mempunyai tiga sisi dan tiga bucu; segi empat sama mempunyai empat sisi sama panjang dan empat bucu; segi empat tepat mempunyai empat bucu serta sisi bertentangan yang sama panjang. Bulatan berbeza kerana sempadannya melengkung tanpa henti, tanpa sisi lurus dan tanpa bucu. Mengira mengikut urutan membantu kita supaya tidak tertinggal atau mengira bahagian yang sama dua kali.",
      stepsTitle: "Cara memeriksa sisi dan bucu",
      steps: ["Mulakan pada satu titik yang mudah dikenal pasti dan jejak tepi dalam satu arah.", "Kira setiap sisi lurus sekali; berhenti apabila kembali ke titik mula.", "Tandakan tempat dua sisi lurus bertemu sebagai satu bucu.", "Bagi bulatan, perhatikan tepi melengkung dan ingat bahawa bulatan tiada bucu.", "Gunakan bilangan sisi, bucu dan panjang sisi untuk menerangkan bentuk."],
      quote: "Bucu ialah tempat dua sisi lurus bertemu; lengkung bulatan bukan bucu.",
      visualLabel: "Sisi dan bucu menyala bergilir-gilir apabila bentuk berputar",
      activityTitle: "Permainan: Detektif Sisi dan Bucu",
      activityDescription: "Perhatikan bucu yang berkilau dan ikut garisan tepinya. Kemudian pilih bentuk yang sepadan.",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "Tiga sisi dan bucu", question: "Bentuk 2D manakah yang mempunyai tepat $3$ sisi lurus dan $3$ bucu?", explanation: "Mulakan pada satu bucu dan jejak tepinya. Terdapat tiga sisi lurus dan tiga titik pertemuan, jadi bentuk itu ialah segi tiga.", shape: "triangle" },
        { difficulty: "easy", title: "Empat sisi sama", question: "Bentuk ini mempunyai $4$ sisi sama panjang dan $4$ sudut tegak. Apakah namanya?", explanation: "Empat sisi sama panjang dan empat sudut tegak ialah ciri segi empat sama.", shape: "square" },
        { difficulty: "medium", title: "Empat bucu dan dua pasang sisi", question: "Bentuk ini mempunyai $4$ bucu. Sisi bertentangan sama panjang, dan panjangnya berbeza daripada lebarnya. Apakah bentuknya?", explanation: "Petunjuk ini menerangkan segi empat tepat: empat bucu, dua sisi panjang yang sama dan dua sisi pendek yang sama.", shape: "rectangle" },
        { difficulty: "medium", title: "Tepi yang sentiasa melengkung", question: "Bentuk manakah mempunyai sempadan melengkung tanpa sisi lurus atau bucu?", explanation: "Bulatan mempunyai satu sempadan melengkung yang tertutup. Tiada sisi lurus bertemu, jadi bulatan tiada bucu.", shape: "circle" },
        { difficulty: "hard", title: "Bezakan dua segi empat", question: "Segi empat sama dan segi empat tepat mempunyai $4$ sisi dan $4$ bucu. Apakah petunjuk tambahan yang memastikan sesuatu bentuk ialah segi empat sama?", explanation: "Periksa semua sisi. Segi empat sama mempunyai empat sisi sama panjang. Segi empat tepat yang bukan segi empat sama hanya mempunyai sisi bertentangan yang sama panjang.", shape: "square" },
        { difficulty: "hard", title: "Nama bagi empat sisi", question: "Bentuk 2D ini mempunyai $4$ sisi lurus dan $4$ bucu, tetapi panjang sisinya belum diketahui. Apakah nama kumpulan umumnya?", explanation: "Setiap bentuk 2D dengan empat sisi lurus termasuk dalam kumpulan segi empat. Segi empat sama dan segi empat tepat ialah dua contohnya.", shape: "quadrilateral" },
      ],
    },
    "k2-plane-compose-split": {
      title: "Menyusun dan Membahagikan Bentuk 2D",
      subtitle: "Jadilah arkitek kecil: gabungkan kepingan bentuk, kemudian pisahkan semula dengan teliti.",
      highlightTerm: "Menyusun dan membahagikan bentuk 2D",
      summary: "bermaksud bekerja dengan kepingan bentuk. Beberapa kepingan boleh dicantum pada sisi yang sepadan untuk membina bentuk lebih besar; satu bentuk juga boleh dibahagikan kepada kepingan kecil. Contohnya, satu garis pepenjuru membahagikan segi empat sama kepada dua segi tiga. Putarkan segi tiga dan temukan sisi potongnya untuk membentuk semula segi empat sama asal. Semasa menyusun, padankan sisi supaya tiada ruang kosong atau tindihan. Kepingan boleh berubah kedudukan, tetapi bentuk dan saiz setiap kepingan kekal sama.",
      stepsTitle: "Strategi menyusun dan membahagikan bentuk",
      steps: ["Perhatikan bentuk penuh dan cari garisan yang akan membahagikannya.", "Bayangkan kepingan yang terhasil: pepenjuru pada segi empat sama menghasilkan dua segi tiga.", "Gerakkan atau putarkan kepingan sehingga sisi yang sepadan bertemu.", "Periksa susunan: gunakan semua kepingan, tanpa ruang kosong atau tindihan.", "Cuba cantum semula kepingan untuk membina bentuk asal atau bentuk baharu."],
      quote: "Satu bentuk boleh dibina daripada beberapa kepingan; kepingan yang sama juga boleh disusun dengan cara berbeza.",
      visualLabel: "Dua segi tiga kecil bercantum dan berpisah menjadi segi empat sama",
      activityTitle: "Bengkel Bentuk Piko",
      activityDescription: "Tekan butang untuk membahagikan segi empat sama kepada dua segi tiga, kemudian cantumkan semula. Perhatikan sisi pepenjurunya!",
      choices: ["square", "triangle", "rectangle", "circle"],
      playground: {
        title: "Cuba sendiri: pisah dan cantum",
        description: "Segi empat sama ini dibina daripada dua segi tiga. Pilih tindakan, lihat kepingan bergerak, kemudian cantumkan semula dengan kemas.",
        combineLabel: "Cantum menjadi segi empat sama",
        splitLabel: "Pisahkan menjadi dua segi tiga",
        combinedStatus: "Bagus! Dua segi tiga bertemu dan membentuk satu segi empat sama.",
        splitStatus: "Segi empat sama dibahagikan kepada dua segi tiga yang sama bentuk dan saiz.",
      },
      examples: [
        { difficulty: "easy", title: "Satu segi empat sama, dua kepingan", question: "Jika segi empat sama dipotong secara pepenjuru dari satu bucu ke bucu bertentangan, apakah bentuk setiap kepingan?", explanation: "Potongan pepenjuru membahagikan segi empat sama kepada dua bahagian. Setiap bahagian mempunyai tiga sisi, jadi berbentuk segi tiga.", shape: "triangle" },
        { difficulty: "easy", title: "Dua segi tiga membentuk segi empat sama", question: "Dua segi tiga bersudut tegak sama kaki yang serupa boleh dicantum untuk membentuk bentuk apa?", explanation: "Padankan sisi condong kedua-dua segi tiga. Oleh sebab kedua-dua kaki setiap segi tiga sama panjang, sempadan luar mempunyai empat sisi sama panjang dan empat sudut tegak, lalu membentuk segi empat sama.", shape: "square" },
        { difficulty: "medium", title: "Dua segi empat sama menjadi satu bentuk", question: "Dua segi empat sama yang sama saiz diletakkan bersebelahan tanpa ruang. Apakah bentuk gabungannya?", explanation: "Sisi yang bersentuhan menjadi garisan di bahagian dalam. Sempadan luar mempunyai empat sisi dan empat bucu, dengan sisi panjang dua kali sisi pendek, lalu membentuk segi empat tepat.", shape: "rectangle" },
        { difficulty: "medium", title: "Membahagikan segi empat tepat", question: "Satu garisan tegak membahagikan segi empat tepat tepat di tengah. Apakah bentuk yang boleh terbentuk pada setiap bahagian?", explanation: "Jika garisan itu membahagikan segi empat tepat kepada dua bahagian yang sama lebar, setiap bahagian boleh menjadi segi empat tepat yang lebih kecil.", shape: "rectangle" },
        { difficulty: "hard", title: "Cantum tanpa ruang kosong", question: "Apakah yang perlu dilakukan pada sisi kepingan apabila menyusunnya menjadi bentuk baharu?", explanation: "Temukan sisi yang sepadan dengan rapat. Ruang kosong ialah celah; jika satu kepingan menutupi kepingan lain, berlaku tindihan.", shape: "square" },
      ],
    },
  },
};

const ja: Translation = {
  common: { grade2Label: "小学2年 · 図形" },
  lessons: {
    "k2-plane-shapes": {
      title: "平面図形を知ろう",
      subtitle: "身の回りの形を調べて、それぞれの特徴を見つけましょう。",
      highlightTerm: "平面図形",
      summary: "は、長さと幅があり、手で持てる立体のような厚みはない二次元の形です。紙や板のような平らな面に描けます。境界に注目すると、円には曲がったふちがあり、三角形や四角形にはまっすぐな辺があります。正方形と長方形は、それぞれ四本の辺と四つの角があるため、四角形の仲間です。色や大きさが違っても、形の名前は特徴によって決まります。",
      stepsTitle: "平面図形の見分け方",
      steps: ["形全体のふちを見ます。", "境界が直線、曲線、またはその両方でできているか調べます。", "辺と角を数えて、直線で囲まれた形を見分けます。", "三本の辺なら三角形、四本なら四角形という手がかりを使います。", "正方形と長方形はどちらも四角形の仲間です。"],
      quote: "形の名前は、色や大きさ、向きではなく特徴で決まります。",
      visualLabel: "カラフルな平面図形がピコと踊ります",
      activityTitle: "ゲーム：形の探偵",
      activityDescription: "動く絵をよく見て、ヒントを読んだら、合う平面図形を選びましょう。",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "丸い車輪", question: "車輪のふちは曲がっていて、角がありません。どの平面図形と同じですか？", explanation: "車輪の曲がったふちは、角を作らずに中心を囲みます。この特徴を持つのは円です。", shape: "circle" },
        { difficulty: "easy", title: "三つの辺の旗", question: "この飾りは三本の直線で囲まれています。何という平面図形ですか？", explanation: "まっすぐな辺が三本と角が三つある平面図形は三角形です。", shape: "triangle" },
        { difficulty: "medium", title: "同じ長さのタイル", question: "タイルには同じ長さの辺が四本と、四つの直角があります。どの形ですか？", explanation: "四辺が同じ長さで、四つの角が直角なのは正方形です。正方形は四角形の一つです。", shape: "square" },
        { difficulty: "medium", title: "本の表紙", question: "表紙には辺が四本あります。向かい合う辺は同じ長さですが、縦と横は異なります。何の形ですか？", explanation: "長方形には四本の辺と四つの角があります。向かい合う辺は同じ長さで、二組の長さは異なります。", shape: "rectangle" },
        { difficulty: "hard", title: "仲間の名前", question: "正方形と長方形には、どちらも四本の辺があります。二つをまとめる形の仲間の名前は何ですか？", explanation: "四角形は辺が四本ある形です。辺の長さの特徴が異なっても、正方形と長方形はどちらも四角形です。", shape: "quadrilateral" },
      ],
    },
    "k2-plane-features": {
      title: "辺と角の特徴",
      subtitle: "辺と角を数えたり比べたりして、形の秘密を見つけよう。",
      highlightTerm: "辺と角",
      summary: "は、平面図形を説明したり見分けたりする手がかりです。まっすぐな辺は二つの角を結ぶ境界で、角は二本の直線が出会うところにできます。三角形には辺が三本、角が三つあります。正方形には同じ長さの辺が四本と角が四つあり、長方形には角が四つと同じ長さの向かい合う辺があります。円は境界がずっと曲がっていて、まっすぐな辺も角もありません。順番に数えると、数え忘れや二度数えることを防げます。",
      stepsTitle: "辺と角の調べ方",
      steps: ["見つけやすい点から始めて、一方向にふちをたどります。", "直線の辺を一本ずつ数え、始めた点に戻ったら止めます。", "二本の直線が出会う場所を一つの角として印を付けます。", "円は曲がったふちを観察し、角がないことを確認します。", "辺と角の数、辺の長さを使って形を説明します。"],
      quote: "角は二本の直線が出会うところです。円の曲線は角ではありません。",
      visualLabel: "形が回ると辺と角が順番に光ります",
      activityTitle: "ゲーム：辺と角の探偵",
      activityDescription: "光る角を見つけてふちをたどり、ヒントに合う形を選びましょう。",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "三本の辺と三つの角", question: "まっすぐな辺がちょうど$3$本、角が$3$つある平面図形はどれですか？", explanation: "一つの角からふちをたどると、まっすぐな辺が三本、交わる点が三つあります。三角形です。", shape: "triangle" },
        { difficulty: "easy", title: "同じ長さの四辺", question: "辺が$4$本あり、すべて同じ長さで四つの角が直角の形は何ですか？", explanation: "四辺が同じ長さで、四つの角が直角なのは正方形です。", shape: "square" },
        { difficulty: "medium", title: "四つの角と二組の辺", question: "角が$4$つあり、向かい合う辺は同じ長さで、縦と横の長さが異なります。何の形ですか？", explanation: "四つの角、同じ長さの長い辺が二本、同じ長さの短い辺が二本あるので長方形です。", shape: "rectangle" },
        { difficulty: "medium", title: "ずっと曲がるふち", question: "ふちが曲線で、まっすぐな辺も角もない形は何ですか？", explanation: "円のふちは閉じた曲線です。二本の直線が出会う場所がないので、角もありません。", shape: "circle" },
        { difficulty: "hard", title: "二つの四角形を比べる", question: "正方形と長方形には辺が$4$本、角が$4$つあります。正方形だと確かめる追加の特徴は何ですか？", explanation: "すべての辺を確かめます。正方形は四辺が同じ長さです。正方形でない長方形では、向かい合う辺だけが同じ長さです。", shape: "square" },
        { difficulty: "hard", title: "四本の辺を持つ仲間", question: "辺が$4$本、角が$4$つありますが、辺の長さは分からない図形です。大きな仲間の名前は何ですか？", explanation: "直線の辺が四本ある平面図形は四角形の仲間です。正方形や長方形もその一部です。", shape: "quadrilateral" },
      ],
    },
    "k2-plane-compose-split": {
      title: "平面図形を組み合わせたり分けたりしよう",
      subtitle: "小さな建築家になって、図形のピースを組み立てたり分けたりしよう。",
      highlightTerm: "平面図形の組み合わせと分割",
      summary: "とは、図形のピースを使って形を作ったり分けたりすることです。合う辺どうしを合わせると、いくつかのピースから大きな形を作れます。一つの形を小さなピースに分けることもできます。たとえば、正方形に対角線を一本引くと、二つの三角形に分かれます。三角形を動かし、切った辺を合わせると、もとの正方形に戻せます。すき間や重なりがないように辺を合わせましょう。ピースの位置を変えても、それぞれの形と大きさは変わりません。",
      stepsTitle: "組み合わせたり分けたりする方法",
      steps: ["全体の形を見て、分ける線を探します。", "正方形の対角線で二つの三角形ができることを考えます。", "合う辺が出会うまでピースを動かしたり回したりします。", "すべてのピースを使い、すき間や重なりがないか確認します。", "もう一度組み合わせて、元の形や新しい形を作ります。"],
      quote: "一つの形はいくつかのピースで作れます。同じピースでも、違う並べ方ができます。",
      visualLabel: "二つの三角形が合わさって正方形になります",
      activityTitle: "ピコの形づくり工房",
      activityDescription: "ボタンを押して正方形を二つの三角形に分け、もう一度合わせましょう。対角線の辺が合う様子を見てね！",
      choices: ["square", "triangle", "rectangle", "circle"],
      playground: {
        title: "やってみよう：分けて組み合わせる",
        description: "この正方形は二つの三角形でできています。動きを選び、ピースを動かしてから、すき間なく合わせましょう。",
        combineLabel: "正方形に合わせる",
        splitLabel: "二つの三角形に分ける",
        combinedStatus: "すごい！二つの三角形が合わさって、一つの正方形になりました。",
        splitStatus: "正方形が、同じ形と大きさの二つの三角形に分かれました。",
      },
      examples: [
        { difficulty: "easy", title: "一つの正方形を二つに", question: "正方形の向かい合う角を斜めに結んで切ると、それぞれ何の形になりますか？", explanation: "対角線で正方形を二つに分けます。それぞれのピースには辺が三本あるので、三角形です。", shape: "triangle" },
        { difficulty: "easy", title: "二つの三角形で正方形", question: "同じ二等辺直角三角形を二つ組み合わせると、どの形を作れますか？", explanation: "斜めの辺どうしを合わせます。それぞれの三角形の二つの直角をはさむ辺は同じ長さなので、外側の辺も四本が同じ長さになり、正方形になります。", shape: "square" },
        { difficulty: "medium", title: "二つの正方形で一つの形", question: "同じ大きさの正方形を二つ、すき間なく横に並べると、外側は何の形ですか？", explanation: "接する辺は内側の線になります。外側は四辺と四つの角があり、長い辺が短い辺の二倍なので長方形です。", shape: "rectangle" },
        { difficulty: "medium", title: "長方形を分ける", question: "長方形を真ん中で上下に分けると、それぞれどの形になりますか？", explanation: "線が長方形を同じ幅の二つに分けると、それぞれ小さな長方形になります。", shape: "rectangle" },
        { difficulty: "hard", title: "すき間なく合わせる", question: "ピースを組み合わせるとき、出会う辺はどうなっているとよいですか？", explanation: "合う辺をぴったり合わせます。空いた場所はすき間で、ピースが別のピースを覆うと重なりです。", shape: "square" },
      ],
    },
  },
};

const zhCN: Translation = {
  common: { grade2Label: "二年级 · 图形" },
  lessons: {
    "k2-plane-shapes": {
      title: "认识平面图形",
      subtitle: "观察身边的形状，发现每种图形的特别之处。",
      highlightTerm: "平面图形",
      summary: "是有长和宽、但没有立体物品那样厚度的二维图形。它可以画在纸或木板等平面上。观察图形的边界：圆形的边缘是弯曲的，三角形和四边形有直边。正方形和长方形都属于四边形，因为它们各有四条边和四个角。颜色和大小可以不同，图形的名称要根据它的特点来判断。",
      stepsTitle: "认识平面图形的方法",
      steps: ["观察图形的整体边缘。", "看看边界由直线、曲线还是两者组成。", "数一数边和角，认识有直边的图形。", "比较线索：三条边是三角形，四条边是四边形。", "选择最准确的名称；正方形和长方形都属于四边形。"],
      quote: "图形的名称由它的特点决定，而不是颜色、大小或方向。",
      visualLabel: "彩色平面图形和皮可一起跳舞",
      activityTitle: "游戏：图形小侦探",
      activityDescription: "观察会动的图画，读一读提示，再选出符合的平面图形。",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "圆圆的车轮", question: "车轮有一条弯曲的边缘，而且没有角。它和哪种平面图形相同？", explanation: "车轮的弯曲边缘围着中心，没有相交形成角。这是圆形的特点。", shape: "circle" },
        { difficulty: "easy", title: "三边小旗", question: "这个装饰由三条直线围成。它是什么平面图形？", explanation: "有三条直边和三个角的平面图形叫三角形。", shape: "triangle" },
        { difficulty: "medium", title: "边长相同的砖块", question: "一块砖有四条一样长的边和四个直角。它是什么形状？", explanation: "四条边一样长并且有四个直角，这是正方形的特点。正方形是一种四边形。", shape: "square" },
        { difficulty: "medium", title: "书的封面", question: "书的封面有四条边，相对的边一样长，但长和宽不一样。它是什么图形？", explanation: "长方形有四条边和四个角，相对的边一样长，两组边的长度不同。", shape: "rectangle" },
        { difficulty: "hard", title: "图形家族", question: "正方形和长方形都有四条边。包含它们的图形家族叫什么？", explanation: "四边形是有四条边的图形。正方形和长方形都属于四边形，虽然边长特点不同。", shape: "quadrilateral" },
      ],
    },
    "k2-plane-features": {
      title: "边和角的特点",
      subtitle: "数一数、描一描、比一比边和角，发现图形的秘密。",
      highlightTerm: "边和角",
      summary: "可以帮助我们描述和区分平面图形。直边是连接两个角的边界；两条直边相遇时会形成一个角。三角形有三条边和三个角；正方形有四条一样长的边和四个角；长方形有四个角，而且相对的边一样长。圆形不同，它的边界一直弯曲，没有直边也没有角。按顺序数可以避免漏数或把同一部分数两次。",
      stepsTitle: "观察边和角的步骤",
      steps: ["从一个容易认出的点开始，沿一个方向描边。", "每条直边只数一次，回到起点时停下。", "把两条直边相遇的位置记作一个角。", "观察圆形的曲线边界，并记住它没有角。", "用边的数量、角的数量和边长来说明图形。"],
      quote: "角是两条直边相遇的地方；圆形的曲线不是角。",
      visualLabel: "图形转动时，边和角轮流发光",
      activityTitle: "游戏：边角小侦探",
      activityDescription: "观察闪亮的角并沿边描一圈，再选出符合提示的图形。",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "三条边和三个角", question: "哪种平面图形正好有$3$条直边和$3$个角？", explanation: "从一个角开始沿边描一圈，有三条直边和三个相遇点，所以这是三角形。", shape: "triangle" },
        { difficulty: "easy", title: "四条边一样长", question: "这个图形有$4$条一样长的边和$4$个直角。它叫什么？", explanation: "四条边一样长并且有四个直角，是正方形的特点。", shape: "square" },
        { difficulty: "medium", title: "四个角和两组边", question: "一个图形有$4$个角，相对的边一样长，长和宽不相同。它是什么图形？", explanation: "这些线索表示长方形：有四个角，两条相等的长边和两条相等的短边。", shape: "rectangle" },
        { difficulty: "medium", title: "一直弯曲的边界", question: "哪种图形的边界是弯曲的，没有直边和角？", explanation: "圆形有一条封闭的曲线边界。没有两条直边相交，所以没有角。", shape: "circle" },
        { difficulty: "hard", title: "区分两种四边形", question: "正方形和长方形都有$4$条边和$4$个角。什么额外特点能确认它是正方形？", explanation: "检查所有边。正方形的四条边一样长；不是正方形的长方形只有相对的边一样长。", shape: "square" },
        { difficulty: "hard", title: "四条边的图形家族", question: "这个平面图形有$4$条直边和$4$个角，但边长未知。它属于哪个大类？", explanation: "所有有四条直边的平面图形都属于四边形。正方形和长方形都是四边形的例子。", shape: "quadrilateral" },
      ],
    },
    "k2-plane-compose-split": {
      title: "拼组和拆分平面图形",
      subtitle: "当一名小小建筑师：把图形拼成新形状，再仔细拆开。",
      highlightTerm: "拼组和拆分平面图形",
      summary: "就是用图形的小块来拼形状或拆分形状。几块图形可以沿着相同的边拼成一个更大的图形，一个图形也可以分成几块小图形。例如，沿正方形的一条对角线切开，可以得到两个三角形。移动三角形，让切开的边重新相接，就能拼回原来的正方形。拼图时要让边对齐，不留空隙，也不互相覆盖。图形块可以移动位置，但每块的形状和大小不会改变。",
      stepsTitle: "拼组和拆分的方法",
      steps: ["观察完整图形，找到可以拆分的线。", "想一想拆开后的图形：正方形的对角线会得到两个三角形。", "移动或转动图形块，让相同的边相接。", "检查是否用完所有图形块，有没有空隙或重叠。", "试着重新拼起来，做回原来的形状或新形状。"],
      quote: "一个图形可以由几块拼成；同样的图形块也能用不同方式排列。",
      visualLabel: "两个小三角形拼起来又分开，变成正方形",
      activityTitle: "皮可的图形工坊",
      activityDescription: "按下按钮，把正方形拆成两个三角形，再拼回去。观察它们的斜边如何相接！",
      choices: ["square", "triangle", "rectangle", "circle"],
      playground: {
        title: "自己试一试：拆开再拼组",
        description: "这个正方形由两个三角形组成。选择一个动作，看图形块移动，再把它们整齐地拼回去。",
        combineLabel: "拼成正方形",
        splitLabel: "拆成两个三角形",
        combinedStatus: "太棒了！两个三角形拼在一起，组成了一个完整的正方形。",
        splitStatus: "正方形被分成两个形状和大小相同的三角形。",
      },
      examples: [
        { difficulty: "easy", title: "一个正方形分成两块", question: "沿着正方形的一条对角线切开，每一块是什么形状？", explanation: "对角线把正方形分成两块。每一块都有三条边，所以是三角形。", shape: "triangle" },
        { difficulty: "easy", title: "两个三角形拼成正方形", question: "两个相同的等腰直角三角形可以拼成什么图形？", explanation: "让两个三角形的斜边相接。由于每个三角形的两条直角边一样长，外边界也有四条一样长的边和四个直角，拼成正方形。", shape: "square" },
        { difficulty: "medium", title: "两个正方形拼成一个图形", question: "两个一样大的正方形紧挨着排成一行，外边界是什么形状？", explanation: "相接的边变成内部的线。外边界有四条边和四个角，长边是短边的两倍，所以是长方形。", shape: "rectangle" },
        { difficulty: "medium", title: "拆分长方形", question: "一条竖线正好从中间把长方形分开，每一半可以是什么形状？", explanation: "如果这条线把长方形分成宽度相同的两块，每一块都可以是一个更小的长方形。", shape: "rectangle" },
        { difficulty: "hard", title: "拼组时不留空隙", question: "拼成新图形时，相接的边应该怎样摆放？", explanation: "让相同的边紧紧贴合。空出来的地方是空隙；一块图形盖住另一块就是重叠。", shape: "square" },
      ],
    },
  },
};

const ru: Translation = {
  common: { grade2Label: "2 КЛАСС · ГЕОМЕТРИЯ" },
  lessons: {
    "k2-plane-shapes": {
      title: "Знакомимся с плоскими фигурами",
      subtitle: "Исследуй формы вокруг себя и узнай, чем они отличаются.",
      highlightTerm: "Плоская фигура",
      summary: "имеет длину и ширину, но не имеет толщины, как объёмный предмет. Её можно нарисовать на плоской поверхности, например на бумаге или доске. Посмотри на границу: у круга она изогнутая, а у треугольников и четырёхугольников есть прямые стороны. Квадрат и прямоугольник относятся к четырёхугольникам, потому что у каждого четыре стороны и четыре угла. Цвет и размер могут отличаться; название определяется признаками фигуры.",
      stepsTitle: "Как распознавать плоские фигуры",
      steps: ["Рассмотри весь контур фигуры.", "Проверь, состоит ли граница из прямых линий, кривых или и тех и других.", "Посчитай стороны и углы, чтобы распознать фигуры с прямыми сторонами.", "Сравни подсказки: три стороны — треугольник, четыре — четырёхугольник.", "Выбери точное название: квадраты и прямоугольники — четырёхугольники."],
      quote: "Название фигуры зависит от её признаков, а не от цвета, размера или направления.",
      visualLabel: "Яркие плоские фигуры танцуют вместе с Пико",
      activityTitle: "Игра: детектив фигур",
      activityDescription: "Рассмотри движущийся рисунок, прочитай подсказку и выбери подходящую фигуру.",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "Круглое колесо", question: "У колеса изогнутый край и нет углов. Какая плоская фигура имеет такую же форму?", explanation: "Изогнутый край колеса окружает центр и не образует углов. Это признак круга.", shape: "circle" },
        { difficulty: "easy", title: "Флажок с тремя сторонами", question: "Эта фигурка ограничена тремя прямыми линиями. Какая это плоская фигура?", explanation: "Плоская фигура с тремя прямыми сторонами и тремя углами — треугольник.", shape: "triangle" },
        { difficulty: "medium", title: "Плитка с равными сторонами", question: "У плитки четыре равные стороны и четыре прямых угла. Какая это фигура?", explanation: "Четыре равные стороны и четыре прямых угла — признаки квадрата. Квадрат относится к четырёхугольникам.", shape: "square" },
        { difficulty: "medium", title: "Обложка книги", question: "У обложки четыре стороны. Противоположные стороны равны, но длина и ширина различаются. Что это за фигура?", explanation: "У прямоугольника четыре стороны и четыре угла. Противоположные стороны равны, а две пары сторон имеют разную длину.", shape: "rectangle" },
        { difficulty: "hard", title: "Название семейства", question: "У квадрата и прямоугольника по четыре стороны. Как называется семейство фигур, в которое входят оба?", explanation: "Четырёхугольник — фигура с четырьмя сторонами. Квадрат и прямоугольник входят в это семейство, хотя длины их сторон различаются.", shape: "quadrilateral" },
      ],
    },
    "k2-plane-features": {
      title: "Стороны и углы",
      subtitle: "Считай, обводи и сравнивай стороны и углы, чтобы раскрыть признаки фигур.",
      highlightTerm: "Стороны и углы",
      summary: "помогают описывать плоские фигуры и отличать их друг от друга. Прямая сторона — это граница между двумя углами, а угол образуется там, где встречаются две прямые стороны. У треугольника три стороны и три угла; у квадрата четыре равные стороны и четыре угла; у прямоугольника четыре угла и равные противоположные стороны. У круга граница всё время изгибается, поэтому у него нет прямых сторон и углов. Считай по порядку, чтобы не пропустить часть и не посчитать её дважды.",
      stepsTitle: "Как проверить стороны и углы",
      steps: ["Начни с заметной точки и веди взгляд вдоль границы в одном направлении.", "Считай каждую прямую сторону один раз и остановись, когда вернёшься к началу.", "Отметь каждое место встречи двух прямых сторон как один угол.", "У круга рассмотри изогнутую границу и вспомни, что углов у него нет.", "Используй число сторон, углов и длину сторон, чтобы описать фигуру."],
      quote: "Угол — место встречи двух прямых сторон; изгиб круга не является углом.",
      visualLabel: "Стороны и углы по очереди светятся, пока фигуры поворачиваются",
      activityTitle: "Игра: детектив сторон и углов",
      activityDescription: "Найди сверкающие углы, проследи за контуром и выбери фигуру по подсказке.",
      choices: ["circle", "triangle", "square", "rectangle", "quadrilateral"],
      examples: [
        { difficulty: "easy", title: "Три стороны и три угла", question: "У какой плоской фигуры ровно $3$ прямые стороны и $3$ угла?", explanation: "Начни с одного угла и обведи контур. Видно три прямые стороны и три точки встречи — это треугольник.", shape: "triangle" },
        { difficulty: "easy", title: "Четыре равные стороны", question: "У фигуры $4$ равные стороны и $4$ прямых угла. Как она называется?", explanation: "Четыре равные стороны и четыре прямых угла — признаки квадрата.", shape: "square" },
        { difficulty: "medium", title: "Четыре угла и две пары сторон", question: "У фигуры $4$ угла. Противоположные стороны равны, а длина отличается от ширины. Что это за фигура?", explanation: "Это прямоугольник: у него четыре угла, две равные длинные стороны и две равные короткие стороны.", shape: "rectangle" },
        { difficulty: "medium", title: "Граница всё время изгибается", question: "У какой фигуры изогнутая граница, но нет прямых сторон и углов?", explanation: "У круга одна замкнутая изогнутая граница. Прямые стороны не встречаются, поэтому углов нет.", shape: "circle" },
        { difficulty: "hard", title: "Сравни два четырёхугольника", question: "У квадрата и прямоугольника по $4$ стороны и $4$ угла. Какой дополнительный признак подтверждает, что фигура — квадрат?", explanation: "Проверь каждую сторону. У квадрата все четыре стороны равны. У прямоугольника, который не является квадратом, равны только противоположные стороны.", shape: "square" },
        { difficulty: "hard", title: "Фигура с четырьмя сторонами", question: "У плоской фигуры $4$ прямые стороны и $4$ угла, но длины сторон неизвестны. Как называется её общее семейство?", explanation: "Все плоские фигуры с четырьмя прямыми сторонами относятся к четырёхугольникам. Квадрат и прямоугольник — их примеры.", shape: "quadrilateral" },
      ],
    },
    "k2-plane-compose-split": {
      title: "Составляем и разделяем плоские фигуры",
      subtitle: "Стань маленьким архитектором: сложи фигуру из частей, а затем аккуратно раздели её.",
      highlightTerm: "Составление и разделение плоских фигур",
      summary: "значит работать с частями фигуры. Несколько частей можно соединить подходящими сторонами и получить фигуру побольше; одну фигуру можно также разделить на меньшие части. Например, одна диагональ делит квадрат на два треугольника. Поверни треугольники и соедини их разрезанные стороны, чтобы снова получить исходный квадрат. При составлении совмещай стороны так, чтобы не оставалось промежутков и части не перекрывали друг друга. Части можно перемещать, но их форма и размер остаются прежними.",
      stepsTitle: "Как составлять и разделять фигуры",
      steps: ["Рассмотри целую фигуру и найди линию, по которой её можно разделить.", "Представь части: диагональ квадрата образует два треугольника.", "Перемещай или поворачивай части, пока подходящие стороны не встретятся.", "Проверь, что использованы все части, нет промежутков и наложений.", "Попробуй снова соединить части, чтобы получить исходную или новую фигуру."],
      quote: "Одну фигуру можно составить из частей; те же части можно расположить по-разному.",
      visualLabel: "Два маленьких треугольника соединяются и разделяются, образуя квадрат",
      activityTitle: "Мастерская фигур Пико",
      activityDescription: "Нажми кнопку, чтобы разделить квадрат на два треугольника, а затем соедини их снова. Следи за диагональными сторонами!",
      choices: ["square", "triangle", "rectangle", "circle"],
      playground: {
        title: "Попробуй сам: раздели и составь",
        description: "Этот квадрат состоит из двух треугольников. Выбери действие, посмотри на движение частей и аккуратно соедини их снова.",
        combineLabel: "Составить квадрат",
        splitLabel: "Разделить на два треугольника",
        combinedStatus: "Здорово! Два треугольника соединились и образовали целый квадрат.",
        splitStatus: "Квадрат разделён на два треугольника одинаковой формы и размера.",
      },
      examples: [
        { difficulty: "easy", title: "Один квадрат — две части", question: "На какие фигуры разделится квадрат, если провести диагональ от одного угла к противоположному?", explanation: "Диагональ делит квадрат на две части. У каждой части по три стороны, значит, это треугольники.", shape: "triangle" },
        { difficulty: "easy", title: "Два треугольника — квадрат", question: "Какую фигуру можно составить из двух одинаковых равнобедренных прямоугольных треугольников?", explanation: "Соедини наклонные стороны треугольников. Поскольку катеты каждого треугольника равны, внешняя граница тоже образует четыре равные стороны и четыре прямых угла — квадрат.", shape: "square" },
        { difficulty: "medium", title: "Два квадрата — одна фигура", question: "Два одинаковых квадрата поставили рядом без промежутка. Какую фигуру образует их внешний контур?", explanation: "Соприкасающиеся стороны становятся внутренней линией. Внешний контур имеет четыре стороны и угла; длинные стороны вдвое длиннее коротких, поэтому это прямоугольник.", shape: "rectangle" },
        { difficulty: "medium", title: "Раздели прямоугольник", question: "Вертикальная линия делит прямоугольник точно посередине. Какой фигурой может быть каждая половина?", explanation: "Если линия делит прямоугольник на две части одинаковой ширины, каждая часть может быть меньшим прямоугольником.", shape: "rectangle" },
        { difficulty: "hard", title: "Соедини без промежутков", question: "Что нужно сделать со сторонами частей, когда составляешь новую фигуру?", explanation: "Плотно совмести подходящие стороны. Пустое место — промежуток, а если одна часть закрывает другую, возникает наложение.", shape: "square" },
      ],
    },
  },
};

export const SD_GRADE_2_PLANE_SHAPES_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
