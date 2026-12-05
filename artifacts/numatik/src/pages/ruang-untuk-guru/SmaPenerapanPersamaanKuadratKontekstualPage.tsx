import { useState } from "react";
import { Check, Lightbulb, Pause, Play, Sparkles } from "lucide-react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Penerapan Persamaan Kuadrat pada Permasalahan Kontekstual",
  subtitle: "SMA · Persamaan Kuadrat · Penerapan Kontekstual",
  greeting: "Hai, Sobat Numatik!",
  intro: "Persamaan kuadrat membantu kita menemukan ukuran, waktu, atau jarak yang belum diketahui dari situasi sehari-hari. Kuncinya: ubah cerita menjadi model matematika, selesaikan modelnya, lalu pilih jawaban yang masuk akal di dunia nyata.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Permasalahan kontekstual diselesaikan dengan mendefinisikan variabel, membangun persamaan kuadrat dari hubungan yang diketahui, mencari penyelesaian, kemudian menafsirkan dan memeriksa akar sesuai batasan konteks.",
  modelTitle: "Alur pemodelan",
  modelSteps: [
    "Pahami informasi yang diketahui dan apa yang ditanyakan.",
    "Tentukan variabel serta arti dan satuannya.",
    "Terjemahkan hubungan pada cerita menjadi persamaan kuadrat.",
    "Selesaikan persamaan, lalu uji setiap akar terhadap situasi.",
  ],
  interactiveTitle: "Studio Luas Taman",
  interactiveIntro: "Taman berbentuk persegi panjang memiliki panjang empat meter lebih besar daripada lebarnya. Geser lebar taman dan lihat luasnya. Cocokkan dengan luas target untuk menguji model.",
  gardenWidth: "Lebar taman",
  gardenLength: "Panjang taman",
  gardenArea: "Luas taman",
  targetArea: "Luas target",
  areaMatch: "Pas! Ukuran ini memenuhi luas target.",
  areaMismatch: "Belum cocok. Coba geser lebarnya lagi.",
  widthLabel: "Lebar",
  lengthLabel: "Panjang",
  diagramAria: "Ilustrasi persegi panjang taman dengan panjang empat meter lebih besar dari lebarnya.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pemodelan dan pembahasan",
  result: "Jawaban dalam konteks",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Sebuah taman persegi panjang memiliki panjang empat meter lebih besar dari lebarnya. Jika luasnya 45 meter persegi, tentukan ukurannya.",
    "Ketinggian sebuah bola setelah diluncurkan dinyatakan oleh model berikut. Kapan bola menyentuh tanah?",
    "Jalur dengan lebar seragam dibuat di sekeliling taman berukuran 12 meter kali 8 meter. Jika luas seluruh bagian termasuk jalur adalah 192 meter persegi, tentukan lebar jalur.",
  ],
  stepTexts: [
    ["Tetapkan lebar taman sebagai nilai yang belum diketahui dalam meter; panjangnya empat meter lebih besar.", "Gunakan luas persegi panjang untuk membentuk persamaan.", "Susun menjadi persamaan kuadrat sama dengan nol.", "Faktorkan untuk memperoleh dua calon nilai.", "Pilih ukuran positif yang sesuai konteks dan tentukan panjangnya."],
    ["Gunakan tinggi nol saat bola menyentuh tanah.", "Samakan model ketinggian dengan nol.", "Bagi persamaan dengan faktor persekutuan agar lebih sederhana.", "Faktorkan persamaan dan temukan kedua waktu calon.", "Tolak waktu negatif karena tidak sesuai dengan kejadian setelah bola diluncurkan."],
    ["Tetapkan lebar jalur seragam sebagai nilai yang belum diketahui.", "Tambahkan jalur pada kedua sisi setiap ukuran taman untuk mendapatkan ukuran luar.", "Samakan luas luar dengan luas yang diketahui, lalu kembangkan.", "Susun menjadi persamaan kuadrat sederhana.", "Faktorkan dan temukan kedua calon lebar.", "Pilih lebar positif; nilai negatif tidak mungkin menjadi ukuran jalur."],
  ],
  conclusions: [
    "Lebarnya 5 meter dan panjangnya 9 meter; luasnya tepat 45 meter persegi.",
    "Bola menyentuh tanah setelah 5 detik; waktu negatif tidak dipakai.",
    "Lebar jalur yang mungkin adalah 2 meter.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Tuliskan arti variabel dan satuannya sebelum membuat persamaan.",
    "Gambar sketsa sederhana untuk membantu memodelkan ukuran atau gerak.",
    "Pastikan persamaan benar-benar mewakili informasi pada soal.",
    "Akar aljabar belum tentu masuk akal dalam konteks; periksa batasan seperti panjang dan waktu.",
    "Substitusikan jawaban terpilih kembali ke hubungan awal untuk memeriksa hasil.",
  ],
  closing: "Mantap! Kamu sudah menghubungkan cerita dengan aljabar. Jangan berhenti setelah mendapatkan akar—maknanya di dalam masalah juga perlu diperiksa!",
};

