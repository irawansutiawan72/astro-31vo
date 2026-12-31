import type { LatihanSoal } from "@/components/tka/TKAPemantapanLayout";

const figureClass = "mx-auto my-3 block w-full max-w-sm rounded-lg border border-border/40 bg-white p-2 text-slate-800";

const SelimutTabungContohSvg = () => (
  <svg viewBox="0 0 360 150" role="img" aria-label="Selimut tabung dengan panjang sisi mendatar 66 cm" className={figureClass}>
    <rect x="55" y="40" width="250" height="70" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
    <path d="M55 126 H305 M55 120 V132 M305 120 V132" stroke="#334155" strokeWidth="1.5" />
    <text x="180" y="32" fill="#0f172a" fontSize="14" textAnchor="middle">Selimut tabung</text>
    <text x="180" y="143" fill="#0f172a" fontSize="14" textAnchor="middle">Keliling alas = 66 cm</text>
  </svg>
);

const DuaTopiUlangTahunContohSvg = () => (
  <svg viewBox="0 0 340 230" role="img" aria-label="Dua topi ulang tahun berbentuk kerucut, masing-masing berdiameter 14 cm dan bergaris pelukis 25 cm" className={figureClass}>
    <g stroke="#713f12" strokeWidth="2">
      <path d="M92 38 L48 151 Q92 168 136 151 Z" fill="#fbbf24" />
      <ellipse cx="92" cy="151" rx="44" ry="12" fill="#fde68a" />
      <circle cx="92" cy="34" r="8" fill="#f472b6" />
      <path d="M226 38 L182 151 Q226 168 270 151 Z" fill="#60a5fa" />
      <ellipse cx="226" cy="151" rx="44" ry="12" fill="#bfdbfe" />
      <circle cx="226" cy="34" r="8" fill="#c084fc" />
    </g>
    <path d="M92 48 L69 108 M226 48 L203 108" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    <path d="M92 48 L115 108 M226 48 L249 108" stroke="#fef3c7" strokeWidth="4" strokeLinecap="round" />
    <path d="M52 188 H132 M52 183 V193 M132 183 V193" stroke="#334155" strokeWidth="1.5" />
    <text x="170" y="215" fill="#0f172a" fontSize="13" textAnchor="middle">Masing-masing: d = 14 cm, s = 25 cm</text>
  </svg>
);

const TumpengContohSvg = () => (
  <svg viewBox="0 0 360 250" role="img" aria-label="Nasi tumpeng berbentuk kerucut dengan diameter 42 cm dan tinggi 28 cm" className={figureClass}>
    <ellipse cx="180" cy="181" rx="119" ry="25" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.5" />
    <path d="M180 44 L94 172 Q180 195 266 172 Z" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
    <ellipse cx="180" cy="172" rx="86" ry="21" fill="#fde047" stroke="#a16207" strokeWidth="2" />
    <path d="M148 91 Q180 101 212 91 M133 116 Q180 128 227 116 M117 142 Q180 155 243 142" fill="none" stroke="#eab308" strokeWidth="3" />
    <path d="M180 44 V172" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 4" />
    <path d="M82 46 V172 M77 46 H87 M77 172 H87 M94 216 H266 M94 211 V221 M266 211 V221" stroke="#475569" strokeWidth="1.5" />
    <text x="65" y="116" fill="#0f172a" fontSize="12" transform="rotate(-90 65 116)">tinggi 28 cm</text>
    <text x="180" y="238" fill="#0f172a" fontSize="12" textAnchor="middle">diameter alas 42 cm</text>
    <g fill="#16a34a">
      <path d="M70 174 Q84 151 99 170 Q87 190 70 174 Z" />
      <path d="M260 170 Q278 151 291 174 Q275 190 260 170 Z" />
    </g>
    <g fill="#ef4444">
      <circle cx="111" cy="178" r="5" /><circle cx="248" cy="178" r="5" />
    </g>
  </svg>
);

const KubahGedungContohSvg = () => (
  <svg viewBox="0 0 360 270" role="img" aria-label="Gedung dengan atap setengah bola berdiameter 28 meter" className={figureClass}>
    <path d="M62 132 H298 V207 H62 Z" fill="#e0f2fe" stroke="#334155" strokeWidth="2.5" />
    <path d="M86 132 A94 94 0 0 1 274 132 Z" fill="#93c5fd" stroke="#1e3a8a" strokeWidth="3" />
    <circle cx="180" cy="35" r="6" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />
    <path d="M180 41 V132 M133 56 Q180 84 227 56 M105 96 Q180 121 255 96" fill="none" stroke="#1d4ed8" strokeWidth="2" opacity=".8" />
    <path d="M80 207 V159 Q80 145 94 145 Q108 145 108 159 V207 M148 207 V165 Q148 151 162 151 Q176 151 176 165 V207 M220 207 V165 Q220 151 234 151 Q248 151 248 165 V207 M272 207 V159 Q272 145 286 145 Q300 145 300 159 V207" fill="#bfdbfe" stroke="#475569" strokeWidth="2" />
    <path d="M70 226 H290 M70 221 V231 M290 221 V231" stroke="#334155" strokeWidth="1.5" />
    <text x="180" y="252" fill="#0f172a" fontSize="13" textAnchor="middle">diameter kubah = 28 m</text>
    <text x="180" y="121" fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">atap setengah bola</text>
  </svg>
);

