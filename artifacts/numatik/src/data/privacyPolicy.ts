import type { Language } from "@/contexts/LanguageContext";

const id = {
  linkLabel: "Kebijakan Privasi",
  title: "Kebijakan Privasi",
  effectiveSince: "Berlaku sejak 3 Desember 2026",
  intro:
    "Kebijakan ini menjelaskan data yang diproses saat Anda menggunakan NUMATIK, termasuk layanan pihak ketiga yang digunakan oleh fitur tertentu.",
  keyPointsTitle: "Poin penting",
  keyPoints: [
    "Data yang diproses bergantung pada halaman dan fitur yang Anda gunakan.",
    "Pilihan seperti bahasa, tema, draf, progres, dan skor tertentu dapat tersimpan di browser.",
    "Chat AI mengirim teks percakapan dan, jika dilampirkan, data gambar ke fungsi NUMATIK di Cloudflare; hanya teks yang diteruskan ke Groq.",
    "Try Out TKA meminta login Google dan informasi peserta; sesi serta hasil dapat disimpan di Cloudflare D1 dan Google Sheets.",
    "Jika iklan ditampilkan, pihak ketiga termasuk Google dapat memakai cookie dan teknologi serupa; Anda dapat mengatur iklan personal melalui tautan di bawah.",
    "Data lokal dapat dihapus melalui pengaturan browser. Data Try Out di server tidak memiliki jadwal penghapusan otomatis yang ditentukan aplikasi.",
  ],
  sections: [
    {
      title: "Data teknis dan analitik",
      body: "NUMATIK menggunakan Google Analytics 4 untuk mencatat kunjungan halaman dan platform (web atau aplikasi Android). Layanan ini dapat memproses informasi penggunaan dan perangkat sesuai kebijakan Google.",
    },
    {
      title: "Chat AI",
      body: "Saat Anda memakai Chat AI, riwayat percakapan dan bahasa yang dipilih dikirim ke fungsi Chat AI NUMATIK yang berjalan di Cloudflare. Jika Anda melampirkan gambar, data gambar juga ikut dikirim ke server tersebut. Fungsi ini hanya meneruskan teks pesan ke Groq; data gambar tidak diteruskan ke Groq. Jangan masukkan kata sandi, data keuangan, atau informasi pribadi sensitif ke dalam chat.",
    },
    {
      title: "Try Out TKA",
      body: "Untuk mengikuti Try Out, Anda masuk dengan Google dan mengisi nama, sekolah, serta kelas. Cloudflare memproses email Google yang terverifikasi, data peserta, jawaban, waktu dan sesi ujian, skor, serta catatan pelanggaran mode aman. Sesi dan hasil disimpan di Cloudflare D1; hasil juga dikirim ke Google Sheets dan digunakan untuk mengirim rekap melalui email.",
    },
    {
      title: "Penyimpanan di browser",
      body: "NUMATIK menyimpan beberapa pilihan dan data fitur di penyimpanan lokal browser, seperti bahasa, tema, preferensi aplikasi, draf, progres, dan skor. Formulir serta draf fitur Pesan dan Kesan juga hanya disimpan di browser; pengiriman formulir tidak mengirimkannya ke server NUMATIK. Sesi Try Out aktif disimpan sementara di penyimpanan sesi browser agar dapat dilanjutkan setelah halaman dimuat ulang. Data lokal tetap berada di browser sampai Anda menghapusnya melalui pengaturan browser; fitur tertentu mengirim data ke server sebagaimana dijelaskan di atas.",
    },
    {
      title: "Penyedia layanan",
      body: "NUMATIK di-host di Cloudflare, yang juga menjalankan fungsi server Chat AI; permintaan ke situs dan fungsi tersebut dapat menyertakan alamat IP dan informasi browser. Bergantung pada halaman dan fitur yang Anda gunakan, browser juga dapat meminta konten dari layanan pihak ketiga—misalnya Google (login, email, spreadsheet Try Out, Google Drive, dan Google Fonts), Cloudinary, YouTube, serta Vercel Blob—dan penyedia konten lain yang dapat berubah. Saat browser memuat konten langsung dari layanan tersebut, penyedianya dapat menerima alamat IP dan informasi browser/perangkat. Chat AI meneruskan teks pesan ke Groq; Try Out menggunakan Google untuk verifikasi, email, dan spreadsheet. Google Analytics memproses analitik penggunaan. Daftar ini adalah contoh, bukan daftar lengkap; setiap penyedia memproses data berdasarkan layanan dan kebijakan privasinya.",
    },
    {
      title: "Iklan, cookie, dan teknologi serupa",
      body: "Jika iklan ditampilkan, pihak ketiga termasuk Google dapat menggunakan cookie dan teknologi serupa untuk menayangkan iklan berdasarkan kunjungan Anda ke situs ini dan situs lain, serta mengukur kinerja iklan. Anda dapat mengelola iklan yang dipersonalisasi melalui Google Ads Settings atau aboutads.info. Informasi tentang cara Google menggunakan data dari situs atau aplikasi yang memakai layanannya tersedia di halaman Partner Sites. Anda juga dapat mengatur cookie melalui browser; pemblokiran cookie dapat memengaruhi sebagian layanan.",
      links: [
        {
          label: "Google Ads Settings",
          href: "https://adssettings.google.com",
        },
        { label: "aboutads.info", href: "https://www.aboutads.info" },
        {
          label: "Google Partner Sites",
          href: "https://policies.google.com/technologies/partner-sites",
        },
      ],
    },
    {
      title: "Pengguna anak dan peran orang tua",
      body: "NUMATIK dapat digunakan oleh semua usia. Pengguna yang lebih muda sebaiknya didampingi orang tua/wali atau guru saat menggunakan fitur yang meminta data, seperti akun atau informasi peserta.",
    },
    {
      title: "Pilihan, penyimpanan, dan kontak",
      body: "Anda dapat menghapus data lokal melalui pengaturan browser dan memilih untuk tidak menggunakan fitur Chat AI atau Try Out. Data Try Out dapat tersimpan di basis data server dan Google Sheets untuk pengelolaan hasil; aplikasi tidak mencantumkan jadwal penghapusan otomatis. Untuk pertanyaan atau permintaan terkait data, hubungi:",
    },
  ],
  faqTitle: "Pertanyaan umum tentang privasi",
  faq: [
    {
      question: "Data apa yang diproses NUMATIK?",
      answer: "Tergantung fitur: data teknis dan analitik, pilihan yang tersimpan di browser, isi pesan Chat AI, atau data peserta dan hasil Try Out sebagaimana dijelaskan dalam kebijakan ini.",
    },
    {
      question: "Apakah saya perlu membuat akun?",
      answer: "Kebutuhan data bergantung pada fitur. Try Out TKA menggunakan login Google dan meminta informasi peserta; periksa pemberitahuan fitur sebelum mengirim data.",
    },
    {
      question: "Bagaimana cookie dan iklan yang dipersonalisasi dikelola?",
      answer: "Jika iklan ditampilkan, pihak ketiga termasuk Google dapat memakai cookie dan teknologi serupa. Anda dapat mengatur iklan di Google Ads Settings atau aboutads.info, serta mengelola cookie melalui browser.",
    },
    {
      question: "Bagaimana menghapus data lokal?",
      answer: "Hapus data situs atau penyimpanan lokal NUMATIK melalui pengaturan browser. Penghapusan data lokal tidak otomatis menghapus data yang mungkin tersimpan di server untuk Try Out.",
    },
    {
      question: "Bagaimana menghubungi NUMATIK tentang data?",
      answer: "Kirim pertanyaan atau permintaan privasi ke numatik.app@gmail.com. Hindari mengirim kata sandi atau informasi sensitif yang tidak diperlukan.",
    },
  ],
  contactLabel: "Email kontak NUMATIK",
};

