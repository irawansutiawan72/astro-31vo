import type { TkaPredictionQuestion } from "./prediksiMatematika2026";

const single = (number:number,prompt:string,options:string[],answer:number,explanation:string,images?:string[],table?:{headers:string[];rows:string[][]}):TkaPredictionQuestion => ({kind:"single",number,prompt,options,answer,explanation,images,table});
const multiple = (number:number,prompt:string,options:string[],answers:number[],explanation:string,images?:string[],table?:{headers:string[];rows:string[][]}):TkaPredictionQuestion => ({kind:"multiple",number,prompt,options,answers,explanation,images,table});
const tf = (number:number,prompt:string,statements:string[],answers:boolean[],explanation:string,images?:string[],table?:{headers:string[];rows:string[][]}):TkaPredictionQuestion => ({kind:"true-false",number,prompt,statements,answers,explanation,images,table});

const paket12BaseQuestions:TkaPredictionQuestion[] = [
 tf(1,"Berilah tanda √ pada kolom benar atau salah untuk setiap pernyataan berikut!",["$15+9\\div0,3-20=25$","$-4-(-5)+\\frac34\\div0,25=4$","$16+\\frac14\\div\\frac1{16}-13=3$"],[true,true,false],"Pernyataan 1: $15+30-20=25$. Pernyataan 2: $1+3=4$. Pernyataan 3: $16+4-13=7$."),
 single(2,"Sebuah Toko Pakaian menjelang Tahun Baru memberikan diskon 10% untuk semua jenis baju. Diketahui harga baju Jenis Tunik adalah $\\frac13$ dari baju Gamis dan harga kemeja 0,75 dari harga Gamis. Jika harga Gamis adalah Rp300.000,00, maka harga pembelian 2 baju Tunik dan 1 kemeja setelah didiskon adalah ….",["Rp382.500,00","Rp482.500,00","Rp550.000,00","Rp555.000,00"],0,"Tunik $=100.000$, kemeja $=225.000$. Setelah diskon 10%, $2(90.000)+202.500=382.500$."),
 multiple(3,"Bentuk sederhana dari $2x+3y-4+5x-y+3$ adalah… Manakah pernyataan di bawah yang sesuai?",["$7x+2y-1$","$7x-4y+7$","$2y+7x-1$","$2y-7x+7$"],[0,2],"Gabungkan suku sejenis: $(2x+5x)+(3y-y)+(-4+3)=7x+2y-1$."),
 single(4,"Penyelesaian dari $4(2x-4)=6(x+2)$ adalah ….",["$x=-14$","$x=-2$","$x=14$","$x=2$"],2,"$8x-16=6x+12$, sehingga $2x=28$ dan $x=14$."),
 single(5,"Penyelesaian dari pertidaksamaan $3x+15<x+45$ adalah ….",["$x<20$","$x<15$","$x>20$","$x>10$"],1,"$3x+15<x+45\\Rightarrow2x<30\\Rightarrow x<15$."),
 multiple(6,"Harga $\\frac14$ kg bawang putih hari ini adalah Rp12.500. Jika ingin membeli bawang putih sebanyak 2,5 kg, pernyataan berikut yang benar sesuai harga yang harus dibayar adalah ….",["Dibayar dengan 2 lembar Rp100.000, masih kembali Rp75.000.","Dibayar dengan 2 lembar Rp50.000, masih kembali Rp10.000.","Dibayar dengan 3 lembar Rp50.000, masih kembali Rp25.000.","Dibayar dengan 3 lembar Rp50.000, masih kembali Rp10.000."],[0,2],"Harga 1 kg $=50.000$, harga 2,5 kg $=125.000$. Dari Rp200.000 kembali Rp75.000; dari Rp150.000 kembali Rp25.000."),
 single(7,"Dengan 10 pekerja pembangunan gedung selesai selama 16 hari. Jika pembangunan gedung tersebut ingin diselesaikan dalam 8 hari, maka agar selesai tepat waktu dibutuhkan tambahan pekerja sebanyak ….",["6 pekerja","7 pekerja","8 pekerja","10 pekerja"],3,"Perbandingan berbalik nilai: $10\\times16=n\\times8$, diperoleh $n=20$. Tambahan pekerja $=20-10=10$."),
 multiple(8,"Sebuah toko memberikan diskon 30% untuk pembelian barang yang harganya di atas Rp400.000,00. Siti membeli tas seharga Rp480.000,00 dan dompet Rp180.000,00. Ia juga mendapatkan tambahan potongan Rp20.000,00 jika total belanja setelah diskon melebihi Rp500.000,00. Pernyataan berikut yang benar adalah ….",["Dompet mendapatkan diskon karena harganya lebih dari Rp400.000.","Total harga yang harus dibayar Siti Rp496.000.","Setelah diskon, harga tas menjadi Rp336.000.","Siti mendapat potongan tambahan Rp120.000 karena total belanja setelah diskon melebihi Rp500.000."],[1,2],"Hanya tas mendapat diskon 30%; harga tas Rp336.000 dan dompet Rp180.000. Total Rp516.000 sebelum potongan tambahan Rp20.000, sehingga dibayar Rp496.000."),
 single(9,"Persegi berikut memiliki panjang sisi 20 cm. Pada persegi terdapat empat buah segitiga sama kaki yang kongruen disusun seperti gambar. Jumlah luas keempat segitiga tersebut adalah ….",["50 cm²","100 cm²","200 cm²","250 cm²"],1,"Luas satu segitiga $=\\frac12\\times10\\times5=25$ cm², jadi luas empat segitiga $=4\\times25=100$ cm².",["/tka-paket12/rId20.png"]),
 single(10,"Rusdi akan mengecat dinding belakang rumah yang tampak seperti pada gambar dengan luas 273 m². Terdapat empat merek cat di sebuah toko seperti ditunjukkan tabel. Agar Rusdi bisa menghemat biaya, merek cat yang seharusnya dibeli adalah ….",["Dulux Catylac","Nippon Paint","Avitex","Metrolite"],3,"Luas dinding 273 m². Biaya per m² dan kebutuhan kemasan: Dulux Rp4.000/m² (7 kemasan), Nippon Rp3.000/m² (5 kemasan), Avitex Rp3.000/m² (6 kemasan), Metrolite Rp2.800/m² (5 kemasan). Metrolite paling hemat.",["/tka-paket12/rId23.png"],{headers:["Merk Cat","Harga @ 5 kg","1 kemasan 5 kg dapat mengecat"],rows:[["Dulux Catylac","Rp160.000","40 m²"],["Nippon Paint","Rp180.000","60 m²"],["Avitex","Rp150.000","50 m²"],["Metrolite","Rp168.000","60 m²"]]}),
 multiple(11,"Perhatikan gambar yang terbentuk dari gabungan persegi panjang, dua segitiga sama kaki yang kongruen dan dua setengah lingkaran! Panjang AE = BE = CF = DF dan tinggi segitiga 8 m. Dari pernyataan berikut yang benar adalah ….",["Keliling gambar 62 m","Panjang AE = 12 m","Luas gambar = 218,5 m²","Luas kedua segitiga = 96 m²"],[0,2,3],"Keliling $=22+4\\times10=62$ m. Luas $=12\\times7+\\frac{22}{7}(3,5)^2+2\\times(\\frac12\\times12\\times8)=84+38,5+96=218,5$ m². Luas satu segitiga $=48$ m², jadi luas kedua segitiga $=96$ m².",["/tka-paket12/rId26.png"]),
 single(12,"Tabel berikut menunjukkan nilai ujian Matematika siswa kelas IX. Jika satu siswa yang mendapat nilai 60 tidak hadir dan nilainya tidak dihitung, maka perubahan rata-rata nilai kelas tersebut menjadi ….",["Rata-rata naik","Rata-rata turun","Rata-rata tetap","Tidak dapat ditentukan"],0,"Nilai yang dikeluarkan adalah di bawah rata-rata, sehingga rata-rata siswa yang dihitung naik.",undefined,{headers:["Nilai","Frekuensi"],rows:[["60","2"],["70","3"],["80","5"],["90","4"],["100","1"]]}),
 tf(13,"Suatu kelas melakukan survei tentang jenis buah yang paling disukai oleh murid, diperoleh hasil survei pada diagram batang berikut. Tentukan benar atau salah untuk setiap pernyataan berikut.",["Jumlah murid yang menyukai buah adalah 48 orang.","Persentase jumlah murid yang suka buah apel adalah 25%.","Jumlah murid yang suka buah mangga lebih banyak daripada yang suka jeruk."],[true,true,false],"Total $12+8+9+6+13=48$; apel $12/48=25\\%$; mangga 8 kurang dari jeruk 9.",["/tka-paket12/rId29.png"]),
 single(14,"Seorang petani menanam pohon mangga di sepanjang jalan menuju rumahnya. Ia menanam pohon pertama berjarak 3 meter dari gerbang, dan setiap pohon berikutnya berjarak 5 meter dari pohon sebelumnya. Jika panjang jalan itu 73 meter, banyak pohon yang dapat ditanam petani tersebut adalah ….",["12","13","14","15"],3,"Posisi pohon: $3,8,13,\\ldots,73$. $73=3+(n-1)5$, sehingga $n=15$."),
 multiple(15,"Perhatikan gambar berikut. Pernyataan yang sesuai dengan gambar di atas adalah ….",["Nilai $a=70$","Nilai $b=60$","Nilai $c=50$","Nilai $d=110$"],[0,2],"Sudut $a$ berpelurus dengan $110^\\circ$, jadi $a=70^\\circ$. Sudut di atas garis mendatar berjumlah $180^\\circ$, sehingga sudut pada garis sejajar itu $=180^\\circ-60^\\circ-70^\\circ=50^\\circ$. Maka $b=50^\\circ$ (bertolak belakang), $c=50^\\circ$ (sehadap), dan $d=180^\\circ-50^\\circ=130^\\circ$.",["/tka-paket12/rId32.png"]),
 single(16,"Diketahui rumus fungsi $f(x)=9-2x$. Jika domain fungsi $P=\{1,2,3,4\}$ maka range fungsi tersebut adalah ….",["{1,3,5,7}","{7,8,9,10}","{7,14,21,28}","{11,13,15,17}"],0,"$f(1)=7,f(2)=5,f(3)=3,f(4)=1$, sehingga range $=\{1,3,5,7\}$."),
 single(17,"Perhatikan diagram panah fungsi berikut. Nilai yang tepat untuk mengganti N adalah ….",["0","6","10","16"],0,"Dari pasangan $(2,8)$ dan $(8,2)$ diperoleh $f(x)=10-x$; untuk 10, $N=0$.",["/tka-paket12/rId35.png"]),
 tf(18,"Tarif parkir di suatu taman kota adalah Rp5.000 untuk mobil dan Rp2.000 untuk motor. Pada hari Minggu sore terdapat total 35 kendaraan yang parkir, dengan total pendapatan Rp100.000. Misalkan $x$ mobil dan $y$ motor; nyatakan benar atau salah pernyataan berikut.",["Salah satu model persamaannya adalah $5x+2y=100$.","Banyaknya mobil yang parkir adalah 15 unit.","Banyaknya motor yang parkir adalah 25 unit."],[true,false,true],"Dalam ribuan, $x+y=35$ dan $5x+2y=100$. Penyelesaiannya $x=10,y=25$."),
 single(19,"Seorang anggota Pramuka sedang mengecek beberapa pos kegiatan di lapangan. Dari pos pertama, ia berjalan sejauh 20 meter ke timur, lalu berbelok ke selatan 24 meter, lalu ke barat 13 meter. Jarak terdekat antara posisinya yang terakhir dengan pos pertama adalah ….",["9 meter","21 meter","25 meter","31 meter"],2,"Perpindahan mendatar $=20-13=7$ m dan vertikal 24 m, sehingga jarak $=\\sqrt{7^2+24^2}=25$ m."),
 multiple(20,"Gambar di bawah ini menunjukkan bagian dari suatu konstruksi jembatan. Tali baja AC dan DC menyangga tiang AB dari titik pancang yang sama yaitu titik C. Pernyataan yang sesuai dengan situasi di atas adalah ….",["Tinggi tiang AB adalah 25 meter.","Jarak dari titik A ke titik D adalah 7 meter","Jarak dari titik B ke titik D adalah 9 meter","Titik D tepat berada di tengah tiang AB."],[1,2],"Dari segitiga siku-siku ABC, $AB=\\sqrt{20^2-12^2}=16$ m. Dari segitiga siku-siku DBC, $BD=\\sqrt{15^2-12^2}=9$ m, sehingga $AD=AB-BD=16-9=7$ m. Titik tengah AB berjarak 8 m dari A, jadi D bukan titik tengah.",["/tka-paket12/rId38.png"]),
 multiple(21,"Limas T.ABCD mempunyai alas persegi berukuran 12 cm, dan tinggi 8 cm. Pernyataan yang sesuai dengan gambar di atas adalah ….",["Volume limas adalah 576 cm³","Panjang TE = 10 cm","Luas segitiga TAB adalah 48 cm²","Luas seluruh permukaan limas adalah 384 cm²"],[1,3],"Volume $=384$ cm³; TE $=10$ cm; luas segitiga TAB $=60$ cm²; luas permukaan $384$ cm².",["/tka-paket12/rId41.png"]),
 single(22,"Rani mempunyai cetakan berbentuk prisma seperti gambar berikut. Ia mempunyai adonan kue yang akan dipanggang menggunakan cetakan tersebut. Banyaknya adonan maksimal yang dapat dituangkan ke dalam cetakan adalah ….",["652 ml","540 ml","492 ml","360 ml"],1,"Alas prisma berbentuk trapesium dengan sisi sejajar 6 cm dan 12 cm serta tinggi 4 cm. Luas alasnya 36 cm². Panjang prisma 15 cm, sehingga volumenya 36 × 15 = 540 cm³ = 540 ml.",["/tka-paket12/rId44.png"]),
 single(23,"Perhatikan gambar. Sebuah tabung berisi penuh air 900 cm³. Air tersebut dituang ke dalam dua buah mangkuk berbentuk setengah bola sampai penuh. Sisa air dalam tabung adalah ….",["150 cm³","300 cm³","450 cm³","600 cm³"],1,"Diameter tabung dan dua mangkuk sama. Tinggi tabung sama dengan diameternya, sehingga volume bola yang dituang adalah dua pertiga volume tabung. Sisa air adalah 900 − 600 = 300 cm³.",["/tka-paket12/rId47.png"]),
 single(24,"Perhatikan gambar. Sebuah bandul tampak seperti pada gambar. Luas permukaan bandul adalah ….",["$60\\pi$ mm²","$72\\pi$ mm²","$132\\pi$ mm²","$204\\pi$ mm²"],2,"Jari-jari bandul 6 mm dan tinggi kerucut 14 − 6 = 8 mm, sehingga garis pelukisnya 10 mm. Luas selimut kerucut 60π mm² dan luas permukaan setengah bola 72π mm². Luas totalnya 132π mm².",["/tka-paket12/rId50.png"]),
 multiple(25,"Sebuah foto ditempel pada selembar karton dengan letak seperti pada gambar. Di sebelah atas dan bawah foto terdapat sisa karton masing-masing sekitar 5 cm. Jika foto dan karton sebangun, pernyataan berikut yang benar adalah ….",["Tinggi foto adalah 45 cm","Lebar foto adalah 64 cm","Lebar karton yang tersisa di kanan dan kiri foto adalah 8 cm","Selisih luas karton dan foto adalah 1.440 cm²"],[1,2,3],"Kartonnya 80×50 cm dan foto 64×40 cm; sisa kiri-kanan 8 cm; selisih luas $4000-2560=1440$ cm².",["/tka-paket12/rId53.png"]),
 tf(26,"Diketahui segitiga ABC kongruen dengan segitiga RTS, $m\\angle A=55^\\circ$ dan $m\\angle T=87^\\circ$. Berdasarkan gambar di atas, berilah tanda centang setiap pernyataan berikut.",["$\\angle B=87^\\circ$","$\\angle R=36^\\circ$","$\\angle S=38^\\circ$"],[true,false,true],"Korespondensi sudutnya adalah $\\angle A=\\angle R=55^\\circ$, $\\angle B=\\angle T=87^\\circ$, dan $\\angle C=\\angle S=180^\\circ-55^\\circ-87^\\circ=38^\\circ$.",["/tka-paket12/rId56.png"]),
 single(27,"Sebuah dadu dilemparkan sebanyak 100 kali. Banyak kejadian muncul mata dadu dicatat dalam tabel berikut. Frekuensi relatif munculnya mata dadu prima dari percobaan tersebut adalah ….",["0,63","0,48","0,30","0,28"],1,"Jumlah prima: mata 2,3,5 = $20+10+18=48$; frekuensi relatif $48/100=0,48$.",undefined,{headers:["Mata Dadu","Banyak Kejadian"],rows:[["1","15"],["2","20"],["3","10"],["4","23"],["5","18"],["6","14"]]}),
 tf(28,"Di antara pernyataan-pernyataan berikut tentukan mana yang benar dan mana yang salah.",["$8^5\\times8^6=8^{30}$","$5^{-3}:5^{-6}=5^3$","Nilai $x$ yang memenuhi $2^x=512$ adalah $x=9$"],[false,true,true],"Sifat pangkat perkalian menjumlahkan eksponen: $8^{11}$; pembagian menghasilkan $5^3$; $512=2^9$."),
 multiple(29,"Dalam sebuah kantong berisi bola bernomor seperti pada gambar berikut. Mira mengambil sebuah bola, peluang terambilnya bola bernomor prima atau kelipatan tiga adalah ….",["$\\frac{8}{12}$","$\\frac{4}{12}$","$\\frac{2}{3}$","$\\frac{1}{3}$"],[0,2],"Prima atau kelipatan tiga: $\\{2,3,5,6,7,9,11,12\\}$ = 8 dari 12; $8/12=2/3$.",["/tka-paket12/rId59.png"]),
 multiple(30,"Persegi panjang ABCD didilatasi dengan pusat $O(0,0)$ faktor skala 4 menghasilkan bayangan A'B'C'D'. Pernyataan yang benar adalah ….",["Koordinat A' adalah (-4,-4)","Koordinat B' adalah (20,4)","$OA'=2OA$","Luas A'B'C'D' = 16 kali luas ABCD"],[1,3],"Dengan faktor skala 4, $B'(20,4)$ dan luas bayangan 16 kali luas asal.",["/tka-paket12/rId62.png"]),
];