const DrumPerbandinganContohSvg = () => (
  <svg viewBox="0 0 360 230" role="img" aria-label="Perbandingan dua tabung dengan ukuran yang tercantum" className={figureClass}>
    <g fill="#e0f2fe" stroke="#0369a1" strokeWidth="2">
      <path d="M35 65 A42 12 0 0 1 119 65 V175 A42 12 0 0 1 35 175 Z" />
      <ellipse cx="77" cy="65" rx="42" ry="12" />
      <path d="M220 107 A30 9 0 0 1 280 107 V175 A30 9 0 0 1 220 175 Z" />
      <ellipse cx="250" cy="107" rx="30" ry="9" />
    </g>
    <path d="M35 175 A42 12 0 0 0 119 175 M220 175 A30 9 0 0 0 280 175" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
    <text x="77" y="40" fill="#0f172a" fontSize="13" textAnchor="middle">Tabung besar</text>
    <text x="77" y="208" fill="#0f172a" fontSize="12" textAnchor="middle">r = 60 cm, t = 90 cm</text>
    <text x="250" y="83" fill="#0f172a" fontSize="13" textAnchor="middle">Tabung kecil</text>
    <text x="250" y="208" fill="#0f172a" fontSize="12" textAnchor="middle">r = 30 cm, t = 45 cm</text>
    <path d="M142 118 H194 M187 111 L195 118 L187 125" fill="none" stroke="#64748b" strokeWidth="2" />
  </svg>
);

const JuringKerucutContohSvg = () => (
  <svg viewBox="0 0 320 235" role="img" aria-label="Juring 288 derajat berjari-jari 25 cm" className={figureClass}>
    <path d="M160 116 L223 70 A78 78 0 1 0 223 162 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
    <path d="M160 116 L223 70 M160 116 L223 162" fill="none" stroke="#b45309" strokeWidth="2" />
    <circle cx="160" cy="116" r="4" fill="#b45309" />
    <text x="161" y="105" fill="#451a03" fontSize="13" fontWeight="700" textAnchor="middle">288°</text>
    <text x="224" y="112" fill="#451a03" fontSize="13" fontWeight="700">25 cm</text>
    <text x="160" y="219" fill="#451a03" fontSize="12" textAnchor="middle">Juring karton pembentuk kerucut</text>
  </svg>
);

const TabungKerucutContohSvg = () => (
  <svg viewBox="0 0 360 300" role="img" aria-label="Bangun gabungan kerucut dan tabung berdiameter 28 cm" className={figureClass}>
    <defs>
      <linearGradient id="brsl17-cylinder" x1="0" x2="1">
        <stop offset="0" stopColor="#0e7490" />
        <stop offset=".35" stopColor="#67e8f9" />
        <stop offset=".72" stopColor="#0891b2" />
        <stop offset="1" stopColor="#164e63" />
      </linearGradient>
      <linearGradient id="brsl17-cone" x1="0" x2="1">
        <stop offset="0" stopColor="#b45309" />
        <stop offset=".38" stopColor="#fcd34d" />
        <stop offset=".72" stopColor="#f59e0b" />
        <stop offset="1" stopColor="#92400e" />
      </linearGradient>
    </defs>
    <ellipse cx="180" cy="231" rx="98" ry="15" fill="#0f172a" opacity=".14" />
    <path d="M88 126 V220 A92 22 0 0 0 272 220 V126 Z" fill="url(#brsl17-cylinder)" stroke="#164e63" strokeWidth="2.5" />
    <path d="M180 30 L88 126 A92 22 0 0 0 272 126 Z" fill="url(#brsl17-cone)" stroke="#92400e" strokeWidth="2.5" />
    <path d="M180 30 L158 121 Q177 127 196 121 Z" fill="#fff7ed" opacity=".22" />
    <path d="M88 126 A92 22 0 0 1 272 126" fill="none" stroke="#78350f" strokeWidth="2" />
    <path d="M88 126 A92 22 0 0 0 272 126" fill="none" stroke="#78350f" strokeWidth="2" strokeDasharray="5 4" />
    <path d="M107 136 V210 M121 136 V213" stroke="#ecfeff" strokeWidth="3" opacity=".35" />
    <path d="M88 220 A92 22 0 0 0 272 220" fill="none" stroke="#164e63" strokeWidth="2.5" />
    <path d="M88 220 A92 22 0 0 1 272 220" fill="none" stroke="#164e63" strokeWidth="1.5" strokeDasharray="5 4" />
    <path d="M180 30 V126" stroke="#713f12" strokeWidth="1.5" strokeDasharray="5 4" opacity=".8" />
    <text x="195" y="78" fill="#422006" fontSize="12" fontWeight="700">tinggi kerucut 48 cm</text>
    <text x="180" y="184" fill="#083344" fontSize="12" fontWeight="700" textAnchor="middle">tabung: tinggi 21 cm</text>
    <text x="180" y="266" fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">diameter 28 cm · tinggi total 69 cm</text>
  </svg>
);