type T = typeof id;

const en: T = {
  linkLabel: "Privacy Policy",
  title: "Privacy Policy",
  effectiveSince: "Effective since December 3, 2026",
  intro:
    "This policy explains what data is processed when you use NUMATIK, including third-party services used by specific features.",
  keyPointsTitle: "Key points",
  keyPoints: [
    "The data processed depends on the pages and features you use.",
    "Some choices, such as language, theme, drafts, progress, and scores, may be stored in your browser.",
    "AI Chat sends conversation text and, if attached, image data to NUMATIK's Cloudflare function; only text is forwarded to Groq.",
    "The TKA Try Out asks for Google sign-in and participant details; sessions and results may be stored in Cloudflare D1 and Google Sheets.",
    "If ads are displayed, third parties including Google may use cookies and similar technologies; use the links below to manage personalized ads.",
    "You can remove local data through browser settings. The app does not set an automatic deletion schedule for server-side Try Out data.",
  ],
  sections: [
    {
      title: "Technical data and analytics",
      body: "NUMATIK uses Google Analytics 4 to record page visits and platform (web or Android app). Google may process usage and device information under its policies.",
    },
    {
      title: "AI Chat",
      body: "When you use AI Chat, your conversation history and selected language are sent to NUMATIK's Chat AI function running on Cloudflare. If you attach an image, its image data is also sent to that server. The function forwards only message text to Groq; image data is not forwarded to Groq. Do not enter passwords, financial data, or sensitive personal information in chat.",
    },
    {
      title: "TKA Try Out",
      body: "To take a Try Out, you sign in with Google and enter your name, school, and class. Cloudflare processes your verified Google email, participant details, answers, exam session and timing, score, and secure-mode violation records. The session and results are stored in Cloudflare D1; results are also sent to Google Sheets and used to email a results summary.",
    },
    {
      title: "Browser storage",
      body: "NUMATIK stores some choices and feature data in your browser's local storage, such as language, theme, app preferences, drafts, progress, and scores. The Messages and Impressions form and its draft are also stored only in your browser; submitting that form does not send it to NUMATIK's server. An active Try Out session is temporarily stored in session storage so it can resume after a page reload. Local data stays in your browser until you remove it through browser settings; certain features send data to the server as described above.",
    },
    {
      title: "Service providers",
      body: "NUMATIK is hosted on Cloudflare, which also runs the Chat AI server function; requests to the site and function may include your IP address and browser information. Depending on the page and feature, your browser may also request content from third-party services—for example Google (sign-in, email, Try Out spreadsheets, Google Drive, and Google Fonts), Cloudinary, YouTube, and Vercel Blob—as well as other providers that may change. When your browser loads content directly from these services, they may receive your IP address and browser/device information. AI Chat forwards message text to Groq; Try Out uses Google for verification, email, and spreadsheets. Google Analytics processes usage analytics. This is an example list, not an exhaustive list; each provider processes data under its own services and privacy policy.",
    },
    {
      title: "Ads, cookies, and similar technologies",
      body: "If ads are displayed, third parties including Google may use cookies and similar technologies to serve ads based on your visits to this and other sites, and to measure ad performance. You can manage personalized ads through Google Ads Settings or aboutads.info. Learn how Google uses data from sites or apps that use its services on the Partner Sites page. You can also manage cookies in your browser; blocking cookies may affect some services.",
      links: [
        {
          label: "Google Ads Settings",
          href: "https://adssettings.google.com",
        },
        { label: "aboutads.info", href: "https://www.aboutads.info" },
        {
          label: "Google Partner Sites",
          href: "https://policies.google.com/technologies/partner-sites",
        },
      ],
    },
    {
      title: "Children and parents",
      body: "NUMATIK can be used by people of all ages. Younger users should be accompanied by a parent, guardian, or teacher when using features that request data, such as an account or participant information.",
    },
    {
      title: "Choices, storage, and contact",
      body: "You can remove local data through your browser settings and choose not to use AI Chat or the Try Out feature. Try Out data may remain in the server database and Google Sheets for result administration; the app does not specify an automatic deletion schedule. For questions or requests about data, contact:",
    },
  ],
  faqTitle: "Privacy FAQs",
  faq: [
    {
      question: "What data does NUMATIK process?",
      answer: "It depends on the feature: technical and analytics data, browser-stored choices, AI Chat messages, or Try Out participant and result data as explained in this policy.",
    },
    {
      question: "Do I need to create an account?",
      answer: "Data requirements depend on the feature. The TKA Try Out uses Google sign-in and asks for participant details; review a feature's notice before submitting data.",
    },
    {
      question: "How are cookies and personalized ads managed?",
      answer: "If ads are displayed, third parties including Google may use cookies and similar technologies. Manage ads through Google Ads Settings or aboutads.info, and manage cookies in your browser.",
    },
    {
      question: "How do I remove local data?",
      answer: "Remove NUMATIK site data or local storage through your browser settings. Removing local data does not automatically delete data that may be stored on the server for Try Out.",
    },
    {
      question: "How can I contact NUMATIK about data?",
      answer: "Send privacy questions or requests to numatik.app@gmail.com. Avoid sending passwords or unnecessary sensitive information.",
    },
  ],
  contactLabel: "NUMATIK contact email",
};