type T = typeof id;

const en: T = {
  title: "Applying Quadratic Equations to Real-World Problems",
  subtitle: "High School · Quadratic Equations · Contextual Applications",
  greeting: "Hi, Numatik friends!",
  intro: "Quadratic equations can help us find an unknown size, time, or distance in everyday situations. The key is to turn the story into a mathematical model, solve it, and then choose the answer that makes sense in context.",
  summaryTitle: "Key Idea",
  summary: "To solve a contextual problem, define a variable, build a quadratic equation from the given relationship, solve it, then interpret and check each root against the situation.",
  modelTitle: "The modelling process",
  modelSteps: [
    "Identify the information given and what must be found.",
    "Choose a variable and state what it represents, including units.",
    "Translate the relationship in the story into a quadratic equation.",
    "Solve the equation, then test each root in the situation.",
  ],
  interactiveTitle: "Garden Area Studio",
  interactiveIntro: "A rectangular garden is four metres longer than it is wide. Move the width slider to see the area, then compare it with the target area to test the model.",
  gardenWidth: "Garden width",
  gardenLength: "Garden length",
  gardenArea: "Garden area",
  targetArea: "Target area",
  areaMatch: "That fits! These dimensions meet the target area.",
  areaMismatch: "Not quite. Try adjusting the width again.",
  widthLabel: "Width",
  lengthLabel: "Length",
  diagramAria: "A rectangular garden illustration whose length is four metres greater than its width.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Model and solution",
  result: "Answer in context",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "A rectangular garden is four metres longer than it is wide. If its area is 45 square metres, find its dimensions.",
    "A ball's height after launch is described by the model below. When does it reach the ground?",
    "A uniform-width path surrounds a garden measuring 12 metres by 8 metres. If the total area including the path is 192 square metres, find the path's width.",
  ],
  stepTexts: [
    ["Let the garden's width be an unknown measurement in metres; its length is four metres greater.", "Use the rectangle area relationship to form an equation.", "Rearrange it into a quadratic equation equal to zero.", "Factor to get two candidate values.", "Choose the positive value that fits the context and find the length."],
    ["The ball reaches the ground when its height is zero.", "Set the height model equal to zero.", "Divide by a common factor to simplify.", "Factor the equation to find both candidate times.", "Reject the negative time because it does not describe a time after launch."],
    ["Let the uniform path width be an unknown measurement.", "Add the path on both sides of each garden dimension to get the outer dimensions.", "Set the outer area equal to the given area and expand.", "Rearrange to a simpler quadratic equation.", "Factor and find both candidate widths.", "Choose the positive width; a negative value cannot be a path measurement."],
  ],
  conclusions: [
    "The width is 5 metres and the length is 9 metres, giving an area of exactly 45 square metres.",
    "The ball reaches the ground after 5 seconds; the negative time is rejected.",
    "The possible path width is 2 metres.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "State what the variable means and include its units before forming an equation.",
    "Sketch the situation to help model dimensions or motion.",
    "Check that the equation represents the information in the problem.",
    "An algebraic root may not make sense in context; check limits such as length and time.",
    "Substitute the chosen answer back into the original relationship to verify it.",
  ],
  closing: "Great work! You have connected a story to algebra. Do not stop at finding roots—their meaning in the situation matters too!",
};