const layouts: Record<number, Partial<TkaPredictionQuestion>> = {
 9: {
   promptBefore: "Persegi berikut memiliki panjang sisi 20 cm. Pada persegi terdapat empat buah segitiga sama kaki yang kongruen disusun seperti gambar.",
   promptAfter: "Jumlah luas keempat segitiga tersebut adalah ….",
 },
 10: {
   promptBefore: "Rusdi akan mengecat dinding belakang rumah yang tampak seperti pada gambar.",
   promptAfter: "Terdapat empat merek cat di sebuah toko seperti ditunjukkan pada tabel. Agar Rusdi bisa menghemat biaya, merek cat yang seharusnya dibeli adalah ….",
   imageAfterTable: true,
 },
 11: {
   promptBefore: "Perhatikan gambar yang terbentuk dari gabungan persegi panjang, dua segitiga sama kaki yang kongruen dan dua setengah lingkaran!",
   promptAfter: "Panjang AE = BE = CF = DF dan tinggi segitiga 8 m. Dari pernyataan berikut yang benar adalah ….",
 },
 12: {
   promptBefore: "Tabel berikut menunjukkan nilai ujian Matematika siswa kelas IX:",
   promptAfter: "Jika satu siswa yang mendapat nilai 60 tidak hadir dan nilainya tidak dihitung, maka perubahan rata-rata nilai kelas tersebut menjadi ….",
 },
 13: {
   promptBefore: "Suatu kelas melakukan survei tentang jenis buah yang paling disukai oleh murid, diperoleh hasil survei yang ditunjukkan pada diagram batang berikut:",
   promptAfter: "Tentukan benar atau salah untuk setiap pernyataan berikut.",
 },
 15: {
   promptBefore: "Perhatikan gambar berikut.",
   promptAfter: "Pernyataan yang sesuai dengan gambar di atas adalah ….",
 },
 17: {
   promptBefore: "Perhatikan diagram panah fungsi berikut.",
   promptAfter: "Nilai yang tepat untuk mengganti N adalah ….",
 },
 20: {
   promptBefore: "Gambar di bawah ini menunjukkan bagian dari suatu konstruksi jembatan. Tali baja AC dan DC menyangga tiang AB dari titik pancang yang sama yaitu titik C.",
   promptAfter: "Pernyataan yang sesuai dengan situasi di atas adalah ….",
 },
 21: {
   promptBefore: "Perhatikan gambar di bawah ini. Limas T.ABCD mempunyai alas persegi berukuran 12 cm, dan tinggi 8 cm.",
   promptAfter: "Pernyataan yang sesuai dengan gambar di atas adalah ….",
 },
 22: {
   promptBefore: "Rani mempunyai cetakan berbentuk prisma seperti gambar berikut.",
   promptAfter: "Ia mempunyai adonan kue yang akan dipanggang menggunakan cetakan tersebut. Banyaknya adonan maksimal yang dapat dituangkan ke dalam cetakan adalah ….",
 },
 23: {
   promptBefore: "Perhatikan gambar.",
   promptAfter: "Sebuah tabung berisi penuh air 900 cm³. Air tersebut dituang ke dalam dua buah mangkuk berbentuk setengah bola sampai penuh. Sisa air dalam tabung adalah ….",
 },
 24: {
   promptBefore: "Perhatikan gambar.",
   promptAfter: "Sebuah bandul tampak seperti pada gambar. Luas permukaan bandul adalah ….",
 },
 25: {
   promptBefore: "Perhatikan gambar. Sumber: https://voi.id/memori/186329/memori-bahaya-wedhus-gembel-dalam-erupsi-gunung-merapi-2010",
   promptAfter: "Di sebelah atas dan bawah foto terdapat sisa karton masing-masing sekitar 5 cm. Jika foto dan karton sebangun, pernyataan berikut yang benar adalah ….",
 },
 26: {
   promptBefore: "Perhatikan gambar berikut. Diketahui segitiga ABC kongruen dengan segitiga RTS, m ∠A = 55° dan m ∠T = 87°.",
   promptAfter: "Berdasarkan gambar di atas, berilah tanda centang setiap pernyataan berikut.",
 },
 27: {
   promptBefore: "Sebuah dadu dilemparkan sebanyak 100 kali. Banyak kejadian muncul mata dadu dicatat dalam tabel berikut.",
   promptAfter: "Frekuensi relatif munculnya mata dadu prima dari percobaan tersebut adalah ….",
 },
 30: {
   promptBefore: "Persegi panjang ABCD didilatasi dengan pusat $O(0,0)$ faktor skala 4 menghasilkan bayangan A'B'C'D'. Perhatikan gambar.",
   promptAfter: "Pernyataan yang benar adalah ….",
 },
};

export const paket12Questions: TkaPredictionQuestion[] =
 paket12BaseQuestions.map((question) => ({
   ...question,
   ...layouts[question.number],
 }));