const msMY: T = {
  linkLabel: "Dasar Privasi",
  title: "Dasar Privasi",
  effectiveSince: "Berkuat kuasa sejak 3 Disember 2026",
  intro:
    "Dasar ini menerangkan data yang diproses apabila anda menggunakan NUMATIK, termasuk perkhidmatan pihak ketiga bagi ciri tertentu.",
  keyPointsTitle: "Perkara penting",
  keyPoints: [
    "Data yang diproses bergantung pada halaman dan ciri yang anda gunakan.",
    "Pilihan seperti bahasa, tema, draf, kemajuan dan skor tertentu mungkin disimpan dalam pelayar.",
    "Chat AI menghantar teks perbualan dan, jika dilampirkan, data imej kepada fungsi NUMATIK di Cloudflare; hanya teks diteruskan kepada Groq.",
    "Try Out TKA meminta log masuk Google dan maklumat peserta; sesi serta keputusan mungkin disimpan dalam Cloudflare D1 dan Google Sheets.",
    "Jika iklan dipaparkan, pihak ketiga termasuk Google boleh menggunakan kuki dan teknologi serupa; gunakan pautan di bawah untuk mengurus iklan diperibadikan.",
    "Data setempat boleh dipadam melalui tetapan pelayar. Aplikasi tidak menetapkan jadual pemadaman automatik bagi data Try Out di pelayan.",
  ],
  sections: [
    {
      title: "Data teknikal dan analitik",
      body: "NUMATIK menggunakan Google Analytics 4 untuk merekod lawatan halaman dan platform (web atau aplikasi Android). Google mungkin memproses maklumat penggunaan dan peranti mengikut dasarnya.",
    },
    {
      title: "Chat AI",
      body: "Apabila menggunakan Chat AI, sejarah perbualan dan bahasa pilihan anda dihantar kepada fungsi Chat AI NUMATIK yang berjalan di Cloudflare. Jika anda melampirkan imej, data imej itu turut dihantar ke pelayan tersebut. Fungsi ini hanya meneruskan teks mesej kepada Groq; data imej tidak diteruskan kepada Groq. Jangan masukkan kata laluan, data kewangan atau maklumat peribadi sensitif dalam chat.",
    },
    {
      title: "Try Out TKA",
      body: "Untuk menyertai Try Out, anda log masuk dengan Google dan mengisi nama, sekolah serta kelas. Cloudflare memproses e-mel Google yang disahkan, maklumat peserta, jawapan, sesi dan masa peperiksaan, skor serta rekod pelanggaran mod selamat. Sesi dan keputusan disimpan dalam Cloudflare D1; keputusan turut dihantar ke Google Sheets dan digunakan untuk menghantar ringkasan melalui e-mel.",
    },
    {
      title: "Storan dalam pelayar",
      body: "NUMATIK menyimpan beberapa pilihan dan data ciri dalam storan setempat pelayar, seperti bahasa, tema, pilihan aplikasi, draf, kemajuan dan skor. Borang serta draf ciri Pesan dan Kesan juga hanya disimpan dalam pelayar; penghantaran borang itu tidak menghantarnya ke pelayan NUMATIK. Sesi Try Out aktif disimpan sementara dalam storan sesi pelayar supaya dapat disambung selepas halaman dimuat semula. Data setempat kekal dalam pelayar sehingga anda memadamkannya melalui tetapan pelayar; ciri tertentu menghantar data ke pelayan seperti yang diterangkan di atas.",
    },
    {
      title: "Penyedia perkhidmatan",
      body: "NUMATIK dihoskan di Cloudflare, yang turut menjalankan fungsi pelayan Chat AI; permintaan ke laman dan fungsi tersebut mungkin menyertakan alamat IP dan maklumat pelayar. Bergantung pada halaman dan ciri yang digunakan, pelayar juga mungkin meminta kandungan daripada perkhidmatan pihak ketiga—contohnya Google (log masuk, e-mel, hamparan Try Out, Google Drive dan Google Fonts), Cloudinary, YouTube serta Vercel Blob—dan penyedia lain yang boleh berubah. Apabila pelayar memuatkan kandungan terus daripada perkhidmatan ini, penyedianya mungkin menerima alamat IP dan maklumat pelayar/peranti anda. Chat AI menghantar teks mesej kepada Groq; Try Out menggunakan Google untuk pengesahan, e-mel dan hamparan. Google Analytics memproses analitik penggunaan. Ini ialah senarai contoh, bukan senarai lengkap; setiap penyedia memproses data mengikut perkhidmatan dan dasar privasinya sendiri.",
    },
    {
      title: "Iklan, kuki dan teknologi serupa",
      body: "Jika iklan dipaparkan, pihak ketiga termasuk Google boleh menggunakan kuki dan teknologi serupa untuk menyiarkan iklan berdasarkan lawatan anda ke laman ini dan laman lain, serta mengukur prestasi iklan. Anda boleh mengurus iklan diperibadikan melalui Google Ads Settings atau aboutads.info. Ketahui cara Google menggunakan data daripada laman atau aplikasi yang menggunakan perkhidmatannya di halaman Partner Sites. Anda juga boleh mengurus kuki melalui pelayar; sekatan kuki mungkin menjejaskan sesetengah perkhidmatan.",
      links: [
        {
          label: "Google Ads Settings",
          href: "https://adssettings.google.com",
        },
        { label: "aboutads.info", href: "https://www.aboutads.info" },
        {
          label: "Google Partner Sites",
          href: "https://policies.google.com/technologies/partner-sites",
        },
      ],
    },
    {
      title: "Pengguna kanak-kanak dan peranan ibu bapa",
      body: "NUMATIK boleh digunakan oleh semua peringkat umur. Pengguna yang lebih muda wajar ditemani ibu bapa/penjaga atau guru apabila menggunakan ciri yang meminta data, seperti akaun atau maklumat peserta.",
    },
    {
      title: "Pilihan, penyimpanan dan hubungan",
      body: "Anda boleh memadam data setempat melalui tetapan pelayar dan memilih untuk tidak menggunakan Chat AI atau ciri Try Out. Data Try Out mungkin kekal dalam pangkalan data pelayan dan Google Sheets untuk pengurusan keputusan; aplikasi tidak menyatakan jadual pemadaman automatik. Untuk pertanyaan atau permintaan berkaitan data, hubungi:",
    },
  ],
  faqTitle: "Soalan lazim tentang privasi",
  faq: [
    {
      question: "Apakah data yang diproses oleh NUMATIK?",
      answer: "Bergantung pada ciri: data teknikal dan analitik, pilihan dalam pelayar, mesej Chat AI, atau data peserta dan keputusan Try Out seperti yang diterangkan dalam dasar ini.",
    },
    {
      question: "Adakah saya perlu membuat akaun?",
      answer: "Keperluan data bergantung pada ciri. Try Out TKA menggunakan log masuk Google dan meminta maklumat peserta; semak notis ciri sebelum menghantar data.",
    },
    {
      question: "Bagaimanakah kuki dan iklan diperibadikan diuruskan?",
      answer: "Jika iklan dipaparkan, pihak ketiga termasuk Google mungkin menggunakan kuki dan teknologi serupa. Urus iklan melalui Google Ads Settings atau aboutads.info, dan urus kuki dalam pelayar.",
    },
    {
      question: "Bagaimanakah saya memadam data setempat?",
      answer: "Padam data laman atau storan setempat NUMATIK melalui tetapan pelayar. Pemadaman data setempat tidak memadam secara automatik data Try Out yang mungkin disimpan di pelayan.",
    },
    {
      question: "Bagaimanakah saya menghubungi NUMATIK tentang data?",
      answer: "Hantarkan pertanyaan atau permintaan privasi ke numatik.app@gmail.com. Elakkan menghantar kata laluan atau maklumat sensitif yang tidak diperlukan.",
    },
  ],
  contactLabel: "E-mel hubungan NUMATIK",
};