const msMY: T = {
  title: "Aplikasi Persamaan Kuadratik dalam Masalah Kontekstual",
  subtitle: "Sekolah Menengah · Persamaan Kuadratik · Aplikasi Kontekstual",
  greeting: "Hai, Sobat Numatik!",
  intro: "Persamaan kuadratik membantu kita mencari ukuran, masa atau jarak yang belum diketahui dalam situasi harian. Caranya ialah menukar cerita menjadi model matematik, menyelesaikannya, kemudian memilih jawapan yang munasabah dalam konteks.",
  summaryTitle: "Inti Pati",
  summary: "Untuk menyelesaikan masalah kontekstual, tentukan pemboleh ubah, bina persamaan kuadratik daripada hubungan yang diberi, selesaikannya, kemudian tafsir dan semak setiap punca berdasarkan situasi.",
  modelTitle: "Proses pemodelan",
  modelSteps: [
    "Kenal pasti maklumat yang diberi dan perkara yang perlu dicari.",
    "Pilih pemboleh ubah serta nyatakan maksud dan unitnya.",
    "Terjemahkan hubungan dalam cerita kepada persamaan kuadratik.",
    "Selesaikan persamaan, kemudian uji setiap punca dalam situasi tersebut.",
  ],
  interactiveTitle: "Studio Luas Taman",
  interactiveIntro: "Panjang taman segi empat tepat ialah empat meter lebih daripada lebarnya. Laraskan lebar untuk melihat luas, kemudian bandingkan dengan luas sasaran.",
  gardenWidth: "Lebar taman",
  gardenLength: "Panjang taman",
  gardenArea: "Luas taman",
  targetArea: "Luas sasaran",
  areaMatch: "Tepat! Ukuran ini memenuhi luas sasaran.",
  areaMismatch: "Belum tepat. Cuba laraskan lebarnya lagi.",
  widthLabel: "Lebar",
  lengthLabel: "Panjang",
  diagramAria: "Ilustrasi taman segi empat tepat yang panjangnya empat meter melebihi lebarnya.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Pemodelan dan penyelesaian",
  result: "Jawapan mengikut konteks",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Panjang taman segi empat tepat empat meter lebih daripada lebarnya. Jika luasnya 45 meter persegi, tentukan dimensinya.",
    "Ketinggian sebiji bola selepas dilancarkan diberikan oleh model berikut. Bilakah bola itu menyentuh tanah?",
    "Laluan dengan lebar seragam dibina di sekeliling taman berukuran 12 meter kali 8 meter. Jika luas keseluruhan termasuk laluan ialah 192 meter persegi, tentukan lebar laluan.",
  ],
  stepTexts: [
    ["Katakan lebar taman ialah ukuran yang belum diketahui; panjangnya empat meter lebih.", "Gunakan hubungan luas segi empat tepat untuk membina persamaan.", "Susun sebagai persamaan kuadratik yang bersamaan sifar.", "Faktorkan untuk mendapatkan dua nilai calon.", "Pilih nilai positif yang sesuai dan tentukan panjangnya."],
    ["Bola menyentuh tanah apabila ketinggiannya sifar.", "Samakan model ketinggian dengan sifar.", "Bahagikan dengan faktor sepunya untuk memudahkan.", "Faktorkan persamaan untuk mencari dua masa calon.", "Tolak masa negatif kerana tidak berlaku selepas bola dilancarkan."],
    ["Katakan lebar laluan seragam ialah ukuran yang belum diketahui.", "Tambah laluan pada kedua-dua sisi setiap ukuran taman untuk mendapatkan ukuran luar.", "Samakan luas luar dengan luas yang diberi, kemudian kembangkan.", "Susun sebagai persamaan kuadratik yang lebih ringkas.", "Faktorkan dan dapatkan dua lebar calon.", "Pilih lebar positif; nilai negatif tidak mungkin menjadi ukuran laluan."],
  ],
  conclusions: [
    "Lebarnya 5 meter dan panjangnya 9 meter; luasnya tepat 45 meter persegi.",
    "Bola menyentuh tanah selepas 5 saat; masa negatif ditolak.",
    "Lebar laluan yang mungkin ialah 2 meter.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Nyatakan maksud pemboleh ubah dan unitnya sebelum membina persamaan.",
    "Lukis lakaran ringkas untuk membantu memodelkan ukuran atau gerakan.",
    "Pastikan persamaan mewakili maklumat dalam soalan.",
    "Punca algebra belum tentu munasabah dalam konteks; semak had seperti panjang dan masa.",
    "Gantikan jawapan yang dipilih ke dalam hubungan asal untuk menyemak.",
  ],
  closing: "Bagus! Kamu telah menghubungkan cerita dengan algebra. Jangan berhenti selepas mendapat punca—tafsir maknanya dalam situasi juga!",
};

