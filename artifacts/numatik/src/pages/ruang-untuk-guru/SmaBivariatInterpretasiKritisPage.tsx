import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

type ExampleCopy = {
  title: string;
  prompt: string;
  questionMath: string;
  steps: string[];
  math: string[];
  answerMath: string;
  conclusion: string;
};

const id = {
  title: "Menafsirkan Data secara Kritis: Asosiasi, Sebab-Akibat, dan Laporan Statistik",
  eyebrow: "STATISTIKA BIVARIAT · BUKU ANIMASI SMA",
  intro:
    "Dua hal yang bergerak bersama belum tentu saling menyebabkan. Yuk, jadi detektif data: cek cara penelitian, cari faktor tersembunyi, lalu susun kesimpulan yang pas dengan buktinya!",
  back: "Kembali ke Statistika Bivariat",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Asosiasi menunjukkan bahwa dua variabel berubah bersama dalam data. Untuk menyimpulkan sebab-akibat, kita perlu bukti dari rancangan penelitian yang kuat, pengukuran yang baik, dan penjelasan faktor lain. Laporan statistik juga perlu dibaca dengan melihat ukuran sampel, ketidakpastian, dan siapa yang diteliti.",
  associationTitle: "Asosiasi: terlihat bersama",
  associationText:
    "Jika perubahan pada satu variabel berkaitan dengan perubahan pada variabel lain, keduanya berasosiasi. Pola ini berguna untuk menemukan petunjuk, tetapi belum menjawab apa penyebabnya.",
  causeTitle: "Sebab-akibat: klaim yang lebih kuat",
  causeText:
    "Klaim sebab-akibat menyatakan bahwa perubahan pada satu faktor menghasilkan perubahan pada faktor lain. Penelitian eksperimen dengan penugasan acak dan pembanding yang layak biasanya memberi bukti kausal lebih kuat daripada pengamatan biasa.",
  confounderTitle: "Waspadai faktor perancu",
  confounderText:
    "Faktor ketiga dapat berkaitan dengan kedua variabel dan membuat keduanya tampak berhubungan. Contohnya, jadwal sekolah yang padat dapat berkaitan dengan waktu layar dan lama tidur sekaligus. Periksa faktor semacam ini sebelum menarik kesimpulan.",
  designTitle: "Jenis rancangan penelitian",
  checklistTitle: "Checklist membaca laporan",
  checklist: [
    "Siapa yang diteliti, berapa banyak, dan bagaimana mereka dipilih?",
    "Apakah penelitian hanya mengamati, atau memberi perlakuan dengan pembanding?",
    "Adakah faktor perancu, data hilang, atau cara ukur yang bisa memengaruhi hasil?",
    "Apa ukuran efeknya dan seberapa tidak pasti hasil tersebut?",
    "Apakah kesimpulan laporan lebih luas daripada data yang dikumpulkan?",
  ],
  reportTitle: "Laporan yang jernih dan bertanggung jawab",
  reportSteps: [
    "Sebutkan kelompok, variabel, periode, dan ukuran yang benar-benar diamati.",
    "Laporkan arah serta ukuran hubungan atau perbedaan; jangan hanya menonjolkan satu angka.",
    "Jelaskan keterbatasan sampel, rancangan, dan ketidakpastian.",
    "Pilih kata yang sesuai: “berasosiasi” untuk pengamatan, “berpengaruh” hanya jika bukti dan rancangan mendukung.",
  ],
  significanceTitle: "Signifikan belum tentu besar",
  significanceText:
    "Nilai p yang kecil tidak otomatis berarti efeknya besar atau penting bagi kehidupan sehari-hari. Sebaliknya, hasil yang belum signifikan bukan bukti bahwa efek pasti nol. Lihat ukuran efek, interval kepercayaan, kualitas rancangan, dan konteksnya.",
  visualTitle: "Studio Audit Klaim",
  visualInstructions:
    "Pilih jenis penelitian dan klaim yang ingin diuji. Amati diagram yang berubah, lalu baca apakah kalimat kesimpulannya sepadan dengan bukti. Tekan Putar atau Langkah berikutnya untuk menelusuri proses audit.",
  plotAria:
    "Diagram interaktif yang memperlihatkan faktor perancu pada studi observasional atau penugasan acak pada eksperimen.",
  observationalLabel: "Studi observasional",
  randomizedLabel: "Eksperimen acak",
  claimTitle: "Kalimat yang akan diperiksa",
  associationClaim: "Kedua variabel berasosiasi",
  causalClaim: "Variabel pertama menyebabkan perubahan pada variabel kedua",
  diagramCause: "Faktor lain",
  diagramX: "Variabel X",
  diagramY: "Variabel Y",
  diagramAssignment: "Penugasan acak",
  diagramTreatment: "Perlakuan",
  diagramOutcome: "Hasil",
  associationArrow: "Asosiasi teramati",
  causalArrow: "Dampak perlakuan",
  diagnosisTitle: "Hasil audit",
  observationalAssociation:
    "Kesimpulan ini sesuai untuk data pengamatan: laporkan adanya asosiasi pada kelompok yang diteliti. Jangan menyebut X sebagai penyebab Y tanpa bukti tambahan.",
  observationalCausation:
    "Klaimnya terlalu jauh. Studi observasional dapat menemukan asosiasi, tetapi faktor perancu atau arah hubungan yang belum jelas masih bisa menjelaskan pola tersebut.",
  randomizedAssociation:
    "Kalimat ini aman, tetapi belum menyampaikan semua bukti. Jika penugasan acak dan pelaksanaan eksperimen berjalan baik, kamu juga boleh membahas kemungkinan dampak perlakuan dengan menyebut konteks dan keterbatasannya.",
  randomizedCausation:
    "Rancangan eksperimen acak mendukung klaim dampak perlakuan dengan lebih kuat. Tetap batasi kesimpulan pada perlakuan, peserta, dan kondisi yang diteliti; cek juga ukuran efek serta ketidakpastiannya.",
  stagesTitle: "Tahap audit",
  stages: [
    "Temukan pola yang benar-benar tampak pada data.",
    "Periksa rancangan, sampel, dan faktor lain yang mungkin berperan.",
    "Tulis kesimpulan dengan tingkat kepastian yang sesuai.",
  ],
  play: "Putar simulasi",
  pause: "Jeda simulasi",
  next: "Langkah berikutnya",
  reset: "Atur ulang",
  examplesTitle: "Contoh Soal dan Pembahasan",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  questionLabel: "Soal",
  discussionLabel: "Pembahasan langkah demi langkah",
  answerLabel: "Kesimpulan",
  examples: [
    {
      title: "Asosiasi bukan bukti sebab-akibat",
      prompt:
        "Survei terhadap siswa menemukan hubungan antara waktu layar malam hari dan lama tidur. Koefisien korelasinya tercatat seperti berikut. Apa yang dapat disimpulkan?",
      questionMath: "n=80,\\quad r=-0.72",
      steps: [
        "Tanda negatif menunjukkan arah hubungan yang berlawanan.",
        "Nilai mutlak korelasi cukup dekat ke 1, sehingga pola linear pada kelompok ini cukup kuat.",
        "Survei mengamati kebiasaan; tidak ada perlakuan yang diacak.",
        "Sampaikan asosiasi, bukan klaim bahwa waktu layar pasti menyebabkan tidur lebih singkat.",
      ],
      math: [
        "r<0",
        "|r|=0.72",
        "n=80",
        "r=-0.72",
      ],
      answerMath: "r=-0.72",
      conclusion:
        "Pada 80 siswa yang disurvei, waktu layar malam dan lama tidur memiliki asosiasi linear negatif yang cukup kuat. Hasil ini sendiri belum membuktikan bahwa waktu layar menyebabkan tidur lebih singkat; jadwal, kebiasaan, atau faktor lain mungkin ikut berperan.",
    },
    {
      title: "Menilai eksperimen dengan pembanding",
      prompt:
        "Sebanyak 60 peserta ditempatkan secara acak ke dua kelompok. Kelompok yang mendapat jeda peregangan memiliki skor fokus rata-rata 82, sedangkan kelompok pembanding 77. Apa tafsiran yang wajar?",
      questionMath: "n_1=n_2=30,\\quad\\bar{y}_1=82,\\quad\\bar{y}_0=77",
      steps: [
        "Pastikan kelompok memang dibentuk lewat penugasan acak, bukan dipilih sendiri oleh peserta.",
        "Hitung selisih rata-rata skor antara kelompok perlakuan dan pembanding.",
        "Penugasan acak membantu menyeimbangkan faktor lain, sehingga bukti dampak perlakuan lebih kuat.",
        "Tanpa ukuran ketidakpastian dan rincian pelaksanaan, jangan menyatakan efeknya pasti atau berlaku untuk semua orang.",
      ],
      math: [
        "n_1=n_0=30",
        "82-77=5",
        "\\bar{y}_1-\\bar{y}_0=5",
        "\\Delta=5",
      ],
      answerMath: "\\bar{y}_1-\\bar{y}_0=5",
      conclusion:
        "Dalam eksperimen ini, kelompok jeda peregangan memiliki rata-rata skor fokus lima poin lebih tinggi. Rancangan acak mendukung penafsiran dampak perlakuan, tetapi kita tetap perlu melihat variasi hasil, interval kepercayaan, kepatuhan peserta, dan batas populasi yang diteliti.",
    },
    {
      title: "Membaca angka, ketidakpastian, dan batas laporan",
      prompt:
        "Sebuah laporan dari satu sekolah menyebut program belajar baru menaikkan skor rata-rata. Selisih taksiran dan ringkasan statistiknya adalah sebagai berikut. Nilailah klaim serta batas generalisasinya.",
      questionMath:
        "n=240,\\quad\\widehat{\\Delta}=1.2,\\quad IC_{95\\%}=[-0.4,2.8],\\quad p=0.14",
      steps: [
        "Interval kepercayaan memuat nol, sehingga data ini belum memberi bukti kuat tentang perbedaan rata-rata pada tingkat uji 5%.",
        "Nilai p sebesar 0,14 bukan probabilitas bahwa program tidak berpengaruh; itu bukan arti nilai p.",
        "Interval masih mencakup kemungkinan penurunan kecil maupun kenaikan sampai 2,8 poin, jadi efek yang masuk akal belum dipastikan.",
        "Karena sampel berasal dari satu sekolah, hasil tidak otomatis mewakili sekolah atau kelompok lain.",
      ],
      math: [
        "-0.4\\le\\Delta\\le2.8",
        "0\\in[-0.4,2.8]",
        "p=0.14>0.05",
        "n=240",
      ],
      answerMath: "\\widehat{\\Delta}=1.2,\\quad0\\in[-0.4,2.8]",
      conclusion:
        "Laporan sebaiknya menyebut taksiran kenaikan 1,2 poin beserta interval kepercayaan yang masih memuat nol. Hasil ini belum memastikan ada atau tidaknya efek, dan temuan dari satu sekolah perlu diuji sebelum digeneralisasi.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Trik jitu",
  tip:
    "Setiap kali membaca kata “menyebabkan”, berhenti sejenak dan tanyakan: apakah ada perlakuan yang diacak, kelompok pembanding, serta pemeriksaan faktor lain? Lalu cari ukuran efek dan rentang ketidakpastiannya.",
  outroTitle: "Jadilah detektif laporan!",
  outro:
    "Uji beberapa kombinasi pada Studio Audit Klaim. Bisakah kamu mengubah kalimat yang terlalu berani menjadi laporan yang akurat, tetap seru dibaca, dan jujur pada batas data?",
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Interpreting Data Critically: Association, Cause and Effect, and Statistical Reports",
  eyebrow: "BIVARIATE STATISTICS · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Two things moving together do not necessarily cause one another. Become a data detective: check the study design, look for hidden factors, and make conclusions that fit the evidence!",
  back: "Back to Bivariate Statistics",
  summaryTitle: "Key Takeaways",
  summary:
    "Association means two variables change together in the data. A cause-and-effect conclusion needs stronger evidence from a sound study design, good measurement, and consideration of other factors. Read statistical reports by checking sample size, uncertainty, and who was studied.",
  associationTitle: "Association: observed together",
  associationText:
    "When a change in one variable is related to a change in another, they are associated. This pattern can offer clues, but it does not tell us what caused it.",
  causeTitle: "Cause and effect: a stronger claim",
  causeText:
    "A causal claim says a change in one factor produces a change in another. A well-run experiment with random assignment and a suitable comparison group usually provides stronger causal evidence than simple observation.",
  confounderTitle: "Watch for confounders",
  confounderText:
    "A third factor can be related to both variables and make them appear connected. For example, a busy school schedule may be related to both screen time and sleep duration. Check for such factors before drawing a conclusion.",
  designTitle: "Study design",
  checklistTitle: "Report-reading checklist",
  checklist: [
    "Who was studied, how many people were included, and how were they selected?",
    "Did the study only observe, or assign a treatment with a comparison group?",
    "Could confounders, missing data, or measurement methods affect the result?",
    "What is the effect size, and how uncertain is the estimate?",
    "Does the report's conclusion reach beyond the data that were collected?",
  ],
  reportTitle: "Clear and responsible reporting",
  reportSteps: [
    "Name the group, variables, period, and measures that were actually observed.",
    "Report the direction and size of an association or difference; do not spotlight just one number.",
    "Explain limitations in the sample, design, and uncertainty.",
    "Choose wording that fits: say “associated” for observations, and say “has an effect” only when the design and evidence support it.",
  ],
  significanceTitle: "Significant does not always mean large",
  significanceText:
    "A small p-value does not automatically mean an effect is large or important in everyday life. Likewise, a result that is not statistically significant does not prove the effect is zero. Consider effect size, confidence intervals, study quality, and context.",
  visualTitle: "Claim Audit Studio",
  visualInstructions:
    "Choose a study design and a claim to test. Watch the diagram change, then see whether the conclusion matches the evidence. Press Play or Next step to follow the audit.",
  plotAria:
    "Interactive diagram showing a confounder in an observational study or random assignment in an experiment.",
  observationalLabel: "Observational study",
  randomizedLabel: "Randomized experiment",
  claimTitle: "Claim to check",
  associationClaim: "The two variables are associated",
  causalClaim: "The first variable causes a change in the second",
  diagramCause: "Other factor",
  diagramX: "Variable X",
  diagramY: "Variable Y",
  diagramAssignment: "Random assignment",
  diagramTreatment: "Treatment",
  diagramOutcome: "Outcome",
  associationArrow: "Observed association",
  causalArrow: "Treatment effect",
  diagnosisTitle: "Audit result",
  observationalAssociation:
    "This conclusion fits observational data: report an association in the studied group. Do not call X the cause of Y without additional evidence.",
  observationalCausation:
    "The claim goes too far. Observational studies can find associations, but confounders or an unclear direction of influence may still explain the pattern.",
  randomizedAssociation:
    "This wording is safe, but it leaves out some of the evidence. If random assignment and the experiment were carried out well, you may also discuss a possible treatment effect while stating the context and limitations.",
  randomizedCausation:
    "A randomized experiment provides stronger support for a treatment-effect claim. Keep the conclusion within the treatment, participants, and conditions studied; also check effect size and uncertainty.",
  stagesTitle: "Audit stages",
  stages: [
    "Identify the pattern that is actually visible in the data.",
    "Check the design, sample, and other factors that may matter.",
    "Write a conclusion with a level of certainty that fits the evidence.",
  ],
  play: "Play simulation",
  pause: "Pause simulation",
  next: "Next step",
  reset: "Reset",
  examplesTitle: "Worked Examples",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  questionLabel: "Question",
  discussionLabel: "Step-by-step discussion",
  answerLabel: "Conclusion",
  examples: [
    {
      title: "Association is not proof of cause and effect",
      prompt:
        "A survey of students found a relationship between nighttime screen time and sleep duration. The correlation coefficient is shown below. What can be concluded?",
      questionMath: "n=80,\\quad r=-0.72",
      steps: [
        "The negative sign indicates an inverse direction.",
        "The absolute correlation is fairly close to 1, so the linear pattern in this group is fairly strong.",
        "The survey observed habits; no treatment was randomly assigned.",
        "Report an association, not a claim that screen time definitely causes shorter sleep.",
      ],
      math: [
        "r<0",
        "|r|=0.72",
        "n=80",
        "r=-0.72",
      ],
      answerMath: "r=-0.72",
      conclusion:
        "Among the 80 surveyed students, nighttime screen time and sleep duration have a fairly strong negative linear association. This result alone does not prove that screen time causes shorter sleep; schedules, habits, or other factors may also play a role.",
    },
    {
      title: "Evaluating an experiment with a comparison group",
      prompt:
        "Sixty participants were randomly assigned to two groups. The group given a stretching break had an average focus score of 82, while the comparison group averaged 77. What is a reasonable interpretation?",
      questionMath: "n_1=n_2=30,\\quad\\bar{y}_1=82,\\quad\\bar{y}_0=77",
      steps: [
        "Check that groups were formed through random assignment, not self-selection.",
        "Find the difference in average scores between the treatment and comparison groups.",
        "Random assignment helps balance other factors, providing stronger evidence about a treatment effect.",
        "Without uncertainty estimates and implementation details, do not claim the effect is certain or applies to everyone.",
      ],
      math: [
        "n_1=n_0=30",
        "82-77=5",
        "\\bar{y}_1-\\bar{y}_0=5",
        "\\Delta=5",
      ],
      answerMath: "\\bar{y}_1-\\bar{y}_0=5",
      conclusion:
        "In this experiment, the stretching-break group had an average focus score five points higher. Random assignment supports a treatment-effect interpretation, but we should also examine result variability, confidence intervals, participant compliance, and the population studied.",
    },
    {
      title: "Reading estimates, uncertainty, and report limits",
      prompt:
        "A report from one school says a new study program increased average scores. The estimated difference and statistical summary are below. Evaluate the claim and its limits for generalization.",
      questionMath:
        "n=240,\\quad\\widehat{\\Delta}=1.2,\\quad 95\\%\\,CI=[-0.4,2.8],\\quad p=0.14",
      steps: [
        "The confidence interval includes zero, so these data do not provide strong evidence of an average difference at the 5% test level.",
        "A p-value of 0.14 is not the probability that the program has no effect; that is not what a p-value means.",
        "The interval still allows for a small decrease or an increase of up to 2.8 points, so the plausible effect is not settled.",
        "Because the sample came from one school, the result does not automatically represent other schools or groups.",
      ],
      math: [
        "-0.4\\le\\Delta\\le2.8",
        "0\\in[-0.4,2.8]",
        "p=0.14>0.05",
        "n=240",
      ],
      answerMath: "\\widehat{\\Delta}=1.2,\\quad0\\in[-0.4,2.8]",
      conclusion:
        "The report should state the estimated 1.2-point increase alongside a confidence interval that still includes zero. This result does not establish whether an effect exists, and findings from one school should be tested before generalizing.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Quick tip",
  tip:
    "Whenever you read the word “causes,” pause and ask: Was there random assignment, a comparison group, and a check for other factors? Then look for the effect size and its range of uncertainty.",
  outroTitle: "Become a report detective!",
  outro:
    "Try a few combinations in the Claim Audit Studio. Can you rewrite an overconfident claim into a report that is accurate, engaging, and honest about the data's limits?",
};

const msMY: LessonCopy = {
  title: "Mentafsir Data secara Kritis: Asosiasi, Sebab dan Akibat, serta Laporan Statistik",
  eyebrow: "STATISTIK BIVARIAT · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Dua perkara yang bergerak bersama tidak semestinya saling menyebabkan. Jom jadi penyiasat data: semak reka bentuk kajian, cari faktor tersembunyi, kemudian buat kesimpulan yang sepadan dengan bukti!",
  back: "Kembali ke Statistik Bivariat",
  summaryTitle: "Inti Pati",
  summary:
    "Asosiasi menunjukkan dua pemboleh ubah berubah bersama dalam data. Kesimpulan sebab dan akibat memerlukan bukti yang lebih kukuh daripada reka bentuk kajian yang baik, pengukuran yang tepat dan penelitian faktor lain. Baca laporan statistik dengan menyemak saiz sampel, ketidakpastian dan siapa yang dikaji.",
  associationTitle: "Asosiasi: kelihatan bersama",
  associationText:
    "Apabila perubahan satu pemboleh ubah berkaitan dengan perubahan pemboleh ubah lain, kedua-duanya berasosiasi. Corak ini memberi petunjuk, tetapi belum menjelaskan puncanya.",
  causeTitle: "Sebab dan akibat: dakwaan yang lebih kuat",
  causeText:
    "Dakwaan sebab dan akibat menyatakan perubahan satu faktor menghasilkan perubahan pada faktor lain. Eksperimen yang dijalankan dengan baik, menggunakan penugasan rawak dan kumpulan perbandingan yang sesuai, biasanya memberikan bukti sebab-akibat yang lebih kukuh berbanding pemerhatian biasa.",
  confounderTitle: "Berwaspada terhadap faktor pengeliru",
  confounderText:
    "Faktor ketiga boleh berkaitan dengan kedua-dua pemboleh ubah lalu membuatkannya kelihatan berhubung. Contohnya, jadual sekolah yang padat mungkin berkaitan dengan masa skrin dan tempoh tidur. Semak faktor seperti ini sebelum membuat kesimpulan.",
  designTitle: "Jenis reka bentuk kajian",
  checklistTitle: "Senarai semak membaca laporan",
  checklist: [
    "Siapakah yang dikaji, berapa ramai, dan bagaimana mereka dipilih?",
    "Adakah kajian hanya memerhati, atau memberikan rawatan dengan kumpulan perbandingan?",
    "Bolehkah faktor pengeliru, data hilang atau kaedah pengukuran mempengaruhi hasil?",
    "Apakah saiz kesan dan sejauh mana anggarannya tidak pasti?",
    "Adakah kesimpulan laporan melangkaui data yang dikumpulkan?",
  ],
  reportTitle: "Pelaporan yang jelas dan bertanggungjawab",
  reportSteps: [
    "Nyatakan kumpulan, pemboleh ubah, tempoh dan ukuran yang benar-benar diperhatikan.",
    "Laporkan arah dan saiz hubungan atau perbezaan; jangan menonjolkan satu angka sahaja.",
    "Terangkan batasan sampel, reka bentuk dan ketidakpastian.",
    "Pilih perkataan yang sesuai: gunakan “berasosiasi” bagi pemerhatian; nyatakan “memberi kesan” hanya jika bukti dan reka bentuk menyokongnya.",
  ],
  significanceTitle: "Signifikan tidak semestinya besar",
  significanceText:
    "Nilai p yang kecil tidak semestinya bermaksud kesannya besar atau penting dalam kehidupan seharian. Hasil yang tidak signifikan secara statistik juga tidak membuktikan kesannya sifar. Teliti saiz kesan, selang keyakinan, mutu kajian dan konteks.",
  visualTitle: "Studio Audit Dakwaan",
  visualInstructions:
    "Pilih reka bentuk kajian dan dakwaan untuk diuji. Perhatikan perubahan rajah, kemudian semak sama ada kesimpulan sepadan dengan bukti. Tekan Main atau Langkah seterusnya untuk menelusuri audit.",
  plotAria:
    "Rajah interaktif yang menunjukkan faktor pengeliru dalam kajian pemerhatian atau penugasan rawak dalam eksperimen.",
  observationalLabel: "Kajian pemerhatian",
  randomizedLabel: "Eksperimen rawak",
  claimTitle: "Ayat yang akan disemak",
  associationClaim: "Kedua-dua pemboleh ubah berasosiasi",
  causalClaim: "Pemboleh ubah pertama menyebabkan perubahan pada pemboleh ubah kedua",
  diagramCause: "Faktor lain",
  diagramX: "Pemboleh ubah X",
  diagramY: "Pemboleh ubah Y",
  diagramAssignment: "Penugasan rawak",
  diagramTreatment: "Rawatan",
  diagramOutcome: "Hasil",
  associationArrow: "Asosiasi yang diperhatikan",
  causalArrow: "Kesan rawatan",
  diagnosisTitle: "Hasil audit",
  observationalAssociation:
    "Kesimpulan ini sesuai untuk data pemerhatian: laporkan asosiasi dalam kumpulan yang dikaji. Jangan menyatakan X sebagai punca Y tanpa bukti tambahan.",
  observationalCausation:
    "Dakwaan ini terlalu jauh. Kajian pemerhatian boleh menemukan asosiasi, tetapi faktor pengeliru atau arah pengaruh yang belum jelas mungkin menerangkan corak tersebut.",
  randomizedAssociation:
    "Ayat ini selamat, tetapi belum menyampaikan semua bukti. Jika penugasan rawak dan eksperimen dijalankan dengan baik, kesan rawatan juga boleh dibincangkan dengan menyatakan konteks dan batasannya.",
  randomizedCausation:
    "Eksperimen rawak memberikan sokongan yang lebih kukuh untuk dakwaan kesan rawatan. Hadkan kesimpulan kepada rawatan, peserta dan keadaan yang dikaji; semak juga saiz kesan serta ketidakpastiannya.",
  stagesTitle: "Peringkat audit",
  stages: [
    "Kenal pasti corak yang benar-benar kelihatan dalam data.",
    "Semak reka bentuk, sampel dan faktor lain yang mungkin berperanan.",
    "Tulis kesimpulan dengan tahap kepastian yang sepadan dengan bukti.",
  ],
  play: "Main simulasi",
  pause: "Jeda simulasi",
  next: "Langkah seterusnya",
  reset: "Tetapkan semula",
  examplesTitle: "Contoh dan Perbincangan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  questionLabel: "Soalan",
  discussionLabel: "Perbincangan langkah demi langkah",
  answerLabel: "Kesimpulan",
  examples: [
    {
      title: "Asosiasi bukan bukti sebab dan akibat",
      prompt:
        "Tinjauan terhadap pelajar menemukan hubungan antara masa skrin pada waktu malam dengan tempoh tidur. Pekali korelasinya ditunjukkan di bawah. Apakah kesimpulan yang boleh dibuat?",
      questionMath: "n=80,\\quad r=-0.72",
      steps: [
        "Tanda negatif menunjukkan arah hubungan yang berlawanan.",
        "Nilai mutlak korelasi agak hampir dengan 1, maka corak linear dalam kumpulan ini agak kuat.",
        "Tinjauan memerhatikan tabiat; tiada rawatan yang ditugaskan secara rawak.",
        "Laporkan asosiasi, bukan dakwaan bahawa masa skrin pasti menyebabkan tidur lebih singkat.",
      ],
      math: [
        "r<0",
        "|r|=0.72",
        "n=80",
        "r=-0.72",
      ],
      answerMath: "r=-0.72",
      conclusion:
        "Dalam kalangan 80 pelajar yang ditinjau, masa skrin malam dan tempoh tidur mempunyai asosiasi linear negatif yang agak kuat. Hasil ini sahaja belum membuktikan masa skrin menyebabkan tidur lebih singkat; jadual, tabiat atau faktor lain mungkin turut berperanan.",
    },
    {
      title: "Menilai eksperimen dengan kumpulan perbandingan",
      prompt:
        "Seramai 60 peserta ditempatkan secara rawak ke dalam dua kumpulan. Kumpulan yang menerima rehat regangan memperoleh skor fokus purata 82, manakala kumpulan perbandingan memperoleh 77. Apakah tafsiran yang wajar?",
      questionMath: "n_1=n_2=30,\\quad\\bar{y}_1=82,\\quad\\bar{y}_0=77",
      steps: [
        "Pastikan kumpulan dibentuk melalui penugasan rawak, bukan pilihan peserta sendiri.",
        "Hitung beza skor purata antara kumpulan rawatan dengan kumpulan perbandingan.",
        "Penugasan rawak membantu mengimbangkan faktor lain, lalu memberikan bukti kesan rawatan yang lebih kukuh.",
        "Tanpa ukuran ketidakpastian dan butiran pelaksanaan, jangan menyatakan kesannya pasti atau terpakai kepada semua orang.",
      ],
      math: [
        "n_1=n_0=30",
        "82-77=5",
        "\\bar{y}_1-\\bar{y}_0=5",
        "\\Delta=5",
      ],
      answerMath: "\\bar{y}_1-\\bar{y}_0=5",
      conclusion:
        "Dalam eksperimen ini, kumpulan rehat regangan memperoleh skor fokus purata lima mata lebih tinggi. Penugasan rawak menyokong tafsiran kesan rawatan, tetapi kita masih perlu meneliti variasi hasil, selang keyakinan, pematuhan peserta dan populasi yang dikaji.",
    },
    {
      title: "Membaca anggaran, ketidakpastian dan batas laporan",
      prompt:
        "Laporan daripada sebuah sekolah menyatakan program belajar baharu meningkatkan skor purata. Anggaran perbezaan dan ringkasan statistik diberikan di bawah. Nilai dakwaan serta batas generalisasinya.",
      questionMath:
        "n=240,\\quad\\widehat{\\Delta}=1.2,\\quad IC_{95\\%}=[-0.4,2.8],\\quad p=0.14",
      steps: [
        "Selang keyakinan merangkumi sifar, maka data ini belum memberikan bukti kukuh tentang perbezaan purata pada aras ujian 5%.",
        "Nilai p sebanyak 0.14 bukan kebarangkalian bahawa program itu tiada kesan; itulah bukan maksud nilai p.",
        "Selang itu masih membenarkan kemungkinan penurunan kecil atau kenaikan sehingga 2.8 mata, jadi kesan yang munasabah belum dipastikan.",
        "Oleh sebab sampel datang daripada sebuah sekolah, hasilnya tidak terus mewakili sekolah atau kumpulan lain.",
      ],
      math: [
        "-0.4\\le\\Delta\\le2.8",
        "0\\in[-0.4,2.8]",
        "p=0.14>0.05",
        "n=240",
      ],
      answerMath: "\\widehat{\\Delta}=1.2,\\quad0\\in[-0.4,2.8]",
      conclusion:
        "Laporan wajar menyatakan anggaran peningkatan 1.2 mata bersama selang keyakinan yang masih merangkumi sifar. Hasil ini belum memastikan sama ada kesan wujud atau tidak, dan dapatan daripada sebuah sekolah perlu diuji sebelum digeneralisasikan.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Petua pantas",
  tip:
    "Setiap kali membaca perkataan “menyebabkan”, berhenti seketika dan tanya: adakah terdapat penugasan rawak, kumpulan perbandingan serta semakan faktor lain? Kemudian cari saiz kesan dan julat ketidakpastiannya.",
  outroTitle: "Jadilah penyiasat laporan!",
  outro:
    "Cuba beberapa gabungan di Studio Audit Dakwaan. Bolehkah kamu menulis semula dakwaan yang terlalu yakin menjadi laporan yang tepat, menarik dan jujur tentang batas data?",
};

const ja: LessonCopy = {
  title: "データを批判的に読み解く：関連・因果関係・統計レポート",
  eyebrow: "2変量統計 · 高校アニメーション教材",
  intro:
    "2つのことが一緒に変化しても、一方がもう一方の原因とは限りません。研究方法を確かめ、隠れた要因を探し、証拠に合った結論を組み立てるデータ探偵になりましょう！",
  back: "2変量統計に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "関連とは、データの中で2つの変数が一緒に変化することです。因果関係を結論づけるには、適切な研究デザイン、よい測定、ほかの要因への検討による強い証拠が必要です。統計レポートは標本数、不確実性、対象者も確かめて読みましょう。",
  associationTitle: "関連：一緒に見られる変化",
  associationText:
    "一方の変数の変化がもう一方の変化と結び付いているとき、2つには関連があります。このパターンは手掛かりになりますが、原因までは示しません。",
  causeTitle: "因果関係：より強い主張",
  causeText:
    "因果関係の主張は、一つの要因の変化が別の要因の変化を生み出すという意味です。無作為割り付けと適切な比較群を備えた、よく行われた実験は、通常の観察より強い因果の証拠を示します。",
  confounderTitle: "交絡要因に注意",
  confounderText:
    "第三の要因が両方の変数に関係し、2つが結び付いているように見せることがあります。たとえば、学校の忙しい日程は、画面を見る時間と睡眠時間の両方に関係するかもしれません。結論の前にこうした要因を確認しましょう。",
  designTitle: "研究デザイン",
  checklistTitle: "レポートを読むチェックリスト",
  checklist: [
    "誰を何人調べ、どのように選んだのでしょうか。",
    "観察だけの研究ですか。それとも比較群を設けて介入しましたか。",
    "交絡要因、欠測データ、測定方法が結果に影響する可能性はありますか。",
    "効果の大きさはどれくらいで、推定の不確実性はどれくらいですか。",
    "レポートの結論は、集めたデータの範囲を超えていませんか。",
  ],
  reportTitle: "明確で責任ある報告",
  reportSteps: [
    "実際に調べた集団、変数、期間、測定値を示します。",
    "関連や差の方向と大きさを報告し、一つの数値だけを強調しません。",
    "標本、研究デザイン、不確実性の限界を説明します。",
    "観察では「関連する」と表現し、「影響を与える」はデザインと証拠が支える場合だけ使います。",
  ],
  significanceTitle: "有意でも大きいとは限らない",
  significanceText:
    "小さいp値は、効果が大きい、または日常生活で重要だという意味ではありません。統計的に有意でない結果も、効果が必ずゼロだと証明するわけではありません。効果量、信頼区間、研究の質、文脈を見ましょう。",
  visualTitle: "主張チェック・スタジオ",
  visualInstructions:
    "研究デザインと確認したい主張を選びます。変化する図を見て、結論が証拠に見合うか確認しましょう。「再生」または「次のステップ」で監査の流れをたどれます。",
  plotAria:
    "観察研究の交絡要因、または実験の無作為割り付けを示すインタラクティブな図。",
  observationalLabel: "観察研究",
  randomizedLabel: "無作為化実験",
  claimTitle: "確認する主張",
  associationClaim: "2つの変数には関連がある",
  causalClaim: "最初の変数が2番目の変数の変化を引き起こす",
  diagramCause: "別の要因",
  diagramX: "変数X",
  diagramY: "変数Y",
  diagramAssignment: "無作為割り付け",
  diagramTreatment: "介入",
  diagramOutcome: "結果",
  associationArrow: "観察された関連",
  causalArrow: "介入の効果",
  diagnosisTitle: "監査結果",
  observationalAssociation:
    "この結論は観察データに合っています。調べた集団で関連があったと報告できます。追加の証拠なしにXをYの原因と呼ぶのは避けましょう。",
  observationalCausation:
    "主張が強すぎます。観察研究で関連は見つけられますが、交絡要因や影響の方向が不明なことがパターンを説明する可能性があります。",
  randomizedAssociation:
    "この表現は安全ですが、証拠を十分に伝えていません。無作為割り付けと実験が適切に行われたなら、文脈と限界を示したうえで介入の効果も論じられます。",
  randomizedCausation:
    "無作為化実験は介入効果の主張をより強く支えます。結論は調べた介入、参加者、条件の範囲にとどめ、効果量と不確実性も確認しましょう。",
  stagesTitle: "監査のステップ",
  stages: [
    "データに実際に見られるパターンを見つけます。",
    "研究デザイン、標本、関係しそうな要因を確認します。",
    "証拠に合った確かさで結論を書きます。",
  ],
  play: "シミュレーション再生",
  pause: "一時停止",
  next: "次のステップ",
  reset: "リセット",
  examplesTitle: "例題と解説",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  questionLabel: "問題",
  discussionLabel: "段階ごとの解説",
  answerLabel: "結論",
  examples: [
    {
      title: "関連は因果関係の証明ではない",
      prompt:
        "生徒への調査で、夜間の画面視聴時間と睡眠時間の関係が見つかりました。相関係数は次のとおりです。何が結論できますか。",
      questionMath: "n=80,\\quad r=-0.72",
      steps: [
        "負の符号は反対方向の関係を示します。",
        "相関の絶対値は1にかなり近く、この集団の線形パターンは比較的強いといえます。",
        "調査は習慣を観察したもので、介入は無作為に割り付けられていません。",
        "関連を報告し、画面視聴が睡眠時間を必ず短くすると断定しないようにします。",
      ],
      math: [
        "r<0",
        "|r|=0.72",
        "n=80",
        "r=-0.72",
      ],
      answerMath: "r=-0.72",
      conclusion:
        "調査した80人では、夜間の画面視聴時間と睡眠時間に比較的強い負の線形関連があります。この結果だけでは画面視聴が睡眠を短くすると証明できず、日程や習慣など別の要因も関係するかもしれません。",
    },
    {
      title: "比較群のある実験を評価する",
      prompt:
        "60人を無作為に2群へ割り付けました。ストレッチ休憩を受けた群の集中度平均は82、比較群は77でした。妥当な解釈は何でしょうか。",
      questionMath: "n_1=n_2=30,\\quad\\bar{y}_1=82,\\quad\\bar{y}_0=77",
      steps: [
        "参加者の自己選択ではなく、無作為割り付けで群を作ったか確認します。",
        "介入群と比較群の平均点の差を計算します。",
        "無作為割り付けは他の要因の偏りを抑え、介入効果の証拠を強めます。",
        "不確実性や実施方法の情報がなければ、効果が確実、または全員に当てはまるとは言いません。",
      ],
      math: [
        "n_1=n_0=30",
        "82-77=5",
        "\\bar{y}_1-\\bar{y}_0=5",
        "\\Delta=5",
      ],
      answerMath: "\\bar{y}_1-\\bar{y}_0=5",
      conclusion:
        "この実験では、ストレッチ休憩群の集中度平均が5点高くなりました。無作為割り付けは介入効果の解釈を支えますが、結果のばらつき、信頼区間、参加者の実施状況、対象集団の範囲も確認が必要です。",
    },
    {
      title: "推定値・不確実性・報告の限界を読む",
      prompt:
        "ある学校の報告は、新しい学習プログラムで平均点が上がったと述べています。推定差と統計の要約は次のとおりです。主張と一般化の限界を評価しましょう。",
      questionMath:
        "n=240,\\quad\\widehat{\\Delta}=1.2,\\quad 95\\%\\,CI=[-0.4,2.8],\\quad p=0.14",
      steps: [
        "信頼区間は0を含むため、5%水準で平均差があるという強い証拠は得られていません。",
        "p値0.14は、プログラムに効果がない確率ではありません。それはp値の意味ではありません。",
        "区間には小さな低下から2.8点の上昇まで含まれるため、あり得る効果はまだ定まっていません。",
        "標本が1校から集められたので、他の学校や集団にそのまま当てはまるとは限りません。",
      ],
      math: [
        "-0.4\\le\\Delta\\le2.8",
        "0\\in[-0.4,2.8]",
        "p=0.14>0.05",
        "n=240",
      ],
      answerMath: "\\widehat{\\Delta}=1.2,\\quad0\\in[-0.4,2.8]",
      conclusion:
        "報告では、推定上昇1.2点と、0を含む信頼区間を併記するのが適切です。この結果だけでは効果の有無は確定せず、他校へ一般化する前に追加の検証が必要です。",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "コツ",
  tip:
    "「原因」という言葉を見たら、無作為割り付け、比較群、ほかの要因の確認があったか考えましょう。次に効果量と不確実性の幅を探します。",
  outroTitle: "レポート探偵になろう！",
  outro:
    "主張チェック・スタジオでいろいろな組み合わせを試しましょう。強すぎる主張を、正確で読みやすく、データの限界にも誠実な報告に書き換えられますか。",
};

const zhCN: LessonCopy = {
  title: "批判性解读数据：关联、因果与统计报告",
  eyebrow: "双变量统计 · 高中动画教材",
  intro:
    "两件事同时变化，不代表其中一件导致了另一件。来当数据侦探吧：检查研究设计，寻找隐藏因素，再写出与证据相称的结论！",
  back: "返回双变量统计",
  summaryTitle: "核心要点",
  summary:
    "关联表示两个变量在数据中共同变化。要得出因果结论，需要可靠的研究设计、准确的测量以及对其他因素的考察。阅读统计报告时，也要检查样本量、不确定性和研究对象。",
  associationTitle: "关联：一起出现的变化",
  associationText:
    "一个变量的变化与另一个变量的变化有关时，两者存在关联。这种模式能提供线索，却不能说明原因是什么。",
  causeTitle: "因果：更强的判断",
  causeText:
    "因果判断表示一个因素的变化会带来另一个因素的变化。设计良好、采用随机分配并设有合适对照组的实验，通常比单纯观察提供更强的因果证据。",
  confounderTitle: "留意混杂因素",
  confounderText:
    "第三个因素可能同时关联两个变量，使它们看起来彼此有关。例如，紧张的学校日程可能同时关联屏幕使用时间和睡眠时长。下结论前要检查这类因素。",
  designTitle: "研究设计",
  checklistTitle: "阅读报告检查清单",
  checklist: [
    "研究了谁、人数多少，他们是如何选出的？",
    "研究只是观察，还是设置对照组并实施了干预？",
    "混杂因素、缺失数据或测量方法会影响结果吗？",
    "效应有多大，估计有多不确定？",
    "报告结论是否超出了实际收集的数据范围？",
  ],
  reportTitle: "清楚且负责任地报告",
  reportSteps: [
    "说明实际观察的群体、变量、时间段和测量指标。",
    "报告关联或差异的方向和大小，不要只突出一个数字。",
    "解释样本、研究设计和不确定性的限制。",
    "选择恰当措辞：观察研究用“有关联”；只有设计和证据支持时才说“产生影响”。",
  ],
  significanceTitle: "显著不代表效应大",
  significanceText:
    "较小的p值不自动表示效应很大或对日常生活很重要。统计上不显著也不能证明效应一定为零。还要查看效应大小、置信区间、研究质量和具体背景。",
  visualTitle: "结论审查工作室",
  visualInstructions:
    "选择研究设计和要检查的结论。观察图示变化，再判断结论是否与证据相符。点击“播放”或“下一步”来走完审查过程。",
  plotAria:
    "交互图示：展示观察研究中的混杂因素，或实验中的随机分配。",
  observationalLabel: "观察性研究",
  randomizedLabel: "随机实验",
  claimTitle: "要检查的说法",
  associationClaim: "两个变量存在关联",
  causalClaim: "第一个变量导致第二个变量发生变化",
  diagramCause: "其他因素",
  diagramX: "变量X",
  diagramY: "变量Y",
  diagramAssignment: "随机分配",
  diagramTreatment: "干预",
  diagramOutcome: "结果",
  associationArrow: "观察到的关联",
  causalArrow: "干预效果",
  diagnosisTitle: "审查结果",
  observationalAssociation:
    "这个结论适用于观察数据：可以报告研究对象中存在关联。没有额外证据时，不要称X是Y的原因。",
  observationalCausation:
    "这个说法超出了证据。观察研究可以发现关联，但混杂因素或不明确的影响方向也可能解释这种模式。",
  randomizedAssociation:
    "这种说法稳妥，但没有表达全部证据。如果随机分配和实验执行良好，也可以讨论干预可能产生的影响，同时说明背景和局限。",
  randomizedCausation:
    "随机实验能更有力地支持干预效果的说法。结论仍应限于研究的干预、参与者和条件，并检查效应大小及不确定性。",
  stagesTitle: "审查步骤",
  stages: [
    "找出数据中实际呈现的模式。",
    "检查研究设计、样本和可能起作用的其他因素。",
    "按照证据所支持的确定程度撰写结论。",
  ],
  play: "播放模拟",
  pause: "暂停模拟",
  next: "下一步",
  reset: "重置",
  examplesTitle: "例题与解析",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  questionLabel: "题目",
  discussionLabel: "分步解析",
  answerLabel: "结论",
  examples: [
    {
      title: "关联不等于因果证明",
      prompt:
        "一项针对学生的调查发现，夜间屏幕使用时间与睡眠时长有关。相关系数如下。可以得出什么结论？",
      questionMath: "n=80,\\quad r=-0.72",
      steps: [
        "负号表示两个变量的变化方向相反。",
        "相关系数的绝对值较接近1，因此该群体中的线性模式较强。",
        "调查观察了习惯，没有随机分配任何干预。",
        "应报告关联，而不是断言屏幕使用一定导致睡眠时间缩短。",
      ],
      math: [
        "r<0",
        "|r|=0.72",
        "n=80",
        "r=-0.72",
      ],
      answerMath: "r=-0.72",
      conclusion:
        "在接受调查的80名学生中，夜间屏幕使用时间与睡眠时长存在较强的负线性关联。仅凭这一结果不能证明屏幕使用导致睡眠缩短；日程、习惯或其他因素也可能起作用。",
    },
    {
      title: "评估设有对照组的实验",
      prompt:
        "60名参与者被随机分到两组。进行伸展休息的组，专注度平均分为82；对照组为77。合理的解释是什么？",
      questionMath: "n_1=n_2=30,\\quad\\bar{y}_1=82,\\quad\\bar{y}_0=77",
      steps: [
        "确认分组来自随机分配，而非参与者自行选择。",
        "计算干预组和对照组的平均分差。",
        "随机分配有助于平衡其他因素，因此能提供更强的干预效果证据。",
        "缺少不确定性指标和实施细节时，不要声称效果确定或适用于所有人。",
      ],
      math: [
        "n_1=n_0=30",
        "82-77=5",
        "\\bar{y}_1-\\bar{y}_0=5",
        "\\Delta=5",
      ],
      answerMath: "\\bar{y}_1-\\bar{y}_0=5",
      conclusion:
        "在这项实验中，伸展休息组的专注度平均分高出5分。随机分配支持对干预效果的解释，但仍应查看结果变化、置信区间、参与者执行情况和研究对象范围。",
    },
    {
      title: "解读估计值、不确定性和报告边界",
      prompt:
        "一份来自某所学校的报告称，新学习项目提高了平均分。估计差值和统计摘要如下。请评估该说法及其推广范围。",
      questionMath:
        "n=240,\\quad\\widehat{\\Delta}=1.2,\\quad 95\\%\\,CI=[-0.4,2.8],\\quad p=0.14",
      steps: [
        "置信区间包含0，因此在5%的检验水平下，数据尚未提供平均差异的有力证据。",
        "p值0.14不是项目没有效果的概率；这不是p值的含义。",
        "区间仍包括小幅下降和最高2.8分的上升，因此合理效应尚未确定。",
        "样本来自一所学校，结果不会自动代表其他学校或群体。",
      ],
      math: [
        "-0.4\\le\\Delta\\le2.8",
        "0\\in[-0.4,2.8]",
        "p=0.14>0.05",
        "n=240",
      ],
      answerMath: "\\widehat{\\Delta}=1.2,\\quad0\\in[-0.4,2.8]",
      conclusion:
        "报告应同时说明估计提高1.2分以及仍包含0的置信区间。结果尚不能确定是否存在效果；推广到其他学校之前，需要进一步验证。",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "小窍门",
  tip:
    "每当看到“导致”这个词，先问：是否随机分配、设置对照组并检查了其他因素？然后再找效应大小和不确定性范围。",
  outroTitle: "做一名报告侦探！",
  outro:
    "在结论审查工作室里尝试不同组合。你能把过于肯定的说法改写成准确、有趣又诚实说明数据局限的报告吗？",
};

const ru: LessonCopy = {
  title: "Критическая интерпретация данных: связь, причинность и статистические отчёты",
  eyebrow: "ДВУМЕРНАЯ СТАТИСТИКА · АНИМИРОВАННЫЙ УЧЕБНИК ДЛЯ СТАРШЕЙ ШКОЛЫ",
  intro:
    "Если два явления меняются вместе, это ещё не значит, что одно вызывает другое. Станьте детективом данных: проверьте дизайн исследования, найдите скрытые факторы и сформулируйте вывод по силе доказательств!",
  back: "Назад к двумерной статистике",
  summaryTitle: "Главное",
  summary:
    "Связь означает, что две переменные изменяются совместно в данных. Для вывода о причинности нужны более сильные доказательства: надёжный дизайн исследования, качественные измерения и учёт других факторов. Читая статистический отчёт, проверяйте размер выборки, неопределённость и то, кого изучали.",
  associationTitle: "Связь: изменения наблюдаются вместе",
  associationText:
    "Если изменение одной переменной связано с изменением другой, между ними есть связь. Такая закономерность подсказывает направление поиска, но не объясняет причину.",
  causeTitle: "Причинность: более сильное утверждение",
  causeText:
    "Причинное утверждение означает, что изменение одного фактора приводит к изменению другого. Хорошо проведённый эксперимент со случайным распределением и подходящей группой сравнения обычно даёт более убедительные причинные доказательства, чем простое наблюдение.",
  confounderTitle: "Учитывайте смешивающие факторы",
  confounderText:
    "Третий фактор может быть связан с обеими переменными и создавать видимость связи между ними. Например, напряжённое школьное расписание может быть связано и с временем у экрана, и с продолжительностью сна. Проверьте такие факторы, прежде чем делать вывод.",
  designTitle: "Дизайн исследования",
  checklistTitle: "Памятка для чтения отчёта",
  checklist: [
    "Кого изучали, сколько было участников и как их отбирали?",
    "Исследователи только наблюдали или назначали воздействие и использовали группу сравнения?",
    "Могли ли смешивающие факторы, пропущенные данные или методы измерения повлиять на результат?",
    "Каков размер эффекта и насколько неопределённа оценка?",
    "Не выходит ли вывод отчёта за пределы собранных данных?",
  ],
  reportTitle: "Ясный и ответственный отчёт",
  reportSteps: [
    "Укажите изученную группу, переменные, период и фактически измеренные показатели.",
    "Сообщайте направление и размер связи или различия, а не только одно число.",
    "Объясняйте ограничения выборки, дизайна и неопределённости.",
    "Выбирайте точные слова: для наблюдений пишите «связано»; об «эффекте» говорите, только если это подтверждают дизайн и данные.",
  ],
  significanceTitle: "Значимость не всегда означает большой эффект",
  significanceText:
    "Малое значение p не означает автоматически, что эффект велик или важен в повседневной жизни. Статистически незначимый результат также не доказывает, что эффект равен нулю. Учитывайте размер эффекта, доверительный интервал, качество исследования и контекст.",
  visualTitle: "Студия проверки утверждений",
  visualInstructions:
    "Выберите дизайн исследования и утверждение для проверки. Следите за изменением схемы и оцените, соответствует ли вывод доказательствам. Нажмите «Пуск» или «Следующий шаг», чтобы пройти проверку.",
  plotAria:
    "Интерактивная схема показывает смешивающий фактор в наблюдательном исследовании или случайное распределение в эксперименте.",
  observationalLabel: "Наблюдательное исследование",
  randomizedLabel: "Рандомизированный эксперимент",
  claimTitle: "Проверяемое утверждение",
  associationClaim: "Между переменными есть связь",
  causalClaim: "Первая переменная вызывает изменение второй",
  diagramCause: "Другой фактор",
  diagramX: "Переменная X",
  diagramY: "Переменная Y",
  diagramAssignment: "Случайное распределение",
  diagramTreatment: "Воздействие",
  diagramOutcome: "Результат",
  associationArrow: "Наблюдаемая связь",
  causalArrow: "Эффект воздействия",
  diagnosisTitle: "Результат проверки",
  observationalAssociation:
    "Такой вывод подходит для наблюдательных данных: сообщите о связи в изученной группе. Не называйте X причиной Y без дополнительных доказательств.",
  observationalCausation:
    "Утверждение слишком сильное. Наблюдательное исследование выявляет связи, но закономерность могут объяснять смешивающие факторы или неясное направление влияния.",
  randomizedAssociation:
    "Формулировка осторожная, но не отражает все доказательства. Если случайное распределение и эксперимент проведены хорошо, можно также обсуждать возможный эффект воздействия, указав контекст и ограничения.",
  randomizedCausation:
    "Рандомизированный эксперимент убедительнее поддерживает утверждение об эффекте воздействия. Ограничьте вывод изученными воздействием, участниками и условиями; проверьте также размер эффекта и неопределённость.",
  stagesTitle: "Этапы проверки",
  stages: [
    "Найдите закономерность, которая действительно видна в данных.",
    "Проверьте дизайн, выборку и другие возможные факторы.",
    "Сформулируйте вывод с уверенностью, соответствующей доказательствам.",
  ],
  play: "Запустить симуляцию",
  pause: "Приостановить",
  next: "Следующий шаг",
  reset: "Сбросить",
  examplesTitle: "Примеры с решениями",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  questionLabel: "Задание",
  discussionLabel: "Решение по шагам",
  answerLabel: "Вывод",
  examples: [
    {
      title: "Связь не доказывает причинность",
      prompt:
        "Опрос учащихся выявил связь между временем у экрана вечером и продолжительностью сна. Коэффициент корреляции указан ниже. Какой вывод допустим?",
      questionMath: "n=80,\\quad r=-0.72",
      steps: [
        "Отрицательный знак указывает на противоположное направление связи.",
        "Модуль корреляции довольно близок к 1, поэтому линейная закономерность в этой группе достаточно сильная.",
        "Опрос наблюдал за привычками; воздействие случайным образом не назначалось.",
        "Сообщите о связи, но не утверждайте, что время у экрана обязательно сокращает сон.",
      ],
      math: [
        "r<0",
        "|r|=0.72",
        "n=80",
        "r=-0.72",
      ],
      answerMath: "r=-0.72",
      conclusion:
        "У 80 опрошенных учащихся время у экрана вечером имеет достаточно сильную отрицательную линейную связь с продолжительностью сна. Сам по себе этот результат не доказывает, что экран сокращает сон: могут влиять расписание, привычки и другие факторы.",
    },
    {
      title: "Оценка эксперимента с группой сравнения",
      prompt:
        "60 участников случайным образом распределили в две группы. Средний балл концентрации в группе с перерывом на растяжку составил 82, а в группе сравнения — 77. Как это разумно истолковать?",
      questionMath: "n_1=n_2=30,\\quad\\bar{y}_1=82,\\quad\\bar{y}_0=77",
      steps: [
        "Убедитесь, что группы сформировали случайным распределением, а не самостоятельным выбором участников.",
        "Найдите разность средних баллов группы воздействия и группы сравнения.",
        "Случайное распределение помогает уравновесить другие факторы и усиливает доказательства эффекта воздействия.",
        "Без оценки неопределённости и подробностей проведения не утверждайте, что эффект гарантирован или применим ко всем.",
      ],
      math: [
        "n_1=n_0=30",
        "82-77=5",
        "\\bar{y}_1-\\bar{y}_0=5",
        "\\Delta=5",
      ],
      answerMath: "\\bar{y}_1-\\bar{y}_0=5",
      conclusion:
        "В этом эксперименте средний балл концентрации в группе с перерывом на растяжку был на 5 баллов выше. Случайное распределение поддерживает интерпретацию эффекта воздействия, но также нужно оценить разброс, доверительный интервал, соблюдение условий и изученную популяцию.",
    },
    {
      title: "Оценка результатов, неопределённости и границ отчёта",
      prompt:
        "В отчёте одной школы говорится, что новая программа повысила средний балл. Оценка разности и статистическая сводка приведены ниже. Оцените утверждение и возможность обобщения.",
      questionMath:
        "n=240,\\quad\\widehat{\\Delta}=1.2,\\quad 95\\%\\,CI=[-0.4,2.8],\\quad p=0.14",
      steps: [
        "Доверительный интервал включает ноль, поэтому данные не дают убедительных доказательств средней разницы на уровне проверки 5%.",
        "Значение p=0.14 — не вероятность того, что программа не действует; таково не значение p.",
        "Интервал допускает небольшое снижение и повышение до 2.8 балла, поэтому возможный эффект пока не определён.",
        "Поскольку выборка взята из одной школы, результат автоматически не относится к другим школам или группам.",
      ],
      math: [
        "-0.4\\le\\Delta\\le2.8",
        "0\\in[-0.4,2.8]",
        "p=0.14>0.05",
        "n=240",
      ],
      answerMath: "\\widehat{\\Delta}=1.2,\\quad0\\in[-0.4,2.8]",
      conclusion:
        "В отчёте следует указать оценённое повышение на 1.2 балла и доверительный интервал, включающий ноль. Результат не позволяет установить наличие или отсутствие эффекта, а выводы одной школы нужно проверить, прежде чем обобщать.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Полезный совет",
  tip:
    "Увидев слово «вызывает», спросите себя: было ли случайное распределение, группа сравнения и проверка других факторов? Затем найдите размер эффекта и диапазон неопределённости.",
  outroTitle: "Станьте детективом отчётов!",
  outro:
    "Попробуйте разные сочетания в студии проверки утверждений. Сможете превратить слишком смелую фразу в точный, интересный и честный отчёт с учётом ограничений данных?",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

const localizeFormula = (formula: string, language: Language) =>
  language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}$2")
    : formula;

const difficultyStyles = [
  "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  "border-amber-300/25 bg-amber-300/10 text-amber-100",
  "border-rose-300/25 bg-rose-300/10 text-rose-100",
];

type StudyDesign = "observational" | "randomized";
type ClaimKind = "association" | "causation";

const ClaimAuditStudio = ({
  copy,
}: {
  copy: LessonCopy;
}) => {
  const [design, setDesign] = useState<StudyDesign>("observational");
  const [claim, setClaim] = useState<ClaimKind>("association");
  const [stage, setStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setStage((current) => (current + 1) % copy.stages.length);
    }, 1700);
    return () => window.clearInterval(timer);
  }, [copy.stages.length, isPlaying]);

  const feedbackKey =
    design === "observational"
      ? claim === "association"
        ? "observationalAssociation"
        : "observationalCausation"
      : claim === "association"
        ? "randomizedAssociation"
        : "randomizedCausation";
  const feedback = copy[feedbackKey];

  const reset = () => {
    setDesign("observational");
    setClaim("association");
    setStage(0);
    setIsPlaying(false);
  };

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 shadow-xl">
      <div className="border-b border-white/10 p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2 text-cyan-100">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-display text-xl font-black sm:text-2xl">{copy.visualTitle}</h2>
        </div>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">{copy.visualInstructions}</p>
      </div>

      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-4">
          <fieldset>
            <legend className="mb-2 text-xs font-black uppercase tracking-wider text-indigo-200">
              {copy.designTitle}
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {([
                ["observational", copy.observationalLabel],
                ["randomized", copy.randomizedLabel],
              ] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={design === value}
                  onClick={() => setDesign(value)}
                  className={`rounded-xl border px-3 py-2.5 text-sm font-bold transition ${
                    design === value
                      ? "border-indigo-300/50 bg-indigo-400/20 text-white"
                      : "border-white/10 bg-slate-950/30 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-xs font-black uppercase tracking-wider text-fuchsia-200">
              {copy.claimTitle}
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {([
                ["association", copy.associationClaim],
                ["causation", copy.causalClaim],
              ] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={claim === value}
                  onClick={() => setClaim(value)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-sm font-bold leading-5 transition ${
                    claim === value
                      ? "border-fuchsia-300/50 bg-fuchsia-400/15 text-fuchsia-50"
                      : "border-white/10 bg-slate-950/30 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#07101f] p-2 sm:p-4">
            <svg
              viewBox="0 0 560 250"
              role="img"
              aria-label={copy.plotAria}
              className="mx-auto w-full min-w-[420px] max-w-2xl"
            >
              <defs>
                <marker id="audit-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#67e8f9" />
                </marker>
                <marker id="audit-arrow-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#c4b5fd" />
                </marker>
              </defs>
              {design === "observational" ? (
                <>
                  <path
                    d="M280 78 C245 112 185 128 145 160"
                    fill="none"
                    stroke={stage === 1 ? "#67e8f9" : "#64748b"}
                    strokeWidth={stage === 1 ? 4 : 3}
                    markerEnd="url(#audit-arrow)"
                  />
                  <path
                    d="M280 78 C315 112 375 128 415 160"
                    fill="none"
                    stroke={stage === 1 ? "#67e8f9" : "#64748b"}
                    strokeWidth={stage === 1 ? 4 : 3}
                    markerEnd="url(#audit-arrow)"
                  />
                  <path
                    d="M175 178 C245 222 315 222 385 178"
                    fill="none"
                    stroke={stage === 0 ? "#c4b5fd" : "#475569"}
                    strokeWidth={stage === 0 ? 4 : 2}
                    strokeDasharray="7 7"
                    markerEnd="url(#audit-arrow-violet)"
                  />
                  <g className={stage === 1 ? "animate-pulse" : ""}>
                    <rect x="205" y="24" width="150" height="54" rx="18" fill="#f97316" />
                    <text x="280" y="57" textAnchor="middle" fill="#fff7ed" fontSize="16" fontWeight="700">
                      {copy.diagramCause}
                    </text>
                  </g>
                  <circle cx="120" cy="174" r="44" fill="#0891b2" />
                  <text x="120" y="180" textAnchor="middle" fill="#ecfeff" fontSize="16" fontWeight="700">
                    {copy.diagramX}
                  </text>
                  <circle cx="440" cy="174" r="44" fill="#7c3aed" />
                  <text x="440" y="180" textAnchor="middle" fill="#f5f3ff" fontSize="16" fontWeight="700">
                    {copy.diagramY}
                  </text>
                  <text x="280" y="238" textAnchor="middle" fill="#c4b5fd" fontSize="13">
                    {copy.associationArrow}
                  </text>
                </>
              ) : (
                <>
                  <path d="M155 126 L230 126" fill="none" stroke="#67e8f9" strokeWidth="4" markerEnd="url(#audit-arrow)" />
                  <path d="M330 126 L405 126" fill="none" stroke="#67e8f9" strokeWidth="4" markerEnd="url(#audit-arrow)" />
                  <rect x="28" y="94" width="132" height="64" rx="18" fill="#0e7490" />
                  <text x="94" y="120" textAnchor="middle" fill="#ecfeff" fontSize="14" fontWeight="700">
                    {copy.diagramAssignment}
                  </text>
                  <text x="94" y="140" textAnchor="middle" fill="#cffafe" fontSize="12">
                    {copy.diagramX}
                  </text>
                  <g className={stage === 1 ? "animate-pulse" : ""}>
                    <rect x="230" y="94" width="100" height="64" rx="18" fill="#7c3aed" />
                    <text x="280" y="132" textAnchor="middle" fill="#f5f3ff" fontSize="15" fontWeight="700">
                      {copy.diagramTreatment}
                    </text>
                  </g>
                  <rect x="405" y="94" width="125" height="64" rx="18" fill="#059669" />
                  <text x="467" y="132" textAnchor="middle" fill="#ecfdf5" fontSize="15" fontWeight="700">
                    {copy.diagramOutcome}
                  </text>
                  {isPlaying && (
                    <circle r="7" fill="#facc15">
                      <animateMotion dur="2.5s" repeatCount="indefinite" path="M160 126 L405 126" />
                    </circle>
                  )}
                  <text x="280" y="198" textAnchor="middle" fill="#a5f3fc" fontSize="13">
                    {copy.causalArrow}
                  </text>
                </>
              )}
            </svg>
          </div>

          <div className="rounded-2xl border border-indigo-300/20 bg-indigo-400/10 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-indigo-200">
              {copy.stagesTitle} · {stage + 1}/{copy.stages.length}
            </p>
            <p className="text-sm leading-6 text-slate-100">{copy.stages[stage]}</p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              aria-label={isPlaying ? copy.pause : copy.play}
              aria-pressed={isPlaying}
              onClick={() => setIsPlaying((playing) => !playing)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500/20 px-2 py-2.5 text-xs font-bold text-cyan-100 ring-1 ring-cyan-300/25 transition hover:bg-cyan-500/30 sm:text-sm"
            >
              {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              <span className="hidden sm:inline">{isPlaying ? copy.pause : copy.play}</span>
            </button>
            <button
              type="button"
              onClick={() => setStage((current) => (current + 1) % copy.stages.length)}
              className="rounded-xl border border-white/10 px-2 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 sm:text-sm"
            >
              {copy.next}
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-2 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {copy.reset}
            </button>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4" aria-live="polite">
            <h3 className="mb-2 font-display font-black text-emerald-100">{copy.diagnosisTitle}</h3>
            <p className="text-sm leading-6 text-emerald-50">{feedback}</p>
          </div>
          <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-amber-100">
              {copy.designTitle}
            </p>
            <p className="text-sm leading-6 text-amber-50">
              {design === "observational" ? copy.confounderText : copy.causeText}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

const ExampleCard = ({
  copy,
  index,
  level,
  language,
}: {
  copy: LessonCopy;
  index: number;
  level: string;
  language: Language;
}) => {
  const example = copy.examples[index];
  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 shadow-lg">
      <div className="border-b border-white/10 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-3 py-1 text-xs font-black ${difficultyStyles[index]}`}>
            {level}
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
            {copy.examplesTitle} {index + 1}
          </span>
        </div>
        <h3 className="text-lg font-black text-white sm:text-xl">{example.title}</h3>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-2xl border border-blue-300/15 bg-blue-400/5 p-4">
          <p className="mb-2 text-xs font-black uppercase tracking-wider text-blue-200">
            {copy.questionLabel}
          </p>
          <p className="text-sm leading-6 text-slate-200">{example.prompt}</p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-blue-300/15 bg-blue-400/5 px-2 py-1 text-center text-blue-50">
            <BlockMath math={localizeFormula(example.questionMath, language)} />
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-wider text-cyan-200">
            {copy.discussionLabel}
          </p>
          <ol className="space-y-3">
            {example.steps.map((step, stepIndex) => (
              <li key={`${example.title}-${stepIndex}`} className="flex gap-3 text-sm leading-6 text-slate-300">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-300/15 text-xs font-black text-cyan-100">
                  {stepIndex + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p>{step}</p>
                  <div className="mt-2 overflow-x-auto rounded-xl border border-cyan-300/15 bg-cyan-300/5 px-2 py-1 text-center text-slate-100">
                    <BlockMath math={localizeFormula(example.math[stepIndex], language)} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
          <p className="mb-1 text-xs font-black uppercase tracking-wider text-emerald-200">
            {copy.answerLabel}
          </p>
          <div className="mb-2 overflow-x-auto text-emerald-50">
            <BlockMath math={localizeFormula(example.answerMath, language)} />
          </div>
          <p className="text-sm leading-6 text-emerald-50">{example.conclusion}</p>
        </div>
      </div>
    </article>
  );
};

const SmaBivariatInterpretasiKritisPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const levels = [copy.easyLabel, copy.mediumLabel, copy.hardLabel];

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-14 pt-20 sm:px-6">
        <header className="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-cyan-950/80 p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
          <div className="absolute -right-8 -top-10 opacity-20" aria-hidden="true">
            <svg viewBox="0 0 180 140" className="w-44">
              <path d="M15 120 L15 18 M15 120 L165 120" stroke="#67e8f9" strokeWidth="3" />
              <path d="M25 92 C52 48 73 112 99 72 S140 37 157 55" fill="none" stroke="#a78bfa" strokeWidth="5" strokeLinecap="round" />
              {[[26, 91], [52, 73], [76, 92], [101, 69], [128, 48], [156, 54]].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#facc15" />
              ))}
              <circle cx="148" cy="27" r="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <circle cx="144" cy="25" r="1.5" fill="#0f172a" />
              <circle cx="152" cy="25" r="1.5" fill="#0f172a" />
              <path d="M144 31 Q148 35 152 31" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-cyan-100 sm:text-xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </div>
            <h1 className="max-w-3xl font-display text-2xl font-black leading-tight text-white sm:text-4xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              {copy.intro}
            </p>
          </div>
        </header>

        <section className="rounded-3xl border border-violet-300/20 bg-violet-500/10 p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-200" aria-hidden="true" />
            <h2 className="font-display text-xl font-black text-violet-100">{copy.summaryTitle}</h2>
          </div>
          <p className="text-sm leading-7 text-slate-200">{copy.summary}</p>
          <div className="my-4 grid gap-3 md:grid-cols-3">
            <article className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4">
              <h3 className="mb-2 font-bold text-cyan-100">{copy.associationTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.associationText}</p>
            </article>
            <article className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4">
              <h3 className="mb-2 font-bold text-fuchsia-100">{copy.causeTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.causeText}</p>
            </article>
            <article className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
              <h3 className="mb-2 font-bold text-amber-100">{copy.confounderTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.confounderText}</p>
            </article>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
              <h3 className="mb-3 font-bold text-emerald-100">{copy.checklistTitle}</h3>
              <ol className="space-y-2 text-sm leading-6 text-slate-200">
                {copy.checklist.map((item, index) => (
                  <li key={item} className="flex gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-300/15 text-xs font-black text-emerald-100">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-indigo-300/20 bg-indigo-400/10 p-4">
              <h3 className="mb-3 font-bold text-indigo-100">{copy.reportTitle}</h3>
              <ol className="space-y-2 text-sm leading-6 text-slate-200">
                {copy.reportSteps.map((item, index) => (
                  <li key={item} className="flex gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-300/15 text-xs font-black text-indigo-100">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-rose-300/20 bg-rose-400/10 p-4">
            <h3 className="mb-2 font-bold text-rose-100">{copy.significanceTitle}</h3>
            <p className="text-sm leading-6 text-slate-200">{copy.significanceText}</p>
          </div>
        </section>

        <ClaimAuditStudio copy={copy} />

        <section>
          <div className="mb-4">
            <h2 className="font-display text-2xl font-black text-white">{copy.examplesTitle}</h2>
          </div>
          <div className="grid gap-4">
            {levels.map((level, index) => (
              <ExampleCard
                key={`${level}-${index}`}
                copy={copy}
                index={index}
                level={level}
                language={language}
              />
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-amber-300/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-xl font-black text-amber-100">{copy.tipTitle}</h2>
          <p className="text-sm leading-7 text-amber-50">{copy.tip}</p>
        </section>

        <section className="rounded-3xl border border-fuchsia-300/20 bg-gradient-to-r from-fuchsia-500/10 to-indigo-500/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-xl font-black text-fuchsia-100">{copy.outroTitle}</h2>
          <p className="text-sm leading-7 text-slate-200">{copy.outro}</p>
        </section>
      </main>
      <div className="pointer-events-none fixed bottom-5 left-5 z-20 hidden md:block">
        <a
          href="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm font-bold text-slate-200 shadow-lg backdrop-blur transition hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {copy.back}
        </a>
      </div>
    </div>
  );
};

export default SmaBivariatInterpretasiKritisPage;