const ja: T = {
  linkLabel: "プライバシーポリシー",
  title: "プライバシーポリシー",
  effectiveSince: "2026年12月3日より適用",
  intro:
    "本ポリシーでは、NUMATIKの利用時に処理されるデータと、各機能で利用する第三者サービスについて説明します。",
  keyPointsTitle: "重要なポイント",
  keyPoints: [
    "処理されるデータは、利用するページや機能によって異なります。",
    "言語、テーマ、下書き、進捗、スコアなどの一部はブラウザーに保存される場合があります。",
    "AIチャットは会話テキストと、添付した場合は画像データをCloudflare上のNUMATIK機能に送信します。Groqに転送されるのはテキストのみです。",
    "TKA模擬試験ではGoogleログインと受験者情報が必要です。セッションと結果はCloudflare D1やGoogle Sheetsに保存される場合があります。",
    "広告が表示される場合、Googleなどの第三者はCookieなどの技術を使用することがあります。下記リンクからパーソナライズ広告を管理できます。",
    "ローカルデータはブラウザー設定から削除できます。サーバー上の模擬試験データには、アプリが定めた自動削除期間がありません。",
  ],
  sections: [
    {
      title: "技術データと分析",
      body: "NUMATIKはGoogle Analytics 4を使用して、ページ閲覧とプラットフォーム（ウェブまたはAndroidアプリ）を記録します。Googleはそのポリシーに従って利用状況や端末情報を処理する場合があります。",
    },
    {
      title: "AIチャット",
      body: "AIチャットを利用すると、会話履歴と選択した言語がCloudflare上で動作するNUMATIKのChat AI機能に送信されます。画像を添付した場合、その画像データもサーバーに送信されます。この機能からGroqに転送されるのはメッセージのテキストのみで、画像データはGroqに転送されません。パスワード、金融情報、機微な個人情報を入力しないでください。",
    },
    {
      title: "TKA模擬試験",
      body: "模擬試験ではGoogleにログインし、氏名、学校名、学年・クラスを入力します。Cloudflareは確認済みのGoogleメールアドレス、受験者情報、解答、試験セッションと時刻、得点、安全モード違反記録を処理します。セッションと結果はCloudflare D1に保存され、結果はGoogle Sheetsにも送信され、メールでの結果概要に使用されます。",
    },
    {
      title: "ブラウザー内の保存",
      body: "NUMATIKは言語、テーマ、アプリ設定、下書き、進捗、スコアなど、一部の設定や機能データをブラウザーのローカルストレージに保存します。「メッセージと感想」フォームと下書きもブラウザー内だけに保存され、送信操作でNUMATIKのサーバーに送られることはありません。進行中の模擬試験セッションは、ページ再読み込み後に再開できるようブラウザーのセッションストレージに一時保存されます。ローカルデータはブラウザー設定から削除するまで残ります。特定の機能では上記のとおりデータをサーバーに送信します。",
    },
    {
      title: "サービス提供者",
      body: "NUMATIKはCloudflareでホストされ、Chat AIのサーバー機能もCloudflare上で動作します。サイトや機能へのリクエストにはIPアドレスやブラウザー情報が含まれる場合があります。ページや機能に応じて、ブラウザーはGoogle（ログイン、メール、模擬試験のスプレッドシート、Google Drive、Google Fonts）、Cloudinary、YouTube、Vercel Blobなど、その他変更される可能性のある第三者サービスからコンテンツを取得する場合があります。ブラウザーがこれらのサービスから直接コンテンツを読み込むと、提供元にIPアドレスやブラウザー／端末情報が伝わる場合があります。AIチャットはメッセージのテキストをGroqに転送し、模擬試験は認証、メール、スプレッドシートにGoogleを使用します。Google Analyticsは利用状況を分析します。これは例示であり、完全な一覧ではありません。各提供者はそれぞれのサービスとプライバシーポリシーに従ってデータを処理します。",
    },
    {
      title: "広告、Cookie、類似技術",
      body: "広告が表示される場合、Googleを含む第三者は、このサイトや他のサイトへの訪問に基づいて広告を配信したり、広告の効果を測定したりするために、Cookieなどの技術を使用することがあります。Google Ads Settingsまたはaboutads.infoでパーソナライズ広告を管理できます。Googleのサービスを利用するサイトやアプリからGoogleがデータを使用する方法は、Partner Sitesのページをご覧ください。ブラウザーでもCookieを管理できますが、ブロックすると一部機能に影響する場合があります。",
      links: [
        {
          label: "Google Ads Settings",
          href: "https://adssettings.google.com",
        },
        { label: "aboutads.info", href: "https://www.aboutads.info" },
        {
          label: "Google Partner Sites",
          href: "https://policies.google.com/technologies/partner-sites",
        },
      ],
    },
    {
      title: "子どもの利用と保護者の役割",
      body: "NUMATIKはあらゆる年齢の方にご利用いただけます。若い利用者がアカウントや参加者情報などのデータを求める機能を使う際は、保護者または教師と一緒に利用してください。",
    },
    {
      title: "選択、保存期間、お問い合わせ",
      body: "ブラウザー設定からローカルデータを削除でき、AIチャットや模擬試験を利用しない選択もできます。模擬試験データは結果管理のためサーバーデータベースとGoogle Sheetsに保存される場合があります。アプリでは自動削除の期間を定めていません。データに関するお問い合わせや依頼は、次の連絡先までお送りください。",
    },
  ],
  faqTitle: "プライバシーに関するよくある質問",
  faq: [
    {
      question: "NUMATIKはどのようなデータを処理しますか？",
      answer: "機能によって異なります。技術・分析データ、ブラウザーに保存された設定、AIチャットのメッセージ、または本ポリシーに記載された模擬試験の参加者情報や結果などです。",
    },
    {
      question: "アカウント登録は必要ですか？",
      answer: "必要な情報は機能によって異なります。TKA模擬試験ではGoogleログインと受験者情報が必要です。データ送信前に各機能の案内をご確認ください。",
    },
    {
      question: "Cookieやパーソナライズ広告はどう管理できますか？",
      answer: "広告が表示される場合、GoogleなどがCookieなどの技術を使うことがあります。Google Ads Settingsまたはaboutads.infoで広告を、ブラウザー設定でCookieを管理できます。",
    },
    {
      question: "ローカルデータを削除するには？",
      answer: "ブラウザー設定からNUMATIKのサイトデータまたはローカルストレージを削除してください。ローカルデータを消しても、サーバーに保存された模擬試験データは自動的に削除されません。",
    },
    {
      question: "データについてNUMATIKに連絡するには？",
      answer: "プライバシーに関する質問や依頼は numatik.app@gmail.com へお送りください。パスワードや不要な機微情報は送らないでください。",
    },
  ],
  contactLabel: "NUMATIKへの連絡先メール",
};