const ja: T = {
  title: "二次方程式の文章題への応用",
  subtitle: "高校 · 二次方程式 · 身近な問題への応用",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "二次方程式を使うと、日常の場面で分からない長さ、時間、距離を求められます。文章を数学のモデルに直して解き、現実の状況に合う答えを選ぶことがポイントです。",
  summaryTitle: "要点",
  summary: "文章題では、変数を決め、与えられた関係から二次方程式を作って解きます。その後、状況の条件に照らして解を解釈し、確かめます。",
  modelTitle: "モデル化の流れ",
  modelSteps: [
    "分かっている情報と求めるものを整理します。",
    "変数を決め、その意味と単位をはっきりさせます。",
    "文章にある関係を二次方程式で表します。",
    "方程式を解き、それぞれの解が状況に合うか確認します。",
  ],
  interactiveTitle: "庭の面積スタジオ",
  interactiveIntro: "長方形の庭は、長さが幅より4メートル大きい形です。幅を動かして面積を見て、目標の面積と比べてみましょう。",
  gardenWidth: "庭の幅",
  gardenLength: "庭の長さ",
  gardenArea: "庭の面積",
  targetArea: "目標面積",
  areaMatch: "ぴったり！この大きさなら目標面積になります。",
  areaMismatch: "まだ違うようです。幅をもう一度調整しましょう。",
  widthLabel: "幅",
  lengthLabel: "長さ",
  diagramAria: "幅より長さが4メートル大きい長方形の庭の図です。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "モデル化と解き方",
  result: "状況に合わせた答え",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "長方形の庭は、長さが幅より4メートル大きいです。面積が45平方メートルのとき、縦と横の長さを求めましょう。",
    "ボールを投げてからの高さは次のモデルで表されます。ボールが地面に着くのはいつですか。",
    "縦12メートル、横8メートルの庭の周りに幅が一定の通路を作ります。通路を含む面積が192平方メートルのとき、通路の幅を求めましょう。",
  ],
  stepTexts: [
    ["庭の幅をxメートルとすると、長さはそれより4メートル大きくなります。", "長方形の面積の関係から方程式を作ります。", "二次方程式を0と等しい形に整理します。", "因数分解して2つの候補を求めます。", "状況に合う正の値を選び、長さも求めます。"],
    ["ボールが地面に着くとき、高さは0です。", "高さのモデルを0と等しくします。", "共通因数で割って簡単にします。", "因数分解して候補となる時刻を求めます。", "投げた後の時間として不適切な負の値を除きます。"],
    ["通路の幅をxメートルとします。", "庭の各辺の両側に通路を加えて、外側の寸法を表します。", "外側の面積を指定された面積と等しくして展開します。", "二次方程式を簡単な形に整理します。", "因数分解して候補となる幅を求めます。", "長さとして不適切な負の値を除きます。"],
  ],
  conclusions: [
    "幅は5メートル、長さは9メートルで、面積はちょうど45平方メートルです。",
    "ボールは5秒後に地面に着きます。負の時間は除きます。",
    "通路の幅は2メートルです。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "方程式を作る前に、変数の意味と単位を書きます。",
    "長さや動きを表すときは、簡単な図を描いてみましょう。",
    "作った方程式が問題の情報を正しく表しているか確認します。",
    "代数的な解が状況に合うとは限りません。長さや時間の条件を確かめましょう。",
    "選んだ答えを元の関係に代入して確かめます。",
  ],
  closing: "よくできました！文章を代数につなげられましたね。解を出して終わりにせず、状況に合うかも確認しましょう！",
};