const KapsulContohSvg = () => (
  <svg viewBox="0 0 360 190" role="img" aria-label="Tabung dengan dua ujung setengah bola, diameter 14 cm dan panjang 42 cm" className={figureClass}>
    <defs>
      <linearGradient id="brsl18-barrel" x1="0" x2="1">
        <stop offset="0" stopColor="#0e7490" />
        <stop offset=".5" stopColor="#bae6fd" />
        <stop offset="1" stopColor="#0369a1" />
      </linearGradient>
      <radialGradient id="brsl18-cap-left" cx="30%" cy="35%">
        <stop offset="0" stopColor="#e0f2fe" />
        <stop offset=".65" stopColor="#60a5fa" />
        <stop offset="1" stopColor="#1e40af" />
      </radialGradient>
      <radialGradient id="brsl18-cap-right" cx="30%" cy="35%">
        <stop offset="0" stopColor="#dbeafe" />
        <stop offset=".65" stopColor="#3b82f6" />
        <stop offset="1" stopColor="#1e3a8a" />
      </radialGradient>
    </defs>
    <ellipse cx="164" cy="153" rx="124" ry="12" fill="#0f172a" opacity=".14" />
    <path d="M95 55 H235 A40 40 0 0 1 235 135 H95 A40 40 0 0 1 95 55 Z" fill="url(#brsl18-barrel)" stroke="#1e3a8a" strokeWidth="2.5" />
    <path d="M95 55 A40 40 0 0 0 95 135 Z" fill="url(#brsl18-cap-left)" stroke="#1e3a8a" strokeWidth="2" />
    <path d="M235 55 A40 40 0 0 1 235 135 Z" fill="url(#brsl18-cap-right)" stroke="#1e3a8a" strokeWidth="2" />
    <path d="M112 61 H218" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".55" />
    <path d="M95 55 A40 40 0 0 0 95 135 M235 55 A40 40 0 0 1 235 135" fill="none" stroke="#1e40af" strokeWidth="1.5" />
    <path d="M55 160 H275 M55 154 V166 M275 154 V166 M95 43 V147" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 4" />
    <text x="165" y="181" fill="#0f172a" fontSize="13" fontWeight="700" textAnchor="middle">panjang total 42 cm</text>
    <text x="104" y="101" fill="#fff" fontSize="12" fontWeight="700">14 cm</text>
    <text x="165" y="47" fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">bagian tabung 28 cm</text>
  </svg>
);

const BandulContohSvg = () => (
  <svg viewBox="0 0 300 230" role="img" aria-label="Bandul dari kerucut dan setengah bola dengan jari-jari 6 cm" className={figureClass}>
    <defs>
      <linearGradient id="brsl19-cone" x1="0" x2="1">
        <stop offset="0" stopColor="#7c3aed" />
        <stop offset=".45" stopColor="#c4b5fd" />
        <stop offset="1" stopColor="#4c1d95" />
      </linearGradient>
      <radialGradient id="brsl19-ball" cx="35%" cy="28%">
        <stop offset="0" stopColor="#f8fafc" />
        <stop offset=".48" stopColor="#cbd5e1" />
        <stop offset="1" stopColor="#475569" />
      </radialGradient>
    </defs>
    <ellipse cx="150" cy="214" rx="75" ry="11" fill="#0f172a" opacity=".15" />
    <path d="M150 35 L82 140 A68 18 0 0 0 218 140 Z" fill="url(#brsl19-cone)" stroke="#4c1d95" strokeWidth="2.5" />
    <path d="M150 42 L123 133 Q136 139 150 140 Z" fill="#fff" opacity=".2" />
    <path d="M82 140 A68 18 0 0 0 218 140 C210 186 190 205 150 210 C110 205 90 186 82 140 Z" fill="url(#brsl19-ball)" stroke="#334155" strokeWidth="2.5" />
    <path d="M82 140 A68 18 0 0 1 218 140" fill="none" stroke="#1e293b" strokeWidth="2" />
    <path d="M150 35 V140 M82 140 H218" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="5 4" />
    <text x="158" y="91" fill="#312e81" fontSize="12" fontWeight="700">tinggi kerucut 8 cm</text>
    <text x="150" y="226" fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">jari-jari 6 cm</text>
  </svg>
);