const zhCN: T = {
  linkLabel: "隐私政策",
  title: "隐私政策",
  effectiveSince: "自 2026 年 12 月 3 日起生效",
  intro:
    "本政策说明您使用 NUMATIK 时会处理哪些数据，以及特定功能使用的第三方服务。",
  keyPointsTitle: "要点",
  keyPoints: [
    "处理的数据取决于您使用的页面和功能。",
    "语言、主题、草稿、进度和部分分数等选项可能保存在浏览器中。",
    "AI 聊天会将对话文本以及（如有附件）图片数据发送到 Cloudflare 上的 NUMATIK 功能；只有文本会转发给 Groq。",
    "TKA 模拟考试需要使用 Google 登录并提供考生信息；会话和结果可能保存在 Cloudflare D1 和 Google Sheets 中。",
    "如果展示广告，Google 等第三方可能使用 Cookie 等类似技术；您可以通过下方链接管理个性化广告。",
    "本地数据可通过浏览器设置删除。应用没有为服务器上的模拟考试数据设定自动删除期限。",
  ],
  sections: [
    {
      title: "技术数据与分析",
      body: "NUMATIK 使用 Google Analytics 4 记录页面访问和平台类型（网页或 Android 应用）。Google 可能依据其政策处理使用情况和设备信息。",
    },
    {
      title: "AI 聊天",
      body: "使用 AI 聊天时，您的对话历史和所选语言会发送到运行在 Cloudflare 上的 NUMATIK 聊天功能。如果您附加图片，图片数据也会发送到该服务器。该功能只向 Groq 转发消息文本，不会向 Groq 转发图片数据。请勿在聊天中输入密码、财务数据或敏感个人信息。",
    },
    {
      title: "TKA 模拟考试",
      body: "参加模拟考试时，您需要使用 Google 登录并填写姓名、学校和班级。Cloudflare 会处理已验证的 Google 邮箱、考生信息、答案、考试会话和时间、分数及安全模式违规记录。会话和结果保存在 Cloudflare D1 中；结果也会发送到 Google Sheets，并用于通过电子邮件发送成绩摘要。",
    },
    {
      title: "浏览器存储",
      body: "NUMATIK 会在浏览器本地存储部分选项和功能数据，例如语言、主题、应用偏好、草稿、进度和分数。“留言与感想”表单及其草稿也只保存在浏览器中；提交表单不会将其发送到 NUMATIK 服务器。进行中的模拟考试会话会临时保存在浏览器会话存储中，以便页面刷新后继续。本地数据会保留到您通过浏览器设置删除为止；某些功能会按上述说明将数据发送到服务器。",
    },
    {
      title: "服务提供商",
      body: "NUMATIK 托管在 Cloudflare，AI 聊天服务器功能也由 Cloudflare 运行；发送到网站或该功能的请求可能包含 IP 地址和浏览器信息。根据您访问的页面和功能，浏览器还可能向第三方服务请求内容，例如 Google（登录、电子邮件、模拟考试表格、Google Drive 和 Google Fonts）、Cloudinary、YouTube、Vercel Blob，以及其他可能变化的提供商。浏览器直接加载这些服务的内容时，服务提供商可能收到您的 IP 地址及浏览器/设备信息。AI 聊天会将消息文本转发给 Groq；模拟考试使用 Google 进行验证、电子邮件和表格处理。Google Analytics 用于使用情况分析。此列表仅为示例，并不完整；各提供商依据其服务和隐私政策处理数据。",
    },
    {
      title: "广告、Cookie 和类似技术",
      body: "如果展示广告，包括 Google 在内的第三方可能会使用 Cookie 等类似技术，根据您访问本网站及其他网站的情况投放广告并衡量广告效果。您可以通过 Google Ads Settings 或 aboutads.info 管理个性化广告。您可以在 Partner Sites 页面了解 Google 如何使用采用其服务的网站或应用中的数据。您也可以通过浏览器管理 Cookie；屏蔽 Cookie 可能影响部分服务。",
      links: [
        {
          label: "Google Ads Settings",
          href: "https://adssettings.google.com",
        },
        { label: "aboutads.info", href: "https://www.aboutads.info" },
        {
          label: "Google Partner Sites",
          href: "https://policies.google.com/technologies/partner-sites",
        },
      ],
    },
    {
      title: "儿童用户与家长的责任",
      body: "NUMATIK 适合所有年龄段使用。年龄较小的用户在使用需要提供数据（例如账户或参与者信息）的功能时，建议由家长、监护人或教师陪同。",
    },
    {
      title: "选择、保存与联系",
      body: "您可以通过浏览器设置删除本地数据，也可以选择不使用 AI 聊天或模拟考试功能。模拟考试数据可能保存在服务器数据库和 Google Sheets 中以管理考试结果；应用未设定自动删除期限。如有数据相关问题或请求，请联系：",
    },
  ],
  faqTitle: "隐私常见问题",
  faq: [
    {
      question: "NUMATIK 会处理哪些数据？",
      answer: "这取决于具体功能，可能包括技术和分析数据、浏览器中保存的选项、AI 聊天消息，或本政策说明的模拟考试考生信息和结果。",
    },
    {
      question: "我需要注册账户吗？",
      answer: "所需信息取决于具体功能。TKA 模拟考试需要使用 Google 登录并提供考生信息；提交数据前请阅读相应功能的提示。",
    },
    {
      question: "如何管理 Cookie 和个性化广告？",
      answer: "如果展示广告，Google 等第三方可能使用 Cookie 等类似技术。您可以通过 Google Ads Settings 或 aboutads.info 管理广告，并在浏览器设置中管理 Cookie。",
    },
    {
      question: "如何删除本地数据？",
      answer: "请在浏览器设置中删除 NUMATIK 的网站数据或本地存储。删除本地数据不会自动删除可能保存在服务器上的模拟考试数据。",
    },
    {
      question: "如何就数据问题联系 NUMATIK？",
      answer: "请将隐私问题或请求发送至 numatik.app@gmail.com。请勿发送密码或不必要的敏感信息。",
    },
  ],
  contactLabel: "NUMATIK 联系邮箱",
};