const zhCN: T = {
  title: "一元二次方程的实际应用",
  subtitle: "高中 · 一元二次方程 · 情境应用",
  greeting: "嗨，Numatik伙伴们！",
  intro: "一元二次方程可以帮助我们求出日常情境中未知的尺寸、时间或距离。关键是把文字信息转化为数学模型，求解后再选择符合现实情境的答案。",
  summaryTitle: "核心要点",
  summary: "解决情境问题时，先定义未知量，根据已知关系建立一元二次方程并求解，最后结合实际条件解释和检验各个根。",
  modelTitle: "建模流程",
  modelSteps: [
    "整理已知信息和需要求出的量。",
    "选择未知量，并说明它的含义和单位。",
    "把题目中的关系转化为一元二次方程。",
    "解方程，再逐一检查根是否符合情境。",
  ],
  interactiveTitle: "花园面积实验室",
  interactiveIntro: "长方形花园的长比宽多4米。拖动宽度滑块观察面积，并与目标面积进行比较。",
  gardenWidth: "花园宽度",
  gardenLength: "花园长度",
  gardenArea: "花园面积",
  targetArea: "目标面积",
  areaMatch: "正好！这个尺寸符合目标面积。",
  areaMismatch: "还不符合，再调整一下宽度吧。",
  widthLabel: "宽",
  lengthLabel: "长",
  diagramAria: "长比宽多4米的长方形花园示意图。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "建模与解答",
  result: "结合情境的答案",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "一个长方形花园的长比宽多4米。若面积为45平方米，求它的长和宽。",
    "球抛出后的高度由下列模型表示。球何时落地？",
    "在一个长12米、宽8米的花园周围修建等宽小路。若含小路的总面积为192平方米，求小路宽度。",
  ],
  stepTexts: [
    ["设花园宽为x米，则长比宽多4米。", "根据长方形面积关系建立方程。", "整理成等于零的一元二次方程。", "因式分解，得到两个候选值。", "选择符合情境的正值，并求出长度。"],
    ["球落地时，高度为0。", "令高度模型等于0。", "除以公因数，简化方程。", "因式分解并求出两个候选时刻。", "负时间不表示抛出后的时刻，因此舍去。"],
    ["设等宽小路的宽为x米。", "花园每条边的两侧都增加小路宽度，得到外围尺寸。", "令外围面积等于已知面积并展开。", "整理为较简单的一元二次方程。", "因式分解，求出两个候选宽度。", "宽度不能为负，因此舍去负值。"],
  ],
  conclusions: [
    "宽为5米、长为9米，面积正好是45平方米。",
    "球在5秒后落地；舍去负时间。",
    "小路宽度为2米。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "列方程前先说明未知量的含义和单位。",
    "遇到尺寸或运动问题时，可以先画简单示意图。",
    "检查方程是否准确表达了题目中的关系。",
    "代数根不一定符合现实；要检查长度、时间等限制。",
    "把选出的答案代回原关系进行验证。",
  ],
  closing: "做得好！你已经把实际问题转化成了代数。求出根还不够，也要判断它在情境中是否合理！",
};