const BolaPasTabungContohSvg = () => (
  <svg viewBox="0 0 340 240" role="img" aria-label="Bola berjari-jari 14 cm pas di dalam tabung" className={figureClass}>
    <defs>
      <radialGradient id="brsl22-sphere" cx="32%" cy="26%">
        <stop offset="0" stopColor="#fef3c7" />
        <stop offset=".52" stopColor="#fbbf24" />
        <stop offset="1" stopColor="#b45309" />
      </radialGradient>
      <linearGradient id="brsl22-glass" x1="0" x2="1">
        <stop offset="0" stopColor="#38bdf8" stopOpacity=".08" />
        <stop offset=".5" stopColor="#e0f2fe" stopOpacity=".35" />
        <stop offset="1" stopColor="#0284c7" stopOpacity=".1" />
      </linearGradient>
    </defs>
    <ellipse cx="160" cy="202" rx="84" ry="12" fill="#0f172a" opacity=".13" />
    <circle cx="160" cy="118" r="72" fill="url(#brsl22-sphere)" stroke="#92400e" strokeWidth="2" />
    <ellipse cx="160" cy="118" rx="72" ry="24" fill="none" stroke="#d97706" strokeWidth="2" opacity=".8" />
    <ellipse cx="160" cy="118" rx="30" ry="72" fill="none" stroke="#d97706" strokeWidth="2" opacity=".65" />
    <path d="M88 46 V190 A72 18 0 0 0 232 190 V46 Z" fill="url(#brsl22-glass)" stroke="#0369a1" strokeWidth="2.5" />
    <path d="M88 46 A72 18 0 0 1 232 46 M88 190 A72 18 0 0 0 232 190" fill="none" stroke="#075985" strokeWidth="2.5" />
    <path d="M99 62 V178 M108 58 V176" stroke="#fff" strokeWidth="3" opacity=".65" />
    <text x="160" y="28" fill="#0f172a" fontSize="13" fontWeight="700" textAnchor="middle">Luas permukaan bola = 2.464 cm²</text>
    <text x="160" y="220" fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">diameter tabung 28 cm</text>
  </svg>
);

const BakAirContohSvg = () => (
  <svg viewBox="0 0 360 250" role="img" aria-label="Bak air berbentuk tabung dengan aliran air keluar" className={figureClass}>
    <defs>
      <linearGradient id="brsl23-water" x1="0" x2="1">
        <stop offset="0" stopColor="#0284c7" />
        <stop offset=".45" stopColor="#7dd3fc" />
        <stop offset="1" stopColor="#0369a1" />
      </linearGradient>
      <linearGradient id="brsl23-tank" x1="0" x2="1">
        <stop offset="0" stopColor="#bae6fd" stopOpacity=".45" />
        <stop offset=".5" stopColor="#f0f9ff" stopOpacity=".12" />
        <stop offset="1" stopColor="#38bdf8" stopOpacity=".35" />
      </linearGradient>
    </defs>
    <ellipse cx="168" cy="197" rx="84" ry="13" fill="#0f172a" opacity=".13" />
    <path d="M90 55 A78 18 0 0 1 246 55 V185 A78 18 0 0 1 90 185 Z" fill="url(#brsl23-tank)" stroke="#0369a1" strokeWidth="2.5" />
    <path d="M92 112 H244 V185 A76 16 0 0 1 92 185 Z" fill="url(#brsl23-water)" opacity=".85" />
    <path d="M92 112 A76 16 0 0 0 244 112" fill="none" stroke="#e0f2fe" strokeWidth="3" />
    <path d="M90 55 A78 18 0 0 1 246 55 M90 185 A78 18 0 0 0 246 185" fill="none" stroke="#075985" strokeWidth="2.5" />
    <path d="M101 61 V172 M110 58 V169" stroke="#fff" strokeWidth="3" opacity=".7" />
    <path d="M246 175 H274 V190 H259 M274 190 V220" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
    <path d="M274 220 Q277 226 274 232" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
    <path d="M310 55 V185 M305 55 H315 M305 185 H315" stroke="#475569" strokeWidth="1.5" />
    <text x="168" y="35" fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">debit 12 L/menit selama 60 menit</text>
    <text x="168" y="225" fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">diameter 112 cm</text>
    <text x="327" y="125" fill="#0f172a" fontSize="12" fontWeight="700" transform="rotate(90 327 125)">tinggi 125 cm</text>
  </svg>
);

const TigaBolaTabungContohSvg = () => (
  <svg viewBox="0 0 340 250" role="img" aria-label="Tiga bola berjari-jari 7 cm dimasukkan ke tabung berjari-jari 14 cm" className={figureClass}>
    <defs>
      <linearGradient id="brsl24-water" x1="0" x2="1">
        <stop offset="0" stopColor="#0284c7" />
        <stop offset=".5" stopColor="#7dd3fc" />
        <stop offset="1" stopColor="#0369a1" />
      </linearGradient>
      <linearGradient id="brsl24-glass" x1="0" x2="1">
        <stop offset="0" stopColor="#38bdf8" stopOpacity=".08" />
        <stop offset=".5" stopColor="#e0f2fe" stopOpacity=".2" />
        <stop offset="1" stopColor="#0284c7" stopOpacity=".18" />
      </linearGradient>
      <radialGradient id="brsl24-steel" cx="30%" cy="25%">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".35" stopColor="#cbd5e1" />
        <stop offset="1" stopColor="#475569" />
      </radialGradient>
    </defs>
    <ellipse cx="155" cy="194" rx="80" ry="12" fill="#0f172a" opacity=".13" />
    <path d="M85 50 A70 16 0 0 1 225 50 V185 A70 16 0 0 1 85 185 Z" fill="url(#brsl24-glass)" stroke="#075985" strokeWidth="2.5" />
    <path d="M87 116 A68 14 0 0 0 223 116 V185 A68 14 0 0 1 87 185 Z" fill="url(#brsl24-water)" opacity=".82" />
    <path d="M87 116 A68 14 0 0 0 223 116" fill="none" stroke="#e0f2fe" strokeWidth="3" />
    <g fill="url(#brsl24-steel)" stroke="#334155" strokeWidth="2">
      <circle cx="118" cy="167" r="18" /><circle cx="155" cy="167" r="18" /><circle cx="192" cy="167" r="18" />
    </g>
    <g fill="#fff" opacity=".65">
      <ellipse cx="112" cy="160" rx="5" ry="8" /><ellipse cx="149" cy="160" rx="5" ry="8" /><ellipse cx="186" cy="160" rx="5" ry="8" />
    </g>
    <path d="M85 50 A70 16 0 0 1 225 50 M85 185 A70 16 0 0 0 225 185" fill="none" stroke="#075985" strokeWidth="2.5" />
    <path d="M94 58 V174 M101 56 V172" stroke="#fff" strokeWidth="3" opacity=".7" />
    <path d="M250 50 V185 M245 50 H255 M245 185 H255" stroke="#475569" strokeWidth="1.5" />
    <text x="168" y="31" fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">3 bola, masing-masing r = 7 cm</text>
    <text x="275" y="120" fill="#0f172a" fontSize="12" fontWeight="700" transform="rotate(90 275 120)">tinggi 60 cm</text>
    <text x="155" y="220" fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">jari-jari tabung 14 cm</text>
    <text x="155" y="103" fill="#075985" fontSize="11" fontWeight="700" textAnchor="middle">air awal 1/2 tinggi</text>
  </svg>
);