const ru: T = {
  linkLabel: "Политика конфиденциальности",
  title: "Политика конфиденциальности",
  effectiveSince: "Действует с 3 декабря 2026 года",
  intro:
    "В этой политике описано, какие данные обрабатываются при использовании NUMATIK и какие сторонние сервисы применяются отдельными функциями.",
  keyPointsTitle: "Ключевые моменты",
  keyPoints: [
    "Обрабатываемые данные зависят от страниц и функций, которыми вы пользуетесь.",
    "Некоторые настройки, например язык, тема, черновики, прогресс и результаты, могут храниться в браузере.",
    "Чат с ИИ отправляет текст переписки и, если приложено, данные изображения в функцию NUMATIK на Cloudflare; в Groq передаётся только текст.",
    "Для пробного экзамена TKA требуется вход через Google и сведения об участнике; сессии и результаты могут храниться в Cloudflare D1 и Google Sheets.",
    "Если показывается реклама, Google и другие третьи стороны могут использовать файлы cookie и похожие технологии; персонализированную рекламу можно настроить по ссылкам ниже.",
    "Локальные данные можно удалить в настройках браузера. Приложение не устанавливает срок автоматического удаления данных экзамена на сервере.",
  ],
  sections: [
    {
      title: "Технические данные и аналитика",
      body: "NUMATIK использует Google Analytics 4 для записи посещений страниц и платформы (веб-версия или приложение Android). Google может обрабатывать сведения об использовании и устройстве согласно своей политике.",
    },
    {
      title: "Чат с ИИ",
      body: "При использовании чата история переписки и выбранный язык отправляются в функцию чата NUMATIK, работающую на Cloudflare. Если вы прикрепляете изображение, его данные также отправляются на этот сервер. В Groq функция передаёт только текст сообщений; данные изображений в Groq не передаются. Не вводите в чат пароли, финансовые данные и чувствительную личную информацию.",
    },
    {
      title: "Пробный экзамен TKA",
      body: "Для участия войдите через Google и укажите имя, школу и класс. Cloudflare обрабатывает подтверждённый адрес Google, данные участника, ответы, сессию и время экзамена, баллы и записи о нарушениях безопасного режима. Сессия и результаты хранятся в Cloudflare D1; результаты также передаются в Google Sheets и используются для отправки сводки по электронной почте.",
    },
    {
      title: "Хранение в браузере",
      body: "NUMATIK хранит некоторые настройки и данные функций в локальном хранилище браузера: например, язык, тему, предпочтения приложения, черновики, прогресс и результаты. Форма «Сообщения и впечатления» и её черновик также хранятся только в браузере; отправка формы не передаёт её на сервер NUMATIK. Активная сессия экзамена временно хранится в сессионном хранилище браузера, чтобы продолжить её после перезагрузки страницы. Локальные данные остаются в браузере, пока вы не удалите их в его настройках; отдельные функции отправляют данные на сервер, как описано выше.",
    },
    {
      title: "Поставщики услуг",
      body: "NUMATIK размещён на Cloudflare; там же работает серверная функция чата с ИИ. Запросы к сайту и этой функции могут содержать IP-адрес и сведения о браузере. В зависимости от страницы и функции браузер также может запрашивать контент у сторонних сервисов, например Google (вход, почта, таблицы экзамена, Google Drive и Google Fonts), Cloudinary, YouTube, Vercel Blob и других поставщиков, перечень которых может меняться. При прямой загрузке контента браузером такие поставщики могут получать ваш IP-адрес и сведения о браузере/устройстве. Чат с ИИ передаёт текст сообщений в Groq; для проверки, почты и таблиц пробного экзамена используется Google. Google Analytics обрабатывает аналитику использования. Это примеры, а не полный список; каждый поставщик обрабатывает данные согласно своим услугам и политике конфиденциальности.",
    },
    {
      title: "Реклама, файлы cookie и похожие технологии",
      body: "Если показывается реклама, третьи стороны, включая Google, могут использовать файлы cookie и похожие технологии, чтобы показывать рекламу с учётом посещений этого и других сайтов, а также измерять её эффективность. Персонализированную рекламу можно настроить в Google Ads Settings или на aboutads.info. О том, как Google использует данные с сайтов и из приложений, где применяются его сервисы, можно узнать на странице Partner Sites. Файлы cookie также можно настроить в браузере; их блокировка может повлиять на некоторые сервисы.",
      links: [
        {
          label: "Google Ads Settings",
          href: "https://adssettings.google.com",
        },
        { label: "aboutads.info", href: "https://www.aboutads.info" },
        {
          label: "Google Partner Sites",
          href: "https://policies.google.com/technologies/partner-sites",
        },
      ],
    },
    {
      title: "Дети и роль родителей",
      body: "NUMATIK могут использовать люди любого возраста. Младшим пользователям рекомендуется обращаться к функциям, запрашивающим данные (например, аккаунт или сведения об участнике), вместе с родителем, опекуном или учителем.",
    },
    {
      title: "Выбор, хранение и контакты",
      body: "Вы можете удалить локальные данные в настройках браузера и не пользоваться чатом с ИИ или пробным экзаменом. Данные экзамена могут храниться в серверной базе данных и Google Sheets для управления результатами; приложение не устанавливает срок автоматического удаления. По вопросам или запросам о данных свяжитесь с нами:",
    },
  ],
  faqTitle: "Частые вопросы о конфиденциальности",
  faq: [
    {
      question: "Какие данные обрабатывает NUMATIK?",
      answer: "Это зависит от функции: технические данные и аналитика, настройки браузера, сообщения чата с ИИ или сведения об участнике и результатах экзамена, описанные в этой политике.",
    },
    {
      question: "Нужно ли создавать аккаунт?",
      answer: "Требования зависят от функции. Для пробного экзамена TKA нужен вход через Google и сведения об участнике; прочитайте уведомление функции перед отправкой данных.",
    },
    {
      question: "Как управлять файлами cookie и персонализированной рекламой?",
      answer: "Если показывается реклама, Google и другие третьи стороны могут использовать файлы cookie и похожие технологии. Настройте рекламу через Google Ads Settings или aboutads.info, а файлы cookie — в браузере.",
    },
    {
      question: "Как удалить локальные данные?",
      answer: "Удалите данные сайта NUMATIK или локальное хранилище в настройках браузера. Это не удалит автоматически данные пробного экзамена, которые могут храниться на сервере.",
    },
    {
      question: "Как связаться с NUMATIK по поводу данных?",
      answer: "Отправьте вопрос или запрос о конфиденциальности на numatik.app@gmail.com. Не указывайте пароли и лишнюю чувствительную информацию.",
    },
  ],
  contactLabel: "Контактный адрес NUMATIK",
};

export const privacyPolicyTranslations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;