const ru: T = {
  title: "Применение квадратных уравнений в практических задачах",
  subtitle: "Старшая школа · Квадратные уравнения · Практические задачи",
  greeting: "Привет, друзья Numatik!",
  intro: "Квадратные уравнения помогают находить неизвестные размеры, время или расстояние в повседневных ситуациях. Важно перевести условие в математическую модель, решить её и выбрать ответ, который имеет смысл в контексте.",
  summaryTitle: "Главная идея",
  summary: "Для решения практической задачи задайте переменную, составьте квадратное уравнение по известной зависимости, решите его, а затем истолкуйте и проверьте корни с учётом условий.",
  modelTitle: "Этапы моделирования",
  modelSteps: [
    "Определите известные данные и то, что требуется найти.",
    "Выберите переменную и укажите её смысл и единицы измерения.",
    "Запишите связь из условия в виде квадратного уравнения.",
    "Решите уравнение и проверьте каждый корень с учётом ситуации.",
  ],
  interactiveTitle: "Студия площади сада",
  interactiveIntro: "Длина прямоугольного сада на четыре метра больше ширины. Меняйте ширину и наблюдайте за площадью, сравнивая её с заданной.",
  gardenWidth: "Ширина сада",
  gardenLength: "Длина сада",
  gardenArea: "Площадь сада",
  targetArea: "Заданная площадь",
  areaMatch: "Точно! Эти размеры дают нужную площадь.",
  areaMismatch: "Пока не совпадает. Попробуйте изменить ширину.",
  widthLabel: "Ширина",
  lengthLabel: "Длина",
  diagramAria: "Схема прямоугольного сада, длина которого на четыре метра больше ширины.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Модель и решение",
  result: "Ответ с учётом условия",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Длина прямоугольного сада на четыре метра больше ширины. Найдите размеры, если площадь равна 45 квадратным метрам.",
    "Высота мяча после броска задаётся моделью ниже. Когда мяч коснётся земли?",
    "Вокруг сада размером 12 на 8 метров проложили дорожку одинаковой ширины. Общая площадь вместе с дорожкой равна 192 квадратным метрам. Найдите ширину дорожки.",
  ],
  stepTexts: [
    ["Пусть ширина сада равна x метрам; длина на четыре метра больше.", "Составьте уравнение по формуле площади прямоугольника.", "Приведите его к квадратному уравнению, равному нулю.", "Разложите на множители и получите два возможных значения.", "Выберите подходящее положительное значение и найдите длину."],
    ["В момент касания земли высота мяча равна нулю.", "Приравняйте модель высоты к нулю.", "Разделите уравнение на общий множитель.", "Разложите на множители и найдите два возможных момента времени.", "Отрицательное время не подходит для момента после броска."],
    ["Пусть ширина дорожки равна x метрам.", "Добавьте ширину дорожки с обеих сторон каждого размера сада, чтобы получить внешние размеры.", "Приравняйте внешнюю площадь заданной и раскройте скобки.", "Приведите выражение к более простому квадратному уравнению.", "Разложите на множители и найдите два возможных значения ширины.", "Выберите положительную ширину: отрицательная длина невозможна."],
  ],
  conclusions: [
    "Ширина сада равна 5 метрам, длина — 9 метрам; площадь составляет ровно 45 квадратных метров.",
    "Мяч коснётся земли через 5 секунд; отрицательное время не подходит.",
    "Подходящая ширина дорожки равна 2 метрам.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Перед составлением уравнения укажите смысл переменной и единицы измерения.",
    "Для задач о размерах или движении полезно сделать простой рисунок.",
    "Проверьте, что уравнение точно отражает условие задачи.",
    "Не каждый алгебраический корень подходит к ситуации: проверьте ограничения на длину и время.",
    "Подставьте выбранный ответ в исходную зависимость для проверки.",
  ],
  closing: "Отлично! Вы перевели условие задачи на язык алгебры. После нахождения корней обязательно проверьте, подходят ли они к ситуации!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`A=x(x+4),\qquad A=45`,
  String.raw`h(t)=-5t^2+20t+25`,
  String.raw`(12+2x)(8+2x)=192`,
];