const LilinContohSvg = () => (
  <svg viewBox="0 0 340 240" role="img" aria-label="Lilin tabung dengan diameter 4,2 cm dan tinggi 10 cm" className={figureClass}>
    <rect x="112" y="65" width="62" height="125" rx="3" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
    <ellipse cx="143" cy="65" rx="31" ry="9" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
    <ellipse cx="143" cy="190" rx="31" ry="9" fill="#f5d28a" stroke="#92400e" strokeWidth="2" />
    <path d="M143 52 C126 34 137 20 143 13 C154 28 158 39 143 52 Z" fill="#f97316" />
    <path d="M143 47 C137 37 142 30 144 27 C150 38 150 43 143 47 Z" fill="#fde047" />
    <path d="M91 65 V190 M86 65 H96 M86 190 H96" stroke="#475569" strokeWidth="1.5" />
    <text x="75" y="133" fill="#0f172a" fontSize="12" transform="rotate(-90 75 133)">tinggi 10 cm</text>
    <text x="143" y="218" fill="#0f172a" fontSize="12" textAnchor="middle">diameter 4,2 cm</text>
    <text x="210" y="110" fill="#0f172a" fontSize="12">terbakar 2,1 cm³/menit</text>
  </svg>
);

export const contohSoalBangunRuangSisiLengkung: LatihanSoal[] = [
  {
    no: 1,
    type: "pg",
    soal: "Perhatikan gambar selimut tabung. Jika panjang sisi mendatarnya 66 cm, jari-jari tabung yang terbentuk adalah ... ($\\pi=\\frac{22}{7}$).",
    gambar: <SelimutTabungContohSvg />,
    options: ["A. 8 cm", "B. 10,5 cm", "C. 14 cm", "D. 21 cm"],
    jawaban: "B",
    pembahasan: "Sisi mendatar selimut tabung sama dengan keliling alas, yaitu $2\\pi r=66$. Maka $r=66\\div(2\\times\\frac{22}{7})=10{,}5$ cm.\n\nJawaban: B.",
  },
  {
    no: 2,
    type: "pg",
    soal: "Sebuah tabung tanpa tutup berjari-jari 5 cm dan tinggi 12 cm. Jika $\\pi=3{,}14$, luas permukaan tabung tanpa tutup adalah ....",
    options: ["A. 455,3 cm²", "B. 376,8 cm²", "C. 392,5 cm²", "D. 502,4 cm²"],
    jawaban: "A",
    pembahasan: "Tabung tanpa tutup memiliki satu alas dan satu selimut. Luasnya $=\\pi r^2+2\\pi rt=3{,}14(5^2)+2(3{,}14)(5)(12)=78{,}5+376{,}8=455{,}3$ cm².\n\nJawaban: A.",
  },
  {
    no: 3,
    type: "pgk",
    soal: "Sebuah kerucut berjari-jari 9 cm dan tinggi 12 cm. Gunakan $\\pi=3{,}14$. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Garis pelukis kerucut adalah 15 cm.",
      "Luas alas kerucut adalah 254,34 cm².",
      "Luas selimut kerucut adalah 423,9 cm².",
      "Luas seluruh permukaan kerucut adalah 680 cm².",
    ],
    jawabanPGK: [0, 1, 2],
    jawaban: "Pernyataan (1), (2), dan (3) benar.",
    pembahasan: "Garis pelukis $s=\\sqrt{9^2+12^2}=15$ cm. Luas alas $=3{,}14(9^2)=254{,}34$ cm² dan luas selimut $=3{,}14(9)(15)=423{,}9$ cm². Luas total $=254{,}34+423{,}9=678{,}24$ cm², bukan 680 cm².\n\nJawaban: pernyataan (1), (2), dan (3).",
  },
  {
    no: 4,
    type: "pgkbs",
    soal: "Luas permukaan sebuah bola adalah 2.464 cm² dan $\\pi=\\frac{22}{7}$. Tentukan benar atau salah setiap pernyataan.",
    pernyataan: [
      "Jari-jari bola adalah 14 cm.",
      "Diameter bola adalah 28 cm.",
      "Volume bola adalah $\\frac{34.496}{3}$ cm³.",
    ],
    jawabanBS: ["B", "B", "B"],
    pembahasan: "Dari $4\\pi r^2=2.464$, diperoleh $r^2=196$ sehingga $r=14$ cm. Diameternya $28$ cm. Volume bola $=\\frac{4}{3}\\times\\frac{22}{7}\\times14^3=\\frac{34.496}{3}$ cm³.\n\nJawaban: Benar, Benar, Benar.",
  },
  {
    no: 5,
    type: "pgk",
    soal: "Tanti membuat dua topi ulang tahun tanpa alas dari karton berukuran 32 cm × 50 cm. Diameter setiap topi 14 cm dan garis pelukisnya 25 cm ($\\pi=\\frac{22}{7}$). Pilih semua pernyataan yang benar.",
    gambar: <DuaTopiUlangTahunContohSvg />,
    pernyataan: [
      "Luas karton untuk satu topi adalah 550 cm².",
      "Luas karton untuk dua topi adalah 1.100 cm².",
      "Luas karton mula-mula adalah 1.600 cm².",
      "Sisa karton yang tidak terpakai adalah 400 cm².",
    ],
    jawabanPGK: [0, 1, 2],
    jawaban: "Pernyataan (1), (2), dan (3) benar.",
    pembahasan: "Jari-jari topi $=14/2=7$ cm. Luas selimut satu topi $=\\frac{22}{7}(7)(25)=550$ cm², sehingga dua topi memerlukan 1.100 cm². Luas karton $=32(50)=1.600$ cm² dan sisanya $=1.600-1.100=500$ cm², bukan 400 cm².\n\nJawaban: pernyataan (1), (2), dan (3).",
  },
  {
    no: 6,
    type: "pgkbs",
    soal: "Sebuah kerucut memiliki tinggi 21 cm dan keliling alas 88 cm ($\\pi=\\frac{22}{7}$). Tentukan benar atau salah pernyataan berikut.",
    pernyataan: [
      "Jari-jari alas kerucut adalah 14 cm.",
      "Luas alas kerucut adalah 616 cm².",
      "Volume kerucut adalah 4.620 cm³.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Dari $2\\pi r=88$, diperoleh $r=14$ cm. Luas alas $=\\frac{22}{7}(14^2)=616$ cm². Volume $=\\frac13(616)(21)=4.312$ cm³, bukan 4.620 cm³.\n\nJawaban: Benar, Benar, Salah.",
  },
  {
    no: 7,
    type: "pgkbs",
    soal: "Luas selimut kerucut adalah 423,9 cm² dan garis pelukisnya 15 cm ($\\pi=3{,}14$). Tentukan benar atau salah pernyataan berikut.",
    pernyataan: [
      "Jari-jari alas kerucut adalah 9 cm.",
      "Tinggi kerucut adalah 12 cm.",
      "Volume kerucut adalah 1.237,36 cm³.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Dari $L_s=\\pi rs$, diperoleh $r=423{,}9/(3{,}14\\times15)=9$ cm. Tinggi $t=\\sqrt{15^2-9^2}=12$ cm. Volume $=\\frac13(3{,}14)(9^2)(12)=1.017{,}36$ cm³, bukan 1.237,36 cm³.\n\nJawaban: Benar, Benar, Salah.",
  },
  {
    no: 8,
    type: "pgkbs",
    soal: "Luas permukaan sebuah bola adalah $400\\pi$ cm². Tentukan benar atau salah pernyataan berikut tentang bola tersebut.",
    pernyataan: [
      "Jari-jari bola adalah 10 cm.",
      "Diameter bola adalah 18 cm.",
      "Volume bola adalah $\\frac{4.000}{3}\\pi$ cm³.",
    ],
    jawabanBS: ["B", "S", "B"],
    pembahasan: "$4\\pi r^2=400\\pi$ memberikan $r=10$ cm. Diameter bola $=20$ cm, bukan 18 cm. Volume $=\\frac43\\pi(10^3)=\\frac{4.000}{3}\\pi$ cm³.\n\nJawaban: Benar, Salah, Benar.",
  },
  {
    no: 9,
    type: "pgkbs",
    soal: "Naura membuat nasi tumpeng berbentuk kerucut. Bagian selimut akan dihias makanan. Diameter tumpeng 42 cm dan tingginya 28 cm ($\\pi=\\frac{22}{7}$). Tentukan benar atau salah pernyataan berikut.",
    gambar: <TumpengContohSvg />,
    pernyataan: [
      "Jari-jari alas tumpeng adalah 21 cm.",
      "Garis pelukis tumpeng adalah 35 cm.",
      "Luas selimut yang dihias adalah 2.520 cm².",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Jari-jari $=42/2=21$ cm. Garis pelukis $s=\\sqrt{21^2+28^2}=35$ cm. Luas selimut $=\\frac{22}{7}(21)(35)=2.310$ cm², bukan 2.520 cm².\n\nJawaban: Benar, Benar, Salah.",
  },
  {
    no: 10,
    type: "pg",
    soal: "Atap sebuah gedung berbentuk setengah bola dengan diameter 28 m. Atap dicat dengan biaya Rp40.000,00 per m² ($\\pi=\\frac{22}{7}$). Biaya pengecatan atap adalah ....",
    gambar: <KubahGedungContohSvg />,
    options: ["A. Rp44.000.000,00", "B. Rp49.280.000,00", "C. Rp52.800.000,00", "D. Rp61.600.000,00"],
    jawaban: "B",
    pembahasan: "Jari-jari kubah $=28/2=14$ m. Luas permukaan lengkung setengah bola $=2\\pi r^2=2\\times\\frac{22}{7}\\times14^2=1.232$ m². Biaya $=1.232\\times$ Rp40.000,00 $=$ Rp49.280.000,00.\n\nJawaban: B.",
  },
  {
    no: 11,
    type: "pg",
    soal: "Drum besar berjari-jari 60 cm dan tinggi 90 cm penuh berisi minyak. Minyak dituangkan ke tabung-tabung kecil berjari-jari 30 cm dan tinggi 45 cm. Banyak tabung kecil yang diperlukan adalah ....",
    gambar: <DrumPerbandinganContohSvg />,
    options: ["A. 4 buah", "B. 6 buah", "C. 8 buah", "D. 10 buah"],
    jawaban: "C",
    pembahasan: "Perbandingan volume drum besar dan tabung kecil $=(60/30)^2(90/45)=4\\times2=8$. Jadi diperlukan 8 tabung kecil.\n\nJawaban: C.",
  },
  {
    no: 12,
    type: "pg",
    soal: "Jari-jari dua buah bola masing-masing 10 cm dan 15 cm. Perbandingan volume kedua bola adalah ....",
    options: ["A. 8 : 27", "B. 2 : 3", "C. 4 : 9", "D. 10 : 15"],
    jawaban: "A",
    pembahasan: "Volume bola sebanding dengan pangkat tiga jari-jari. Perbandingan volumenya $=10^3:15^3=1.000:3.375=8:27$.\n\nJawaban: A.",
  },
  {
    no: 13,
    type: "pg",
    soal: "Volume sebuah kerucut adalah 50 cm³. Jika diameter alas diperbesar 3 kali dan tinggi diperbesar 2 kali, volume kerucut yang baru adalah ....",
    options: ["A. 450 cm³", "B. 750 cm³", "C. 900 cm³", "D. 1.200 cm³"],
    jawaban: "C",
    pembahasan: "Volume kerucut sebanding dengan $r^2t$. Diameter 3 kali membuat jari-jari 3 kali, sedangkan tinggi 2 kali. Faktor volume $=3^2\\times2=18$. Volume baru $=18\\times50=900$ cm³.\n\nJawaban: C.",
  },
  {
    no: 14,
    type: "pg",
    soal: "Diameter alas sebuah kerucut diperbesar menjadi 3 kali ukuran semula dan tingginya menjadi 2 kali. Perbandingan volume mula-mula dan setelah diperbesar adalah ....",
    options: ["A. 1 : 6", "B. 1 : 9", "C. 1 : 18", "D. 18 : 1"],
    jawaban: "C",
    pembahasan: "Faktor perubahan volume $=3^2\\times2=18$. Maka perbandingan volume mula-mula dengan volume baru adalah $1:18$.\n\nJawaban: C.",
  },
  {
    no: 15,
    type: "pg",
    soal: "Kertas karton berbentuk juring dengan sudut pusat 288° dan jari-jari 25 cm dibuat menjadi kerucut. Volume kerucut yang terbentuk adalah ....",
    gambar: <JuringKerucutContohSvg />,
    options: ["A. $1.200\\pi$ cm³", "B. $1.500\\pi$ cm³", "C. $2.000\\pi$ cm³", "D. $2.500\\pi$ cm³"],
    jawaban: "C",
    pembahasan: "Jari-jari juring menjadi garis pelukis $s=25$ cm. Panjang busur menjadi keliling alas: $\\frac{288}{360}(2\\pi\\times25)=40\\pi=2\\pi r$, sehingga $r=20$ cm. Tinggi kerucut $=\\sqrt{25^2-20^2}=15$ cm. Volume $=\\frac13\\pi(20^2)(15)=2.000\\pi$ cm³.\n\nJawaban: C.",
  },
  {
    no: 16,
    type: "pg",
    soal: "Bangun gabungan terdiri atas kerucut di atas tabung. Jari-jari keduanya 14 cm, tinggi tabung 21 cm, tinggi kerucut 48 cm, dan garis pelukis kerucut 50 cm. Luas seluruh permukaan luar bangun ($\\pi=\\frac{22}{7}$) adalah ....",
    gambar: <TabungKerucutContohSvg />,
    options: ["A. 4.312 cm²", "B. 4.664 cm²", "C. 4.840 cm²", "D. 5.280 cm²"],
    jawaban: "B",
    pembahasan: "Bidang luar terdiri dari selimut tabung, selimut kerucut, dan alas bawah tabung. Luasnya $=2\\pi(14)(21)+\\pi(14)(50)+\\pi(14^2)=588\\pi+700\\pi+196\\pi=1.484\\pi=4.664$ cm². Lingkaran pertemuan tabung dan kerucut tidak dihitung.\n\nJawaban: B.",
  },
  {
    no: 17,
    type: "pg",
    soal: "Sebuah kapsul terdiri atas tabung dan dua setengah bola. Diameternya 14 cm, panjang bagian tabung 28 cm, dan panjang keseluruhan 42 cm. Luas permukaan kapsul adalah ....",
    gambar: <KapsulContohSvg />,
    options: ["A. $490\\pi$ cm²", "B. $588\\pi$ cm²", "C. $686\\pi$ cm²", "D. $784\\pi$ cm²"],
    jawaban: "B",
    pembahasan: "Jari-jari kapsul $=7$ cm. Dua setengah bola membentuk satu bola penuh. Luas permukaan $=2\\pi(7)(28)+4\\pi(7^2)=392\\pi+196\\pi=588\\pi$ cm².\n\nJawaban: B.",
  },
  {
    no: 18,
    type: "pg",
    soal: "Bandul terdiri atas kerucut dan setengah bola dengan jari-jari 6 cm. Tinggi kerucut 8 cm. Jika massa setiap 1 cm³ logam adalah 10 gram dan $\\pi=3{,}14$, massa bandul adalah ....",
    gambar: <BandulContohSvg />,
    options: ["A. 7.536 gram", "B. 753,6 gram", "C. 75.360 gram", "D. 7.560 gram"],
    jawaban: "A",
    pembahasan: "Volume kerucut $=\\frac13\\pi(6^2)(8)=96\\pi$ cm³. Volume setengah bola $=\\frac23\\pi(6^3)=144\\pi$ cm³. Volume total $=240\\pi=753{,}6$ cm³. Massa $=753{,}6\\times10=7.536$ gram.\n\nJawaban: A.",
  },
  {
    no: 19,
    type: "pg",
    soal: "Bola tepat pas di dalam tabung. Jika luas permukaan bola 2.464 cm² dan $\\pi=\\frac{22}{7}$, luas seluruh permukaan tabung adalah ....",
    gambar: <BolaPasTabungContohSvg />,
    options: ["A. 3.080 cm²", "B. 3.696 cm²", "C. 4.312 cm²", "D. 4.928 cm²"],
    jawaban: "B",
    pembahasan: "Dari $4\\pi r^2=2.464$, diperoleh $r=14$ cm. Karena bola pas di dalam tabung, tinggi tabung $=2r=28$ cm. Luas seluruh permukaan tabung $=2\\pi r^2+2\\pi rh=392\\pi+784\\pi=1.176\\pi=3.696$ cm².\n\nJawaban: B.",
  },
  {
    no: 20,
    type: "pg",
    soal: "Bak air berbentuk tabung berdiameter 112 cm dan tinggi 125 cm terisi penuh. Air dialirkan dengan debit 12 liter/menit selama 60 menit. Volume air yang tersisa adalah ....",
    gambar: <BakAirContohSvg />,
    options: ["A. 392 liter", "B. 480 liter", "C. 512 liter", "D. 612 liter"],
    jawaban: "C",
    pembahasan: "Jari-jari bak $=56$ cm. Volume awal $=\\frac{22}{7}(56^2)(125)=1.232.000$ cm³ $=1.232$ liter. Air yang keluar $=12\\times60=720$ liter. Sisa air $=1.232-720=512$ liter.\n\nJawaban: C.",
  },
  {
    no: 21,
    type: "pg",
    soal: "Tabung berjari-jari 14 cm dan tinggi 60 cm berisi air setinggi setengah tabung. Tiga bola besi berjari-jari 7 cm dimasukkan hingga tenggelam. Tinggi permukaan air sekarang adalah ....",
    gambar: <TigaBolaTabungContohSvg />,
    options: ["A. 34 cm", "B. 35 cm", "C. 37 cm", "D. 40 cm"],
    jawaban: "C",
    pembahasan: "Tinggi air awal $=\\frac12(60)=30$ cm. Volume tiga bola $=3\\times\\frac43\\pi(7^3)=1.372\\pi$ cm³. Luas alas tabung $=\\pi(14^2)=196\\pi$ cm², sehingga air naik $=1.372\\pi/196\\pi=7$ cm. Tinggi akhir $=30+7=37$ cm.\n\nJawaban: C.",
  },
  {
    no: 22,
    type: "pg",
    soal: "Lilin berbentuk tabung berdiameter 4,2 cm dan tinggi 10 cm terbakar dengan laju 2,1 cm³ per menit. Waktu sampai lilin habis terbakar ($\\pi=\\frac{22}{7}$) adalah ....",
    gambar: <LilinContohSvg />,
    options: ["A. 55 menit", "B. 60 menit", "C. 66 menit", "D. 70 menit"],
    jawaban: "C",
    pembahasan: "Jari-jari lilin $=2{,}1$ cm. Volumenya $=\\frac{22}{7}(2{,}1^2)(10)=138{,}6$ cm³. Waktu pembakaran $=138{,}6/2{,}1=66$ menit.\n\nJawaban: C.",
  },
];
