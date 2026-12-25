import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Pembahasan";

const subjectFor = (number: number) => {
  if (number <= 15) return "Matematika IPA";
  if (number <= 30) return "Biologi";
  if (number <= 45) return "Fisika";
  return "Kimia";
};

export const simakUi2019Ipa314Discussions: Record<
  number,
  TkaPredictionDiscussion
> = Object.fromEntries(
  Array.from({ length: 60 }, (_, index) => {
    const number = index + 1;
    const subject = subjectFor(number);
    return [
      number,
      {
        concept:
          number === 1
            ? "Jari-jari lingkaran tegak lurus garis singgung pada titik singgung. Jumlah akar persamaan kuadrat dapat ditentukan dengan rumus Vieta untuk $y_1+y_2$."
            : number === 2
              ? "Grafik fungsi kuadrat selalu berada di bawah sumbu-$x$ jika koefisien $x^2$ negatif dan diskriminannya negatif."
              : number === 3
                ? "Substitusi dari persamaan linear mengubah sistem menjadi persamaan kuadrat dalam $y$; pasangan penyelesaiannya kemudian digunakan dalam ekspresi yang diminta."
                : number === 4
                  ? "Teorema faktor dan teorema sisa menentukan koefisien polinomial; setelah itu polinomial difaktorkan untuk memperoleh dua faktor linear lainnya."
                    : number === 5
                      ? "Pertidaksamaan rasional melibatkan domain akar, tanda penyebut, dan titik nol pembilang; tanda pada setiap interval menentukan himpunan solusinya."
                      : number === 6
                        ? "Jumlah deret geometri tak hingga ditentukan oleh suku pertama dan rasio, lalu suku-suku barisan geometri memenuhi kuadrat suku tengah sama dengan hasil kali suku tepi."
            : number === 7
              ? "Substitusi $u=\\cos^2\\theta$ mengubah fungsi trigonometri menjadi kuadrat pada interval tertutup $[0,1]$."
              : number === 8
                ? "Limit kombinasi fungsi dengan argumen yang berdekatan ditentukan oleh suku linear perubahan fungsi di sekitar $s$."
              : number === 9
                ? "Teorema dasar kalkulus mengubah integral $f'(x)f(x)$ menjadi selisih kuadrat nilai fungsi pada batas integrasi."
                : number === 10
                  ? "Penampang kubus ditentukan dari perpotongan dua bidang; luas segiempat dapat dihitung sebagai jumlah luas dua segitiga."
                : number === 11
                  ? "Jarak titik ke garis dalam ruang dapat dihitung dari luas jajaran genjang yang dibentuk dua vektor, dibagi panjang vektor arah garis."
                : number === 12
                  ? "Volume prisma adalah luas penampang dikalikan panjang prisma; sudut kemiringan mengubah tinggi dan lebar penampang."
                : number === 13
                  ? "Komponen vektor menentukan koefisien dalam kombinasi linear, sedangkan hasil kali titik dan norma menguji hubungan arah serta panjang."
                  : number === 14
                    ? "Identitas jumlah dan selisih sudut dapat digunakan untuk menguji kesetaraan pernyataan trigonometri."
                    : number === 15
                      ? "Turunan pertama menentukan kemonotonan dan titik ekstrem, sedangkan turunan kedua menentukan kecekungan."
            : `Soal ${subject} ini diuji dari konsep inti yang tercantum pada naskah dan hubungan antarbesaran yang relevan.`,
        trick:
          number === 1
            ? "Arah normal garis singgung memberi garis pusat. Setelah pusat ditemukan, gunakan persamaan lingkaran dan Vieta untuk memperoleh $y_1+y_2$ tanpa menghitung kedua titik potong satu per satu."
            : number === 2
              ? "Faktorkan diskriminan; perhatikan tanda setiap faktor dan gabungkan batasnya dengan syarat koefisien $x^2$ negatif."
              : number === 3
                ? "Gunakan persamaan yang paling sederhana untuk menuliskan $x$ dalam fungsi $y$, lalu substitusikan agar solusi sistem lebih mudah dicari."
                : number === 4
                  ? "Gunakan akar $x=-1$ dari faktor $x+1$ dan nilai $x=-\\frac12$ dari pembagi $2x+1$."
                    : number === 5
                      ? "Tentukan dahulu domain $-1\\le x\\le1$ dengan $x\\ne0$. Pindahkan $-1$ ke ruas kiri sebelum menganalisis tanda."
                      : number === 6
                        ? "Tentukan nilai $a$ dari jumlah deret terlebih dahulu, lalu gunakan $(-7)^2=ab$ untuk menemukan $b$."
            : number === 7
              ? "Nyatakan $\\sin^2\\theta=1-\\cos^2\\theta$ agar fungsi menjadi kuadrat sederhana."
              : number === 8
                ? "Gunakan pendekatan linear $f(s+h)=f(s)+hf'(s)+o(h)$ untuk kedua suku."
              : number === 9
                ? "Kenali bahwa $f'(x)f(x)=\\frac12\\frac{d}{dx}(f(x)^2)$."
                : number === 10
                  ? "Pilih koordinat kubus agar bidang titik tengah menjadi sederhana, lalu pecah segiempat menjadi segitiga."
                : number === 11
                  ? "Kedua bidang berbagi titik $B$ dan $M$, jadi garis potongnya langsung adalah $BM$."
                : number === 12
                  ? "Ekspresikan volume dalam $u=\\sin\\theta$ supaya syarat maksimum dapat dicari dengan turunan satu variabel."
                : number === 13
                  ? "Selesaikan persamaan vektor per komponen terlebih dahulu, lalu gunakan koefisiennya untuk mengevaluasi keempat pernyataan."
                  : number === 14
                    ? "Ubah $a$ menjadi $\\sin5^\\circ$ dan $\\sqrt{1-a^2}$ menjadi $\\cos5^\\circ$."
                    : number === 15
                      ? "Faktorkan $f'(x)$ untuk menemukan perubahan tanda di dalam interval."
            : "Catat diketahui dan ditanyakan, ubah satuan bila perlu, pilih rumus yang paling langsung, lalu uji hasil dengan pilihan jawaban.",
        steps:
          number === 1
            ? [
                "Gradien garis singgung $-5x+y-6=0$ adalah $5$, sehingga gradien jari-jari yang tegak lurus garis itu adalah $-\\frac{1}{5}$.",
                "Melalui titik singgung $(-1,1)$, garis pusat memenuhi $y-1=-\\frac{1}{5}(x+1)$. Bersama syarat $y+3x=5$, diperoleh pusat $C=(\\frac{3}{2},\\frac{1}{2})$.",
                "Jari-jari kuadrat adalah jarak kuadrat dari $C$ ke $(-1,1)$, yaitu $\\frac{13}{2}$. Persamaan lingkaran: $(x-\\frac{3}{2})^2+(y-\\frac{1}{2})^2=\\frac{13}{2}$, atau $x^2+y^2-3x-y-4=0$.",
                "Untuk titik potong dengan sumbu-$y$, $x=0$ sehingga $y^2-y-4=0$. Menurut Vieta, $y_1+y_2=-\\frac{-1}{1}=1$; jadi jawabannya B.",
              ]
            : number === 2
              ? [
                  "Koefisien $x^2$ adalah $a-\\sqrt{2}$. Grafik membuka ke bawah jika $a-\\sqrt{2}<0$, yaitu $a<\\sqrt{2}$.",
                  "Diskriminan: $D=(a-\\sqrt{2})^2-4(a-\\sqrt{2})(a-1)=(a-\\sqrt{2})(4-\\sqrt{2}-3a)$.",
                  "Untuk grafik tidak memotong sumbu-$x$, $D<0$. Bersama $a<\\sqrt{2}$, ini memberi $a<\\frac{4-\\sqrt{2}}{3}$.",
                  "Maka $m=\\frac{4-\\sqrt{2}}{3}$ dan $3m=4-\\sqrt{2}$. Jawabannya D.",
                ]
              : number === 3
                ? [
                    "Dari $2x=1+5y$, nyatakan $x=\\frac{1+5y}{2}$.",
                    "Substitusikan ke persamaan pertama: $(1+5y)^2+15y+3=\\frac{9}{2}(1+5y)y+2y^2+4(1+5y)$.",
                    "Sederhanakan: $\\frac12y^2+\\frac12y=0$, sehingga $y(y+1)=0$. Jadi nilai $y$ adalah $0$ dan $-1$.",
                    "Untuk $y=0$, diperoleh $x=\\frac12$; untuk $y=-1$, diperoleh $x=-2$. Maka $2x_1+y_1+2x_2+y_2=(1)+(-5)=-4$, yaitu pilihan D.",
                  ]
                : number === 4
                  ? [
                      "Karena $x+1$ faktor, $p(-1)=0$: $-8+a-b-1=0$, sehingga $a-b=9$.",
                      "Sisa pembagian oleh $2x+1$ adalah $p(-\\frac12)=1$. Jadi $-1+\\frac{a}{4}-\\frac{b}{2}-1=1$, sehingga $a-2b=12$.",
                      "Dari $a-b=9$ dan $a-2b=12$, diperoleh $b=-3$ dan $a=6$. Maka $p(x)=8x^3+6x^2-3x-1$.",
                      "Faktorkan: $p(x)=(x+1)(4x+1)(2x-1)$. Jadi $px+q=4x+1$ dan $mx+n=2x-1$ (atau sebaliknya), sehingga $p+q+m+n=4+1+2-1=6$. Jawabannya A.",
                    ]
                  : number === 5
                    ? [
                        "Domain akar adalah $-1\\le x\\le1$, sedangkan penyebut mensyaratkan $x\\ne0$.",
                        "Tambahkan $1$ ke kedua ruas: $\\frac{3\\sqrt{1-x^2}+x-1}{x}\\ge0$.",
                        "Nol pembilang memenuhi $3\\sqrt{1-x^2}=1-x$. Karena $1-x\\ge0$ pada domain, kuadratkan: $9(1-x^2)=(1-x)^2$, sehingga $5x^2-x-4=0$ dan $x=-\\frac45$ atau $x=1$.",
                        "Pembilang negatif pada $[-1,-\\frac45)$ dan nonnegatif pada $[-\\frac45,1]$. Dengan memperhatikan tanda $x$ sebagai penyebut, solusi adalah $[-1,-\\frac45]\\cup(0,1]$, yaitu pilihan D.",
                      ]
                    : number === 6
                      ? [
                          "Rasio deretnya $r=-(a+3)$. Karena $-4<a<-2$, berlaku $|r|<1$, sehingga jumlah tak hingga adalah $S=\\frac{1}{1-r}=\\frac{1}{a+4}$.",
                          "Samakan dengan ruas kanan: $\\frac{1}{a+4}=2a+9$. Maka $1=(2a+9)(a+4)$, atau $2a^2+17a+35=0=(2a+7)(a+5)$.",
                          "Akar-akarnya $a=-\\frac72$ dan $a=-5$. Karena $-4<a<-2$, yang memenuhi adalah $a=-\\frac72$.",
                          "Untuk barisan geometri $a,-7,b$, berlaku $(-7)^2=ab$. Jadi $b=\\frac{49}{-\\frac72}=-14$, sehingga $2a+b=-7-14=-21$. Jawabannya E.",
                        ]
            : number === 7
              ? [
                  "Misalkan $u=\\cos^2\\theta$. Maka $0\\le u\\le1$ dan $\\sin^2\\theta=1-u$.",
                  "Tulis fungsi dalam $u$: $f=2(1-u)+2u^2=2(u-\\frac12)^2+\\frac32$.",
                  "Nilai minimum terjadi saat $u=\\frac12$, sehingga $b=\\frac32$. Nilai maksimum pada $u=0$ atau $u=1$ adalah $a=2$.",
                  "Jadi $a+2b=2+2(\\frac32)=5$. Jawabannya D.",
                ]
              : number === 8
                ? [
                    "Karena $f(x)=\\sqrt{x}$, untuk $s>0$ berlaku $f'(s)=\\frac{1}{2\\sqrt{s}}$.",
                    "Gunakan pendekatan linear: $f(s+t)=f(s)+tf'(s)+o(t)$ dan $f(s-t)=f(s)-tf'(s)+o(t)$.",
                    "Substitusi ke pembilang memberi $2f(s+t)+f(s-t)-3f(s)=tf'(s)+o(t)$.",
                    "Maka limitnya $\\frac{f'(s)}{3}=\\frac{1}{6\\sqrt{s}}=\\frac{\\sqrt{s}}{6s}$. Jawabannya C.",
                  ]
              : number === 9
                ? [
                    "Gunakan $f'(x)f(x)=\\frac12\\frac{d}{dx}(f(x)^2)$, sehingga $\\int_a^b f'(x)f(x)\\,dx=\\frac12(f(b)^2-f(a)^2)$.",
                    "Dari informasi soal, $\\frac12(f(b)^2-f(a)^2)=10$ dan $f(a)=f(b)+2$.",
                    "Misalkan $y=f(b)$. Maka $\\frac12(y^2-(y+2)^2)=10$, sehingga $-2y-2=10$.",
                    "Jadi $y=-6$, atau $f(b)=-6$. Jawabannya C.",
                  ]
                : number === 10
                  ? [
                      "Tetapkan koordinat $A=(0,0,0)$, $B=(2,0,0)$, $C=(2,2,0)$, $D=(0,2,0)$, $E=(0,0,2)$, $F=(2,0,2)$, $G=(2,2,2)$, dan $H=(0,2,2)$.",
                      "Titik tengah $P,Q,R,S$ semuanya terletak pada bidang $y=1$, jadi bidang $PQRS$ adalah $y=1$. Bidang melalui $A,C,H$ memiliki persamaan $x-y+z=0$.",
                      "Pada irisan kedua bidang, $y=1$ dan $x+z=1$. Ujung ruasnya adalah $M=(0,1,1)$ dan $N=(1,1,0)$.",
                      "Luas $\\triangle MNC=\\frac12\\lVert\\overrightarrow{MN}\\times\\overrightarrow{MC}\\rVert=\\frac{\\sqrt{3}}{2}$ dan luas $\\triangle MCH=\\frac12\\lVert\\overrightarrow{MC}\\times\\overrightarrow{MH}\\rVert=\\sqrt{3}$.",
                      "Maka luas bidang $MNCH$ adalah $\\frac{\\sqrt{3}}{2}+\\sqrt{3}=\\frac{3\\sqrt{3}}{2}$. Jawabannya E.",
                    ]
                  : number === 11
                    ? [
                        "Gunakan koordinat kubus bersisi $2$: $B=(2,0,0)$, $D=(0,2,0)$, $C=(2,2,0)$, dan $G=(2,2,2)$.",
                        "Karena $M$ titik tengah $CG$, diperoleh $M=(2,2,1)$. Kedua bidang $HBM$ dan $BDM$ melalui $B$ dan $M$, sehingga garis potongnya adalah $l=BM$.",
                        "Vektor $\\overrightarrow{BD}=(-2,2,0)$ dan $\\overrightarrow{BM}=(0,2,1)$. Jarak titik $D$ ke garis $BM$ adalah $\\frac{\\lVert\\overrightarrow{BD}\\times\\overrightarrow{BM}\\rVert}{\\lVert\\overrightarrow{BM}\\rVert}$.",
                        "Hasil kali silang memiliki panjang $2\\sqrt{6}$, sedangkan $\\lVert\\overrightarrow{BM}\\rVert=\\sqrt{5}$. Jadi jaraknya $\\frac{2\\sqrt{6}}{\\sqrt{5}}=\\frac{2\\sqrt{30}}{5}$, yaitu pilihan B.",
                      ]
                    : number === 12
                      ? [
                          "Pada penampang depan, tinggi kaca tegak lurus adalah $x\\cos\\theta$ karena sisi miring panjangnya $x$ dan sudutnya terhadap vertikal adalah $\\theta$.",
                          "Pergeseran mendatar sisi miring adalah $x\\sin\\theta$, sehingga lebar sisi atas penampang menjadi $x+x\\sin\\theta$. Lebar alasnya $x$.",
                          "Luas penampang trapesium adalah $\\frac12\\bigl(x+(x+x\\sin\\theta)\\bigr)x\\cos\\theta$. Panjang prisma juga $x$, sehingga $V=x^3\\cos\\theta(1+\\frac12\\sin\\theta)$.",
                          "Misalkan $u=\\sin\\theta$, dengan $0\\le u\\le1$. Selain faktor konstan $x^3$, fungsi volumenya $g(u)=(1+\\frac{u}{2})\\sqrt{1-u^2}$.",
                          "Turunkan: $g'(u)=\\frac{\\frac12-u-u^2}{\\sqrt{1-u^2}}$. Titik stasioner memenuhi $2u^2+2u-1=0$, sehingga $u=\\frac{-1+\\sqrt{3}}{2}$ atau $u=\\frac{-1-\\sqrt{3}}{2}$.",
                          "Hanya $u=\\frac{-1+\\sqrt{3}}{2}$ yang berada pada $[0,1]$. Volume di titik ini lebih besar daripada volume pada kedua ujung domain, jadi $\\sin\\theta_1=\\frac{-1+\\sqrt{3}}{2}$, pilihan A.",
                        ]
                    : number === 13
                      ? [
                          "Samakan komponen pada $\\mathbf{x}=k\\mathbf{u}+l\\mathbf{v}+m\\mathbf{w}$: $k-l+3m=6$, $2l+m=-1$, dan $2k+m=5$.",
                          "Menyelesaikan sistem tersebut memberi $k=2$, $l=-1$, dan $m=1$. Jadi $k+l+m=2$, sehingga pernyataan $(1)$ benar.",
                          "Hasil kali titik $\\mathbf{u}\\cdot\\mathbf{v}=-1$ dan kedua norma adalah $\\sqrt{5}$, maka $\\cos\\angle(\\mathbf{u},\\mathbf{v})=-\\frac15$. Pernyataan $(2)$ benar.",
                          "Karena $k+l=1$, $\\mathbf{y}=\\mathbf{u}$ dan $\\mathbf{x}\\cdot\\mathbf{y}=6+10=16$. Pernyataan $(3)$ benar, sedangkan $\\mathbf{y}$ searah (bukan berlawanan arah) dengan $\\mathbf{u}$, jadi $(4)$ salah. Jawabannya A.",
                        ]
                      : number === 14
                        ? [
                            "Dari $\\cos5^\\circ=\\sqrt{1-a^2}$ dan $a>0$, diperoleh $a=\\sin5^\\circ$.",
                            "Pernyataan $(1)$ salah: $\\sin20^\\circ=4a\\sqrt{1-a^2}\\sqrt{1-4a^2(1-a^2)}$, bukan dengan faktor terakhir $\\sqrt{1-4a^2}$.",
                            "Pernyataan $(2)$ salah karena $\\tan10^\\circ=\\frac{2a\\sqrt{1-a^2}}{1-2a^2}$, bukan $\\frac{2}{a\\sqrt{1-a^2}}$.",
                            "Pernyataan $(3)$ salah; rumus jumlah sudut memberi $\\tan50^\\circ=\\frac{\\sqrt{1-a^2}+a}{\\sqrt{1-a^2}-a}$.",
                            "Pernyataan $(4)$ benar: $\\cos65^\\circ=\\cos(60^\\circ+5^\\circ)=\\frac12(\\sqrt{1-a^2}-\\sqrt3a)$. Jadi pernyataan $(1)$, $(2)$, dan $(3)$ salah, sedangkan hanya $(4)$ benar. Sesuai Petunjuk C, pilih opsi D.",
                          ]
                        : number === 15
                          ? [
                              "Turunkan fungsi: $f'(x)=3x^2+24x+45=3(x+3)(x+5)$.",
                              "Pada $[-4,-3]$, $f'(x)\\le0$, lalu pada $[-3,-1]$, $f'(x)\\ge0$. Jadi pernyataan $(1)$ salah dan $(2)$ benar.",
                              "Turunan kedua $f''(x)=6x+24=6(x+4)\\ge0$ pada $[-4,-1]$, sehingga grafik cekung atas pada bagian dalam interval. Pernyataan $(3)$ salah.",
                              "Turunan berubah dari negatif ke positif saat $x=-3$, sehingga $f$ minimum di $x=-3$. Pernyataan $(4)$ benar; jawabannya C.",
                            ]
            : subject === "Matematika IPA"
            ? [
                "Identifikasi jenis permasalahan dan tuliskan model matematikanya.",
                "Gunakan syarat atau rumus yang sesuai dengan konsep soal.",
                "Lakukan operasi aljabar/analisis dan periksa syarat domain.",
                "Bandingkan hasil akhir dengan pilihan serta kembalikan ke konteks soal.",
              ]
            : subject === "Biologi"
              ? [
                  "Tentukan konsep/struktur/proses biologi yang menjadi objek soal.",
                  "Hubungkan ciri yang diberikan dengan karakter, mekanisme, atau klasifikasinya.",
                  "Hilangkan pilihan yang bertentangan dengan prinsip biologi yang digunakan.",
                  "Pilih jawaban yang paling konsisten dan jelaskan sebabnya.",
                ]
              : subject === "Fisika"
                ? [
                    "Tuliskan besaran yang diketahui beserta satuannya.",
                    "Tentukan hukum atau persamaan fisika yang menghubungkan besaran tersebut.",
                    "Substitusikan data dengan satuan SI dan sederhanakan secara dimensional.",
                    "Periksa besar, tanda, dan satuan hasil serta cocokkan dengan pilihan.",
                  ]
                : [
                    "Tuliskan reaksi atau data kimia yang diberikan.",
                    "Konversi massa/volume/koncentrasi ke mol atau besaran yang dibutuhkan.",
                    "Gunakan stoikiometri, kesetimbangan, atau persamaan kimia yang sesuai.",
                    "Periksa satuan dan konsentrasi akhir lalu cocokkan dengan pilihan.",
                  ],
      },
    ];
  }),
);