const workedMath = [
  [
    String.raw`x,\qquad x+4`,
    String.raw`x(x+4)=45`,
    String.raw`x^2+4x-45=0`,
    String.raw`(x+9)(x-5)=0\Rightarrow x=-9\lor x=5`,
    String.raw`x=5,\qquad x+4=9`,
  ],
  [
    String.raw`h(t)=0`,
    String.raw`-5t^2+20t+25=0`,
    String.raw`t^2-4t-5=0`,
    String.raw`(t-5)(t+1)=0\Rightarrow t=5\lor t=-1`,
    String.raw`t=5\ \mathrm{s}`,
  ],
  [
    String.raw`x`,
    String.raw`(12+2x)(8+2x)=192`,
    String.raw`4x^2+40x+96=192`,
    String.raw`x^2+10x-24=0`,
    String.raw`(x+12)(x-2)=0\Rightarrow x=-12\lor x=2`,
    String.raw`x=2\ \mathrm{m}`,
  ],
];

const EquationCard = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "amber" | "green" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    green: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${tones[tone]}`}><BlockMath math={math} /></div>;
};

const GardenDiagram = ({ width, length, t, playing }: { width: number; length: number; t: T; playing: boolean }) => (
  <svg viewBox="0 0 420 190" role="img" aria-label={t.diagramAria} className={`mx-auto block h-auto w-full max-w-xl ${playing ? "garden-model-playing" : ""}`}>
    <defs>
      <linearGradient id="garden-fill" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#34d399" /><stop offset="1" stopColor="#0e7490" /></linearGradient>
    </defs>
    <rect x="45" y="34" width="330" height="120" rx="22" fill="url(#garden-fill)" stroke="#a7f3d0" strokeWidth="3" />
    <path d="M75 132c18-25 34-25 52 0m18 0c18-25 34-25 52 0m18 0c18-25 34-25 52 0" fill="none" stroke="#d9f99d" strokeWidth="5" strokeLinecap="round" />
    <circle className="garden-sparkle garden-sparkle-one" cx="105" cy="75" r="10" fill="#fde68a" />
    <circle className="garden-sparkle garden-sparkle-two" cx="313" cy="91" r="8" fill="#f9a8d4" />
    <line x1="45" y1="169" x2="375" y2="169" stroke="#cbd5e1" strokeWidth="2" />
    <path d="M45 169l10-6v12zm330 0l-10-6v12z" fill="#cbd5e1" />
    <text x="210" y="185" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">{t.lengthLabel}: {length}</text>
    <text x="210" y="27" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">{t.widthLabel}: {width}</text>
  </svg>
);

const SmaPenerapanPersamaanKuadratKontekstualPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [width, setWidth] = useState(5);
  const [playing, setPlaying] = useState(false);
  const length = width + 4;
  const area = width * length;
  const areaMatches = area === 45;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes garden-twinkle{0%,100%{transform:scale(.8);opacity:.65}50%{transform:scale(1.25);opacity:1}}
        .garden-model-playing .garden-sparkle{transform-box:fill-box;transform-origin:center;animation:garden-twinkle 1s ease-in-out infinite}
        .garden-model-playing .garden-sparkle-two{animation-delay:.3s}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;scroll-behavior:auto!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/persamaan-kuadrat" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-8 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
          <div className="relative">
            <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">{t.subtitle}</div>
            <p className="mb-2 text-sm font-black text-amber-200">{t.greeting}</p>
            <h1 className="max-w-4xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">{t.title}</h1>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">{t.intro}</p>
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[1fr_.85fr]">
          <article className="rounded-[2rem] border border-cyan-300/20 bg-cyan-300/[.055] p-5 sm:p-7">
            <h2 className="flex items-center gap-2 font-display text-2xl font-black text-cyan-100"><Sparkles className="h-5 w-5" />{t.summaryTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-200">{t.summary}</p>
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.modelTitle}</h2>
            <ol className="mt-3 space-y-2">
              {t.modelSteps.map((step, index) => <li key={step} className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/45 p-3 text-sm leading-6 text-slate-200"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-300/15 font-black text-violet-100">{index + 1}</span>{step}</li>)}
            </ol>
          </article>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.interactiveTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.interactiveIntro}</p>
              <label className="mt-5 block text-sm font-semibold text-slate-100">
                {t.gardenWidth}: <strong className="text-fuchsia-200">{width}</strong>
                <input type="range" min="1" max="9" step="1" value={width} onChange={(event) => setWidth(Number(event.target.value))} aria-label={t.gardenWidth} className="mt-2 w-full accent-fuchsia-300" />
              </label>
              <div className="mt-3"><EquationCard math={String.raw`x=${width}\ \mathrm{m}`} /></div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <GardenDiagram width={width} length={length} t={t} playing={playing} />
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.gardenLength}</p><EquationCard math={String.raw`${length}\ \mathrm{m}`} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.gardenArea}</p><EquationCard math={String.raw`A=${width}(${length})=${area}\ \mathrm{m}^2`} /></div>
              </div>
              <div className={`mt-3 rounded-xl px-3 py-2 text-center text-sm font-bold ${areaMatches ? "bg-emerald-400/10 text-emerald-100" : "bg-amber-400/10 text-amber-100"}`}>
                <span className="block text-xs uppercase tracking-wider opacity-80">{t.targetArea}</span>
                <div className="mt-1"><BlockMath math={String.raw`45\ \mathrm{m}^2`} /></div>
                {areaMatches ? t.areaMatch : t.areaMismatch}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{t.examplesTitle}</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {t.prompts.map((prompt, index) => (
              <article key={prompt} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
                <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-300/15 font-black text-orange-200">{index + 1}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white">{t.difficulty[index]}</span>
                </div>
                <div className="space-y-3 p-4">
                  <p className="text-xs font-black uppercase tracking-wider text-amber-200">{t.question}</p>
                  <p className="text-sm leading-6 text-slate-200">{prompt}</p>
                  <EquationCard math={problemMath[index]} tone="amber" />
                  <p className="text-xs font-black uppercase tracking-wider text-cyan-200">{t.solution}</p>
                  {t.stepTexts[index].map((step, stepIndex) => (
                    <div key={step} className="rounded-xl border border-white/10 bg-white/[.035] p-3">
                      <p className="text-sm leading-6 text-slate-300">{step}</p>
                      <div className="mt-2"><EquationCard math={workedMath[index][stepIndex]} /></div>
                    </div>
                  ))}
                  <p className="flex items-start gap-2 rounded-xl bg-emerald-300/[.08] p-3 text-sm leading-6 text-emerald-100"><Check className="mt-1 h-4 w-4 shrink-0" />{t.conclusions[index]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" />{t.tipsTitle}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.tips.map((tip, index) => <blockquote key={tip} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="mr-2 text-cyan-200">{index + 1}.</strong>{tip}</blockquote>)}
          </div>
          <p className="mt-5 text-sm font-bold text-fuchsia-100">{t.closing}</p>
        </section>
      </main>
    </div>
  );
};

export default SmaPenerapanPersamaanKuadratKontekstualPage;
