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
                    : number === 25
                      ? "Pada soal pernyataan-sebab, periksa kebenaran pernyataan dan alasan secara terpisah, lalu tentukan apakah alasan menjadi penyebab pernyataan."
                      : number === 26
                        ? "Penguraian hemoglobin melibatkan makrofag di beberapa organ; heme dan besi juga menempuh jalur metabolisme yang berbeda."
                        : number === 27
                          ? "Tahap dua sel pada serbuk sari ditentukan oleh pembelahan mikrospora, sedangkan stilus mendukung pertumbuhan tabung polen."
                          : number === 28
                            ? "Pada supresi dominan, alel inhibitor dominan menutupi ekspresi gen pembentuk pigmen; fenotipe berwarna muncul pada genotipe $C\\_ii$."
                            : number === 29
                              ? "Ciri adaptif Gymnospermae mencakup reproduksi melalui strobilus dan biji serta dominasi fase sporofit."
                              : number === 30
                                ? "Penampang melintang batang menunjukkan berkas pembuluh serta jaringan penyusunnya yang dapat dikenali dari posisi pada gambar."
                                : number === 31
                                  ? "Gaya magnet pada muatan positif yang bergerak dalam medan magnet masuk bidang mengarah menjauhi pusat. Batas kecepatan diperoleh dari persamaan gaya sentripetal saat tegangan tali mencapai nilai maksimum."
                                  : number === 32
                                    ? "Pembiasan pada batas air dan udara menyebabkan ikan tampak lebih dekat ke permukaan daripada kedalaman sebenarnya. Untuk pengamatan hampir tegak lurus permukaan, indeks bias air menghubungkan kedalaman sebenarnya dan kedalaman tampak."
                                      : number === 33
                                        ? "Kekekalan jumlah mol gas pada dua tabung identik mengaitkan jumlah tekanan akhir dengan rasio suhu mutlak. Tekanan masing-masing tabung kemudian ditentukan dari jumlah dan selisih tekanannya."
                                        : number === 34
                                          ? "Energi kinetik maksimum elektron foto sama dengan selisih energi foton dan fungsi kerja logam. Kecepatan elektron diperoleh dari lintasan melingkar akibat gaya magnet."
                                          : number === 35
                                            ? "Frekuensi osilasi ditentukan oleh massa beban dan konstanta efektif seluruh rangkaian pegas. Pertambahan panjang saat tarikan awal menentukan konstanta efektifnya."
                                            : number === 36
                                              ? "Pada ketinggian orbit yang sama, kelajuan satelit geostasioner sama dan tidak bergantung pada massa. Tanpa gaya gravitasi, keduanya mempertahankan gerak lurus beraturan."
                                              : number === 37
                                                ? "Untuk benda silinder yang terapung, gaya apung sama dengan berat benda; volume air yang dipindahkan adalah luas alas dikali tinggi bagian yang terendam."
                                                : number === 38
                                                  ? "Saat bola-bola menempel pada gasing, momentum sudut terhadap sumbu rotasi tetap. Momen inersia akhir mencakup rotasi setiap bola terhadap pusatnya dan kontribusi posisi pusat bola terhadap sumbu gasing."
                                                  : number === 39
                                                    ? "Untuk hambatan pemanas tetap, daya listrik sebanding dengan kuadrat tegangan. Karena energi kalor yang dibutuhkan sama, waktu pemanasan berbanding terbalik dengan dayanya."
                                                    : number === 40
                                                      ? "Dalam mesin kalor, kalor yang diserap terbagi menjadi kerja yang dihasilkan dan kalor yang dilepas ke reservoir dingin. Siklus Carnot memiliki dua proses isotermis dan dua proses adiabatis."
                                                      : number === 41
                                                        ? "Teorema usaha-energi menghubungkan kerja resultan dengan perubahan energi kinetik. Penurunan energi kinetik berarti kerja resultan negatif."
                                                        : number === 42
                                                          ? "Untuk rongga dalam konduktor pada kesetimbangan elektrostatis, medan listrik di dalam rongga nol dan tidak ada muatan pada permukaan bagian dalam; kelebihan muatan berada pada permukaan luar."
                                                          : number === 43
                                                            ? "Kisi difraksi memisahkan panjang gelombang berdasarkan sudut difraksinya; jarak celah kisi dapat dihitung dari banyak celah per satuan panjang."
                                                            : number === 44
                                                              ? "Rekoil senapan dan penembak mengikuti interaksi gaya serta kekekalan momentum; energi kimia tembakan tidak membuat energi kinetik sistem kekal."
                                                              : number === 45
                                                                ? "Ballast pada lampu tabung membantu penyalaan dengan lonjakan tegangan induksi dan membatasi arus selama lampu beroperasi."
                                                                : number === 46
                                                                  ? "Hukum Hess menentukan entalpi reaksi dari selisih jumlah entalpi pembentukan produk dan reaktan."
                                                                  : number === 47
                                                                    ? "Hukum Faraday menghubungkan jumlah logam yang diendapkan dengan jumlah elektron, lalu stoikiometri elektrode menentukan gas anoda."
                                                                    : number === 48
                                                                      ? "Laju reaksi diperoleh dari hukum laju setelah konsentrasi reaktan dihitung pada saat yang diminta dengan memperhitungkan perbandingan stoikiometri."
                                                                      : number === 49
                                                                        ? "Dacron adalah poliester yang unit ulangnya tersusun dari gugus tereftalat dan etilena glikol."
                                                                        : number === 50
                                                                          ? "Ion $\\mathrm{Na^+}$, $\\mathrm{Mg^{2+}}$, dan $\\mathrm{Al^{3+}}$ isoelektronik; jari-jari dalam deret ini mengecil saat muatan inti meningkat."
                                                                          : number === 51
                                                                            ? "Kepolaran molekul ditentukan oleh resultan momen dipol ikatan dan bentuk molekulnya."
                                                                            : number === 52
                                                                              ? "Reaksi pengendapan $\\mathrm{Ag_2CrO_4}$ menggunakan dua mol $\\mathrm{AgNO_3}$ untuk setiap satu mol $\\mathrm{Na_2CrO_4}$."
                                                                              : number === 53
                                                                                ? "Komposisi dolomit memberi dua atom karbon untuk setiap satu unit rumus $\\mathrm{CaMg(CO_3)_2}$."
                                                                                : number === 54
                                                                                  ? "Tekanan campuran gas ideal diperoleh dari jumlah mol seluruh gas dan hukum gas ideal."
                                                                                  : number === 55
                                                                                    ? "Penambahan basa kuat pada penyangga mengubah sebagian asam lemah menjadi basa konjugatnya."
                                                                                    : number === 56
                                                                                      ? "Netralisasi sebagian asam format menghasilkan larutan penyangga; saat mol asam dan basa konjugat sama, pH sama dengan $pK_a$."
                                                                                      : number === 57
                                                                                        ? "Keasaman asam karboksilat dipengaruhi oleh kekuatan efek induksi penarik elektron halogen dan jarak halogen dari gugus $\\mathrm{-COOH}$."
                                                                                        : number === 58
                                                                                          ? "Notasi sel menetapkan oksidasi di kiri dan reduksi di kanan; reaksi sel spontan jika $E^\\circ_{\\mathrm{sel}}>0$."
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
                    : number === 25
                      ? "Jangan anggap dua fakta yang benar otomatis memiliki hubungan sebab-akibat."
                      : number === 26
                        ? "Bedakan pemecahan heme menjadi pigmen empedu dari pelepasan besi untuk didaur ulang."
                        : number === 27
                          ? "Pisahkan alasan serbuk sari memiliki dua sel dari fungsi stilus setelah penyerbukan."
                          : number === 28
                            ? "Cocokkan genotipe ayam berwarna $C\\_ii$ dan rasio $13:3$ dengan pola interaksi gen."
                            : number === 29
                              ? "Bedakan struktur reproduksi Gymnospermae dari stamen tumbuhan berbunga; polen Gymnospermae umumnya tersebar oleh angin."
                              : number === 30
                                ? "Gunakan posisi berkas dan jaringan pada penampang untuk mengecek setiap label satu per satu."
                                : number === 31
                                  ? "Tentukan arah gaya Lorentz terlebih dahulu, lalu tulis persamaan radial dengan tegangan sebagai gaya menuju pusat."
                                  : number === 32
                                      ? "Untuk pengamat di udara yang melihat benda di dalam air, kedalaman sebenarnya lebih besar daripada kedalaman tampak: $d_s=\\frac{n_{\\text{air laut}}}{n_{\\text{udara}}}d_t$, dengan $\\frac{n_{\\text{air laut}}}{n_{\\text{udara}}}=1{,}33$."
                                      : number === 33
                                        ? "Ubah suhu ke kelvin, gunakan konservasi mol untuk memperoleh $P_A+P_B$, lalu gabungkan dengan informasi selisih tekanan."
                                        : number === 34
                                          ? "Samakan gaya Lorentz dengan gaya sentripetal untuk mendapatkan kecepatan elektron, lalu masukkan ke persamaan efek fotolistrik."
                                          : number === 35
                                            ? "Gunakan pertambahan panjang total rangkaian untuk memperoleh $k_{\\mathrm{ef}}$; simpangan awal beban hanya mengatur amplitudo."
                                            : number === 36
                                              ? "Bandingkan kelajuan orbitnya—jangan samakan massa yang lebih besar dengan jarak tempuh yang lebih jauh."
                                              : number === 37
                                                ? "Gunakan massa jenis air $\\rho_0$ pada gaya apung; $\\rho$ adalah massa jenis benda dan tidak menentukan tinggi terendam jika massanya sudah diketahui."
                                                : number === 38
                                                  ? "Jangan perlakukan bola sebagai titik massa saja; tambahkan momen inersia bola pejal pada pusat massanya dengan teorema sumbu sejajar."
                                                  : number === 39
                                                    ? "Tegangan menjadi setengah, bukan daya. Untuk hambatan tetap, daya menjadi seperempat sehingga waktu pemanasan menjadi empat kali."
                                                    : number === 40
                                                      ? "Pisahkan kebenaran pernyataan dan alasan dari hubungan sebab-akibatnya; alasan yang benar belum tentu menjadi penjelasan langsung bagi pernyataan."
                                                      : number === 41
                                                        ? "Bandingkan energi kinetik awal dan akhir, lalu gunakan $W_{\\mathrm{net}}=K_2-K_1$ untuk menentukan tanda kerja."
                                                        : number === 42
                                                          ? "Periksa kedua klausa alasan dengan sifat pelindung elektrostatis konduktor dan distribusi muatannya; keduanya mendukung pernyataan bahwa orang di dalam rongga tidak tersetrum."
                                                          : number === 43
                                                            ? "Hitung jarak celah dengan membagi satu sentimeter oleh 500, lalu gunakan persamaan kisi dan bedakan dispersi dari polarisasi."
                                                            : number === 44
                                                              ? "Gunakan hukum kekekalan momentum untuk sistem senapan-peluru dan bedakan kekekalan momentum dari kekekalan energi kinetik."
                                                              : number === 45
                                                                ? "Ballast membatasi arus; jangan menyimpulkan besarnya rugi daya total hanya dari angka daya nominal lampu."
                                                                : number === 46
                                                                  ? "Ubah reaksi pembentukan $\\mathrm{ZnO}$ menjadi satu mol terlebih dahulu, lalu gunakan $\\Delta H^\\circ_{\\mathrm{reaksi}}=\\sum\\Delta H_f^\\circ(\\mathrm{produk})-\\sum\\Delta H_f^\\circ(\\mathrm{reaktan})$."
                                                                  : number === 47
                                                                    ? "Mulai dari mol Cu yang mengendap, gunakan $2$ mol elektron per mol Cu dan $4$ mol elektron per mol $\\mathrm{O_2}$."
                                                                    : number === 48
                                                                      ? "Perhatikan bahwa konsumsi $\\mathrm{O_2}$ adalah setengah konsumsi $\\mathrm{N_2}$ menurut koefisien reaksi $2:1$."
                                                                      : number === 49
                                                                        ? "Putuskan ikatan ester pada unit ulang untuk menemukan pasangan asam dikarboksilat dan diol yang membentuknya."
                                                                        : number === 50
                                                                          ? "Pastikan ketiga ion memiliki jumlah elektron yang sama, lalu urutkan berdasarkan nomor atom."
                                                                          : number === 51
                                                                            ? "Molekul tetrahedral simetris memiliki resultan dipol nol; bandingkan momen dipol untuk senyawa $\\mathrm{CH_3X}$."
                                                                            : number === 52
                                                                              ? "Tentukan pereaksi pembatas menggunakan rasio $1:2$, kemudian bagi mol sisa dengan volume campuran total."
                                                                              : number === 53
                                                                                ? "Hitung massa molar dolomit dan fraksi massa karbonnya sebelum mencari massa sampel."
                                                                                : number === 54
                                                                                  ? "Ubah setiap massa menjadi mol terlebih dahulu; jangan menjumlahkan massa untuk menentukan tekanan parsial."
                                                                                  : number === 55
                                                                                    ? "Mol $\\mathrm{OH^-}$ mengurangi mol asam dan menambah mol basa konjugat dalam jumlah yang sama."
                                                                                    : number === 56
                                                                                      ? "Periksa mol asam tersisa dan basa konjugat sesudah netralisasi; gunakan persamaan Henderson–Hasselbalch."
                                                                                      : number === 57
                                                                                        ? "Bandingkan senyawa 1–3 berdasarkan jenis halogen, lalu bandingkan letak halogen pada senyawa 4 dengan gugus karboksil."
                                                                                        : number === 58
                                                                                          ? "Hitung $E^\\circ_{\\mathrm{sel}}=E^\\circ_{\\mathrm{red,kanan}}-E^\\circ_{\\mathrm{red,kiri}}$ untuk setiap notasi; tanda positif berarti spontan."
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
                        : number === 25
                          ? [
                              "Pernyataan benar: genom eukariotik mengandung banyak salinan sekuens DNA repetitif.",
                              "Alasan benar secara umum: wilayah gen pengode umumnya unik dan hadir satu salinan per genom haploid.",
                              "Alasan tersebut tidak menyebabkan banyaknya sekuens repetitif; karakteristik sekuens pengode unik dan DNA repetitif menjelaskan dua hal berbeda.",
                              "Pernyataan dan alasan benar, tetapi tidak menunjukkan sebab-akibat. Sesuai Petunjuk B, jawabannya B.",
                            ]
                          : number === 26
                            ? [
                                "Pernyataan salah: makrofag di limpa merupakan lokasi utama penguraian eritrosit tua; penguraian juga dapat berlangsung di hati dan sumsum tulang, jadi tidak hanya di hati.",
                                "Alasan salah: besi bukan bahan pembentuk biliverdin. Heme diubah menjadi biliverdin, sedangkan besi dilepaskan untuk disimpan atau didaur ulang.",
                                "Besi tidak disalurkan ke kantung empedu; pigmen hasil pemecahan heme diproses lebih lanjut dan dikeluarkan melalui empedu.",
                                "Pernyataan dan alasan keduanya salah. Sesuai Petunjuk B, jawabannya E.",
                              ]
                            : number === 27
                              ? [
                                  "Pernyataan benar: serbuk sari pada tahap dua sel terdiri atas sel vegetatif (sel tabung) dan sel generatif.",
                                  "Alasan benar: jaringan stilus mendukung pertumbuhan tabung polen dengan menyediakan lingkungan dan nutrisi.",
                                  "Namun, dukungan stilus bukan penyebab serbuk sari memiliki dua sel. Dua sel terbentuk ketika mikrospora membelah menjadi sel vegetatif dan sel generatif.",
                                  "Pernyataan dan alasan benar, tetapi tidak menunjukkan sebab-akibat. Sesuai Petunjuk B, jawabannya B.",
                                ]
                              : number === 28
                                ? [
                                    "Pada persilangan $CcIi\\times CcIi$, lokus $C$ menghasilkan pigmen jika ada alel dominan $C$. Alel dominan $I$ bertindak sebagai inhibitor dan menutupi warna.",
                                    "Fenotipe berwarna hanya muncul pada genotipe $C\\_ii$. Peluangnya adalah $P(C\\_)=\\frac34$ dan $P(ii)=\\frac14$, sehingga peluang berwarna $\\frac34\\times\\frac14=\\frac3{16}$.",
                                    "Sisanya, $\\frac{13}{16}$, berfenotipe putih. Rasio putih:berwarna menjadi $13:3$, yang menunjukkan supresi dominan, bukan interaksi gen dominan umum, epistasis resesif, atau epistasis dominan.",
                                    "Jadi hanya pernyataan $(4)$ benar. Sesuai Petunjuk C, jawabannya D.",
                                  ]
                                : number === 29
                                  ? [
                                      "Pernyataan $(1)$ salah: Gymnospermae tidak memiliki stamen. Polen dihasilkan dalam mikrosporangium pada strobilus jantan dan umumnya terbawa angin.",
                                      "Pernyataan $(2)$ benar: bakal biji berada pada struktur sporofil strobilus dan setelah pembuahan berkembang menjadi biji.",
                                      "Pernyataan $(3)$ salah sebagai ciri umum Gymnospermae; penyerbukannya umumnya anemofili (dibantu angin), bukan dibantu serangga.",
                                      "Pernyataan $(4)$ benar: sporofit adalah generasi dominan dan berlangsung lebih lama daripada gametofit.",
                                      "Jadi pernyataan yang benar adalah $(2)$ dan $(4)$. Sesuai Petunjuk C, pilih opsi C.",
                                    ]
                                  : number === 30
                                    ? [
                                        "Pernyataan $(1)$ benar: label $B$ menunjukkan berkas pembuluh pada penampang batang.",
                                        "Pernyataan $(2)$ salah: label $C$ bukan empulur.",
                                        "Pernyataan $(3)$ benar: label $D$ menunjukkan floem.",
                                        "Pernyataan $(4)$ salah: label $A$ bukan sklerenkim.",
                                        "Jadi hanya pernyataan $(1)$ dan $(3)$ yang benar. Sesuai Petunjuk C, jawabannya B.",
                                      ]
                                    : number === 31
                                      ? [
                                          "Kecepatan muatan positif mengarah ke atas, sedangkan medan magnet masuk bidang gambar. Dari aturan tangan kanan, gaya Lorentz $\\vec F_B=Q\\vec V\\times\\vec B$ mengarah ke kiri, menjauhi pusat lingkaran. Tegangan tali mengarah ke pusat.",
                                          "Dengan arah menuju pusat sebagai positif, resultan gaya radial adalah $T-QVB=\\frac{mV^2}{R}$. Pada batas tali tepat sebelum putus, tegangan mencapai maksimum $T$.",
                                          "Susun sebagai persamaan kuadrat: $mV^2+QBRV-TR=0$. Akar positifnya adalah $V=\\frac{-BQR+\\sqrt{(BQR)^2+4mTR}}{2m}$.",
                                          "Faktorkan $(BQR)^2$ dari akar: $V_{\\max}=\\frac{BQR}{2m}\\left(\\sqrt{1+\\frac{4mT}{(BQ)^2R}}-1\\right)$. Jadi jawaban yang benar adalah B.",
                                        ]
                                      : number === 32
                                        ? [
                                            "Diketahui kedalaman tampak ikan $d_t=3\\,\\mathrm{m}$ dan indeks bias air laut relatif terhadap udara $n=1{,}33$.",
                                            "Untuk benda di dalam air yang dilihat dari udara hampir tegak lurus permukaan, berlaku $n=\\frac{d_s}{d_t}$, dengan $d_s$ kedalaman sebenarnya.",
                                            "Maka $d_s=nd_t=1{,}33\\times3\\,\\mathrm{m}=3{,}99\\,\\mathrm{m}$.",
                                            "Dibulatkan menjadi $4{,}00\\,\\mathrm{m}$, sehingga jawabannya pilihan C.",
                                          ]
                                        : number === 33
                                          ? [
                                              "Misalkan volume setiap tabung adalah $V$. Suhu awal $T_i=27+273=300\\,\\mathrm{K}$ dan suhu akhir $T_f=147+273=420\\,\\mathrm{K}$.",
                                              "Jumlah mol gas mula-mula adalah $n_i=\\frac{P_iV}{RT_i}$, dengan $P_i=1\\,\\mathrm{atm}$. Pada keadaan akhir, jumlah mol total di kedua tabung adalah $n_f=\\frac{P_AV}{RT_f}+\\frac{P_BV}{RT_f}$.",
                                              "Dari kekekalan mol, $n_i=n_f$, sehingga $P_A+P_B=P_i\\frac{T_f}{T_i}=1\\times\\frac{420}{300}=1{,}40\\,\\mathrm{atm}$.",
                                              "Diketahui selisih tekanan akhir $P_A-P_B=1{,}10\\,\\mathrm{atm}$. Maka $P_B=\\frac{(P_A+P_B)-(P_A-P_B)}{2}=\\frac{1{,}40-1{,}10}{2}=0{,}15\\,\\mathrm{atm}$, yaitu pilihan D.",
                                              "Catatan: agar tekanan kedua tabung berbeda pada keadaan akhir, tabung tidak boleh tetap terhubung terbuka saat tekanan akhir diukur; sambungan terbuka akan menyamakan tekanan.",
                                            ]
                                          : number === 34
                                            ? [
                                                "Gaya magnet pada elektron menyediakan gaya sentripetal. Dengan menggunakan besar muatan elektron $e$, diperoleh $evB=\\frac{mv^2}{R}$.",
                                                "Untuk $v\\ne0$, sederhanakan persamaan tersebut menjadi $v=\\frac{eBR}{m}$.",
                                                "Persamaan efek fotolistrik adalah $hf=hf_0+K_{\\max}$, sehingga $f-f_0=\\frac{K_{\\max}}{h}=\\frac{mv^2}{2h}$.",
                                                "Substitusikan $v=\\frac{eBR}{m}$: $f-f_0=\\frac{m}{2h}\\left(\\frac{eBR}{m}\\right)^2=\\frac{e^2B^2R^2}{2hm}$.",
                                                "Hasil ini sesuai dengan pilihan E.",
                                              ]
                                            : number === 35
                                              ? [
                                                  "Konstanta efektif rangkaian pegas diperoleh dari gaya tarik dan pertambahan panjang total: $k_{\\mathrm{ef}}=\\frac{F}{\\Delta x}=\\frac{200\\,\\mathrm{N}}{0{,}05\\,\\mathrm{m}}=4000\\,\\mathrm{N/m}$.",
                                                  "Frekuensi sudut getaran beban adalah $\\omega=\\sqrt{\\frac{k_{\\mathrm{ef}}}{m}}=\\sqrt{\\frac{4000}{0{,}03}}\\approx365{,}1\\,\\mathrm{rad/s}$.",
                                                  "Frekuensi biasa $f=\\frac{\\omega}{2\\pi}=\\frac{1}{2\\pi}\\sqrt{\\frac{4000}{0{,}03}}\\approx58{,}1\\,\\mathrm{Hz}$.",
                                                  "Dibulatkan ke pilihan terdekat, frekuensinya $60\\,\\mathrm{Hz}$, yaitu pilihan C. Tarikan tambahan $6\\,\\mathrm{cm}$ menentukan amplitudo, bukan frekuensi getaran.",
                                                ]
                                              : number === 36
                                                ? [
                                                    "Untuk satelit yang mengorbit pada jari-jari $r$ yang sama, gravitasi menyediakan gaya sentripetal: $\\frac{GMm}{r^2}=\\frac{mv^2}{r}$.",
                                                    "Massa satelit tercoret, sehingga $v=\\sqrt{\\frac{GM}{r}}$ tidak bergantung pada massa. Karena kedua satelit berada pada ketinggian yang sama, $v_A=v_B$.",
                                                    "Ketika gravitasi menghilang, gaya resultan menjadi nol. Menurut Hukum I Newton, masing-masing satelit bergerak lurus dengan kelajuan orbitnya yang tetap.",
                                                    "Dalam waktu yang sama, keduanya menempuh jarak $s=vt$ yang sama. Jadi jawabannya C, keduanya sama.",
                                                  ]
                                                : number === 37
                                                  ? [
                                                      "Benda memiliki massa jenis $\\rho$ lebih kecil daripada air, sehingga terapung. Pada keadaan setimbang, gaya apung sama dengan berat benda.",
                                                      "Jika tinggi bagian yang terendam adalah $h$, volume air yang dipindahkan adalah $V=Ah$. Gaya apungnya $F_A=\\rho_0gAh$.",
                                                      "Setarakan dengan berat benda: $\\rho_0gAh=mg$. Setelah menyederhanakan $g$, diperoleh $h=\\frac{m}{\\rho_0A}$.",
                                                      "Rumus tersebut sesuai dengan pilihan E. Massa jenis benda $\\rho$ tidak muncul karena massa $m$ sudah diberikan.",
                                                    ]
                                                  : number === 38
                                                    ? [
                                                        "Sebelum bola-bola menempel, momentum sudut gasing terhadap sumbu rotasinya adalah $L_i=I_i\\omega_i=(10)(10)=100\\,\\mathrm{kg\\,m^2/s}$.",
                                                        "Kedua bola pejal identik memiliki massa $M=5{,}0\\,\\mathrm{kg}$, jari-jari $a=0{,}20\\,\\mathrm{m}$, dan pusat masing-masing berjarak $d=0{,}50\\,\\mathrm{m}$ dari sumbu gasing, seperti ditunjukkan pada gambar.",
                                                        "Momen inersia satu bola terhadap sumbu gasing diperoleh dari teorema sumbu sejajar: $I_{1}=I_{\\mathrm{pusat}}+Md^2=\\frac25Ma^2+Md^2=\\frac25(5)(0{,}20)^2+5(0{,}50)^2=1{,}33\\,\\mathrm{kg\\,m^2}$.",
                                                        "Momen inersia total setelah kedua bola menempel adalah $I_f=10+2(1{,}33)=12{,}66\\,\\mathrm{kg\\,m^2}$. Tidak ada torsi eksternal terhadap sumbu, sehingga $I_i\\omega_i=I_f\\omega_f$.",
                                                        "Maka $\\omega_f=\\frac{100}{12{,}66}\\approx7{,}9\\,\\mathrm{rad/s}$. Jadi jawabannya B.",
                                                      ]
                                                    : number === 39
                                                      ? [
                                                          "Spesifikasi pemanas pada $220\\,\\mathrm{V}$ adalah $P_1=1000\\,\\mathrm{W}$. Untuk hambatan tetap, $P=\\frac{V^2}{R}$, sehingga daya berubah menurut kuadrat tegangan.",
                                                          "Ketika tegangan diturunkan menjadi $V_2=110\\,\\mathrm{V}=\\frac12V_1$, daya barunya $P_2=P_1\\left(\\frac{V_2}{V_1}\\right)^2=1000\\left(\\frac{110}{220}\\right)^2=250\\,\\mathrm{W}$.",
                                                          "Kalor yang diperlukan untuk memanaskan air sampai mendidih dianggap sama pada kedua kondisi. Karena $Q=Pt$, maka $P_1t_1=P_2t_2$.",
                                                          "Dengan $t_1=15$ menit, diperoleh $t_2=\\frac{P_1}{P_2}t_1=\\frac{1000}{250}(15)=60$ menit.",
                                                          "Jadi waktu yang diperlukan adalah $60$ menit, yaitu pilihan D. Tanda pada pilihan B di gambar tidak sesuai dengan perhitungan untuk hambatan pemanas tetap.",
                                                        ]
                                                      : number === 40
                                                        ? [
                                                            "Pernyataan benar. Pada mesin kalor, hukum pertama termodinamika memberi $Q_H=W+Q_C$, dengan $Q_H$ kalor yang diserap, $W$ kerja yang dihasilkan, dan $Q_C$ kalor yang dilepas ke reservoir bersuhu lebih rendah. Karena $Q_C>0$, tidak semua kalor yang masuk menjadi kerja.",
                                                            "Alasan juga benar. Siklus Carnot terdiri atas dua proses isotermis dan dua proses adiabatis.",
                                                            "Namun, alasan hanya menyebutkan jenis proses dalam siklus Carnot. Pernyataan tersebut dijelaskan oleh adanya kalor yang dilepas ke reservoir dingin dan batas konversi kalor menjadi kerja, bukan semata-mata oleh jumlah proses isotermis dan adiabatis.",
                                                            "Jadi pernyataan dan alasan benar, tetapi tidak menunjukkan hubungan sebab-akibat. Sesuai Petunjuk B, jawabannya B.",
                                                          ]
                                                        : number === 41
                                                          ? [
                                                              "Pernyataan benar: mobil mengalami perlambatan dan kecepatannya turun dari $v_1$ menjadi $v_2$.",
                                                              "Alasan benar: karena $v_1>v_2$, energi kinetik awal $K_1=\\frac12mv_1^2$ lebih besar daripada energi kinetik akhir $K_2=\\frac12mv_2^2$.",
                                                              "Menurut teorema usaha-energi, kerja resultan $W_{\\mathrm{net}}=\\Delta K=K_2-K_1$. Karena $K_2<K_1$, maka $W_{\\mathrm{net}}<0$.",
                                                              "Alasan secara langsung menjelaskan tanda negatif kerja pada pernyataan. Jadi keduanya benar dan berhubungan sebab-akibat; sesuai Petunjuk B, jawabannya A.",
                                                            ]
                                                          : number === 42
                                                            ? [
                                                                "Pernyataan benar. Pada kesetimbangan elektrostatis, medan listrik di dalam rongga konduktor bernilai nol, sehingga orang di dalamnya tidak mengalami medan listrik yang dapat menyebabkan tersetrum saat menyentuh dinding bagian dalam.",
                                                                "Alasan benar. Medan listrik di dalam rongga nol dan tidak ada muatan pada permukaan bagian dalam bola; kelebihan muatan konduktor berada di permukaan luarnya.",
                                                                "Alasan menjelaskan pernyataan: rongga terlindung secara elektrostatis dan tidak ada muatan di permukaan dalam yang menimbulkan beda potensial pada orang tersebut. Jadi pernyataan dan alasan benar serta berhubungan sebab-akibat; sesuai Petunjuk B jawabannya A.",
                                                              ]
                                                            : number === 43
                                                              ? [
                                                                  "Jarak antarcelah kisi dihitung dari $d=\\frac{1\\,\\mathrm{cm}}{500}=\\frac{10^{-2}\\,\\mathrm{m}}{500}=2\\times10^{-5}\\,\\mathrm{m}$, sehingga pernyataan (1) benar.",
                                                                  "Persamaan kisi difraksi adalah $d\\sin\\theta=n\\lambda$. Untuk orde $n$ dan jarak celah $d$ tertentu, sudut difraksi $\\theta$ bergantung pada panjang gelombang $\\lambda$; pernyataan (2) benar.",
                                                                  "Kisi mendispersikan warna karena panjang gelombang berbeda mengalami sudut difraksi berbeda, jadi (3) benar. Kisi tidak berfungsi mempolarisasikan gelombang, sehingga (4) salah.",
                                                                  "Yang benar adalah (1), (2), dan (3). Sesuai Petunjuk C, jawabannya A.",
                                                                ]
                                                              : number === 44
                                                                ? [
                                                                    "Saat peluru ditembakkan, interaksi gaya antara senapan dan penembak berlangsung dalam selang waktu singkat dan menimbulkan impuls; pernyataan (1) dan (3) benar.",
                                                                    "Untuk sistem senapan-peluru, momentum total sebelum dan sesudah tembakan tetap jika impuls gaya eksternal diabaikan. Peluru memperoleh momentum ke depan dan senapan memperoleh momentum ke belakang, sehingga (2) benar.",
                                                                    "Energi kinetik sistem tidak kekal karena energi kimia dari propelan berubah menjadi energi kinetik, panas, bunyi, dan bentuk energi lain. Jadi (4) salah.",
                                                                    "Pernyataan yang benar adalah (1), (2), dan (3). Sesuai Petunjuk C, jawabannya A.",
                                                                  ]
                                                                : number === 45
                                                                  ? [
                                                                      "Ballast berperan saat penyalaan: perubahan arus pada induktor menghasilkan lonjakan tegangan yang membantu memulai pelucutan gas dalam tabung. Jadi (1) benar.",
                                                                      "Angka $10\\,\\mathrm{W}$ pada diagram adalah daya nominal lampu. Tanpa spesifikasi rugi daya ballast, tidak dapat dinyatakan sebagai sifat umum bahwa ballast membuat pemakaian daya selalu lebih besar dari $10\\,\\mathrm{W}$; pernyataan (2) tidak dipilih.",
                                                                      "Saat tabung menyala, ballast membatasi arus agar lampu beroperasi dengan stabil. Jadi (3) benar, sedangkan (4) salah karena mengalirkan arus bukan fungsi utama ballast.",
                                                                      "Yang benar adalah (1) dan (3). Sesuai Petunjuk C, jawabannya B.",
                                                                    ]
                                                                  : number === 46
                                                                    ? [
                                                                        "Setarakan reaksi pembakaran: $\\mathrm{ZnS(s)+\\frac32O_2(g)\\rightarrow ZnO(s)+SO_2(g)}$.",
                                                                        "Dari reaksi $\\mathrm{2Zn(s)+O_2(g)\\rightarrow2ZnO(s)}$, entalpi pembentukan satu mol $\\mathrm{ZnO}$ adalah $-696{,}0/2=-348{,}0\\,\\mathrm{kJ/mol}$.",
                                                                        "Gunakan data entalpi pembentukan: $\\Delta H^\\circ=[\\Delta H_f^\\circ(\\mathrm{ZnO})+\\Delta H_f^\\circ(\\mathrm{SO_2})]-\\Delta H_f^\\circ(\\mathrm{ZnS})$.",
                                                                        "Maka $\\Delta H^\\circ=[-348{,}0+(-296{,}1)]-(-202{,}9)=-441{,}2\\,\\mathrm{kJ/mol}$. Jawabannya C.",
                                                                      ]
                                                                    : number === 47
                                                                      ? [
                                                                          "Mol Cu yang mengendap di katoda adalah $n_{\\mathrm{Cu}}=\\frac{3{,}175\\,\\mathrm{g}}{63{,}5\\,\\mathrm{g/mol}}=0{,}050\\,\\mathrm{mol}$.",
                                                                          "Reaksi katoda $\\mathrm{Cu^{2+}+2e^-\\rightarrow Cu}$ menunjukkan bahwa jumlah elektron yang mengalir adalah $n_{e^-}=2(0{,}050)=0{,}100\\,\\mathrm{mol}$.",
                                                                          "Pada anoda platina, air teroksidasi: $\\mathrm{2H_2O\\rightarrow O_2+4H^++4e^-}$. Jadi $n_{\\mathrm{O_2}}=0{,}100/4=0{,}025\\,\\mathrm{mol}$.",
                                                                          "Pada STP, $V=nV_m=0{,}025(22{,}4)=0{,}56\\,\\mathrm{L}$. Jawabannya D.",
                                                                        ]
                                                                      : number === 48
                                                                        ? [
                                                                            "Konsentrasi awal dalam volume $0{,}250\\,\\mathrm{L}$ adalah $[\\mathrm{N_2}]_0=0{,}020/0{,}250=0{,}080\\,\\mathrm{M}$ dan $[\\mathrm{O_2}]_0=0{,}015/0{,}250=0{,}060\\,\\mathrm{M}$.",
                                                                            "Sebanyak $25\\%$ dari $20\\,\\mathrm{mmol}$ $\\mathrm{N_2}$ bereaksi, yaitu $5\\,\\mathrm{mmol}$. Dari rasio $2\\mathrm{N_2}:1\\mathrm{O_2}$, $2{,}5\\,\\mathrm{mmol}$ $\\mathrm{O_2}$ ikut bereaksi.",
                                                                            "Sisa reaktan adalah $15\\,\\mathrm{mmol}$ $\\mathrm{N_2}$ dan $12{,}5\\,\\mathrm{mmol}$ $\\mathrm{O_2}$, sehingga konsentrasi akhirnya masing-masing $0{,}060\\,\\mathrm{M}$ dan $0{,}050\\,\\mathrm{M}$.",
                                                                            "Hukum laju $v=k[\\mathrm{N_2}][\\mathrm{O_2}]$ memberi $v=0{,}75(0{,}060)(0{,}050)=2{,}25\\times10^{-3}\\,\\mathrm{M/s}$. Jawabannya B.",
                                                                          ]
                                                                        : number === 49
                                                                          ? [
                                                                              "Struktur unit ulang Dacron menunjukkan segmen aromatik tereftalat, $-\\mathrm{CO-C_6H_4-CO}-$, yang terhubung melalui ikatan ester dengan segmen $-\\mathrm{O-CH_2-CH_2-O}-$.",
                                                                              "Pemutusan ikatan ester pada batas unit ulang menghasilkan asam tereftalat $\\mathrm{HOOC-C_6H_4-COOH}$ dan etana-1,2-diol $\\mathrm{HO-CH_2-CH_2-OH}$.",
                                                                              "Kedua monomer tersebut membentuk poliester melalui reaksi kondensasi. Dari gambar opsi, pasangan ini adalah pilihan C.",
                                                                            ]
                                                                          : number === 50
                                                                            ? [
                                                                                "Jumlah elektron tiap ion: $\\mathrm{Na^+}$ memiliki $11-1=10$, $\\mathrm{Mg^{2+}}$ memiliki $12-2=10$, dan $\\mathrm{Al^{3+}}$ memiliki $13-3=10$ elektron.",
                                                                                "Ketiganya isoelektronik. Semakin besar muatan inti, semakin kuat elektron ditarik ke inti dan semakin kecil jari-jari ion.",
                                                                                "Urutan jari-jari adalah $\\mathrm{Na^+>Mg^{2+}>Al^{3+}}$, yaitu pilihan A.",
                                                                              ]
                                                                            : number === 51
                                                                              ? [
                                                                                  "Molekul $\\mathrm{CF_4}$ dan $\\mathrm{CCl_4}$ berbentuk tetrahedral simetris; momen dipol ikatannya saling meniadakan sehingga keduanya nonpolar.",
                                                                                  "Pada $\\mathrm{CH_3F}$, $\\mathrm{CH_3Br}$, dan $\\mathrm{CH_3I}$ bentuk molekulnya tidak simetris sehingga memiliki momen dipol bersih.",
                                                                                  "Dari senyawa yang diberikan, momen dipol terbesar adalah milik $\\mathrm{CH_3F}$. Jadi jawabannya A.",
                                                                                ]
                                                                              : number === 52
                                                                                ? [
                                                                                    "Setarakan reaksi: $\\mathrm{Na_2CrO_4+2AgNO_3\\rightarrow Ag_2CrO_4(s)+2NaNO_3}$.",
                                                                                    "Mol awal $\\mathrm{Na_2CrO_4}=0{,}300(0{,}05)=0{,}015\\,\\mathrm{mol}$; mol awal $\\mathrm{AgNO_3}=0{,}200(0{,}10)=0{,}020\\,\\mathrm{mol}$.",
                                                                                    "Untuk menghabiskan seluruh kromat dibutuhkan $0{,}030\\,\\mathrm{mol}$ $\\mathrm{AgNO_3}$, tetapi hanya tersedia $0{,}020\\,\\mathrm{mol}$. Maka $\\mathrm{AgNO_3}$ pereaksi pembatas dan $0{,}010\\,\\mathrm{mol}$ $\\mathrm{Na_2CrO_4}$ bereaksi.",
                                                                                    "Sisa $\\mathrm{Na_2CrO_4}=0{,}015-0{,}010=0{,}005\\,\\mathrm{mol}$. Volume akhir $0{,}300+0{,}200=0{,}500\\,\\mathrm{L}$, sehingga konsentrasi sisa $0{,}005/0{,}500=0{,}010\\,\\mathrm{M}$. Jawabannya A.",
                                                                                  ]
                                                                                : number === 53
                                                                                  ? [
                                                                                      "Massa molar $\\mathrm{CaMg(CO_3)_2}=40+24+2(12+3\\cdot16)=184\\,\\mathrm{g/mol}$.",
                                                                                      "Dalam satu mol dolomit terdapat dua mol atom karbon, bermassa $2(12)=24\\,\\mathrm{g}$. Fraksi massa karbon adalah $24/184$.",
                                                                                      "Jika karbonnya bermassa $48\\,\\mathrm{mg}$, maka massa dolomit $=48\\left(\\frac{184}{24}\\right)=368\\,\\mathrm{mg}$. Jawabannya E.",
                                                                                    ]
                                                                                  : number === 54
                                                                                    ? [
                                                                                        "Mol Ar $=20/40=0{,}50\\,\\mathrm{mol}$; massa molar asetilena $\\mathrm{C_2H_2}=2(12)+2(1)=26\\,\\mathrm{g/mol}$ sehingga molnya $13/26=0{,}50\\,\\mathrm{mol}$.",
                                                                                        "Mol He $=1/4=0{,}25\\,\\mathrm{mol}$. Jadi jumlah mol total $n=0{,}50+0{,}50+0{,}25=1{,}25\\,\\mathrm{mol}$.",
                                                                                        "Gunakan hukum gas ideal untuk campuran: $P_{\\mathrm{total}}V=nRT$. Maka $P_{\\mathrm{total}}=\\frac{1{,}25RT}{0{,}75}=\\frac53RT$.",
                                                                                        "Tekanan total adalah $\\frac53RT$, yaitu pilihan D.",
                                                                                      ]
                                                                                    : number === 55
                                                                                      ? [
                                                                                          "Mol awal asam $\\mathrm{HC_3H_5O_2}=45(0{,}2)=9\\,\\mathrm{mmol}$, sedangkan mol basa konjugat $\\mathrm{C_3H_5O_2^-}=55(0{,}10)=5{,}5\\,\\mathrm{mmol}$.",
                                                                                          "Mol $\\mathrm{NaOH}=40\\,\\mathrm{mg}/40\\,\\mathrm{mg/mmol}=1\\,\\mathrm{mmol}$. Reaksi netralisasi menghabiskan $1\\,\\mathrm{mmol}$ asam dan membentuk $1\\,\\mathrm{mmol}$ basa konjugat.",
                                                                                          "Sesudah reaksi, mol asam $=8\\,\\mathrm{mmol}$ dan mol basa konjugat $=6{,}5\\,\\mathrm{mmol}$. Rasio yang diminta adalah $8/6{,}5=16/13$.",
                                                                                          "Jadi jawabannya D.",
                                                                                        ]
                                                                                      : number === 56
                                                                                        ? [
                                                                                            "Mol awal $\\mathrm{HCOOH}=0{,}020(0{,}200)=0{,}004\\,\\mathrm{mol}$ dan mol $\\mathrm{NaOH}=0{,}010(0{,}200)=0{,}002\\,\\mathrm{mol}$.",
                                                                                            "Reaksi netralisasi menyisakan $0{,}002\\,\\mathrm{mol}$ $\\mathrm{HCOOH}$ dan membentuk $0{,}002\\,\\mathrm{mol}$ $\\mathrm{HCOO^-}$.",
                                                                                            "Dengan persamaan Henderson–Hasselbalch, $\\mathrm{pH}=pK_a+\\log\\frac{[\\mathrm{HCOO^-}]}{[\\mathrm{HCOOH}]}=pK_a$ karena kedua konsentrasi sama.",
                                                                                            "Maka $\\mathrm{pH}=-\\log(1{,}8\\times10^{-4})=4-\\log1{,}8$, yaitu pilihan E.",
                                                                                          ]
                                                                                        : number === 57
                                                                                          ? [
                                                                                              "Senyawa 1–3 memiliki halogen pada karbon beta. Efek induksi penarik elektron mengikuti kekuatan $\\mathrm{F>Cl>Br}$, sehingga urutan keasamannya $\\mathrm{FCH_2CH_2COOH>ClCH_2CH_2COOH>BrCH_2CH_2COOH}$.",
                                                                                              "Karena senyawa 1 bukan yang paling rendah keasamannya, pernyataan (1) salah. Senyawa 2 lebih asam daripada 3, jadi (2) benar; senyawa 3 tidak lebih asam daripada 1, jadi (3) salah.",
                                                                                              "Pada senyawa 4, atom F terikat pada karbon alfa, lebih dekat ke gugus $\\mathrm{-COOH}$ daripada pada senyawa 1–3. Efek induksinya paling kuat, sehingga pernyataan (4) benar.",
                                                                                              "Pernyataan yang benar adalah (2) dan (4). Sesuai Petunjuk C, jawabannya C.",
                                                                                            ]
                                                                                          : number === 58
                                                                                            ? [
                                                                                                "Gunakan $E^\\circ_{\\mathrm{sel}}=E^\\circ_{\\mathrm{red,kanan}}-E^\\circ_{\\mathrm{red,kiri}}$; notasi sel menempatkan anoda di kiri dan katoda di kanan.",
                                                                                                "Untuk (1), $E^\\circ_{\\mathrm{sel}}=0{,}337-(-2{,}906)=+3{,}243\\,\\mathrm{V}$, jadi spontan. Untuk (2), $E^\\circ_{\\mathrm{sel}}=-0{,}403-(+0{,}337)=-0{,}740\\,\\mathrm{V}$, jadi tidak spontan.",
                                                                                                "Untuk (3), $E^\\circ_{\\mathrm{sel}}=-0{,}403-(-2{,}906)=+2{,}503\\,\\mathrm{V}$, jadi spontan. Untuk (4), $E^\\circ_{\\mathrm{sel}}=+0{,}337-(-0{,}277)=+0{,}614\\,\\mathrm{V}$, juga spontan.",
                                                                                                "Jadi (1), (3), dan (4) benar. Kombinasi ini tidak tersedia pada Petunjuk C, sehingga tidak ada opsi yang tepat tanpa memperbaiki soal atau petunjuk.",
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
