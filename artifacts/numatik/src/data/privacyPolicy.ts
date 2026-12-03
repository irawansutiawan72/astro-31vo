import type { Language } from "@/contexts/LanguageContext";

const id = {
  linkLabel: "Kebijakan Privasi",
  title: "Kebijakan Privasi",
  effectiveSince: "Berlaku sejak 3 Desember 2026",
  intro:
    "Kebijakan ini menjelaskan data yang diproses saat Anda menggunakan NUMATIK, termasuk layanan pihak ketiga yang digunakan oleh fitur tertentu.",
  sections: [
    {
      title: "Data teknis dan analitik",
      body:
        "NUMATIK menggunakan Google Analytics 4 untuk mencatat kunjungan halaman dan platform (web atau aplikasi Android). Layanan ini dapat memproses informasi penggunaan dan perangkat sesuai kebijakan Google.",
    },
    {
      title: "Chat AI",
      body:
        "Saat Anda memakai Chat AI, riwayat percakapan dan bahasa yang dipilih dikirim ke fungsi Chat AI NUMATIK yang berjalan di Cloudflare. Jika Anda melampirkan gambar, data gambar juga ikut dikirim ke server tersebut. Fungsi ini hanya meneruskan teks pesan ke Groq; data gambar tidak diteruskan ke Groq. Jangan masukkan kata sandi, data keuangan, atau informasi pribadi sensitif ke dalam chat.",
    },
    {
      title: "Try Out TKA",
      body:
        "Untuk mengikuti Try Out, Anda masuk dengan Google dan memverifikasi email melalui kode OTP. Server memproses email terverifikasi, nama dan sekolah yang Anda masukkan, jawaban, waktu dan sesi ujian, skor, durasi, serta catatan pelanggaran mode aman. ID perangkat dibuat sebagai hash dari informasi browser, ukuran layar, dan zona waktu, disimpan di browser, lalu dikirim ke server. Data try out disimpan di basis data server dan Google Sheets; ringkasan hasil juga dikirim melalui email.",
    },
    {
      title: "Penyimpanan di browser",
      body:
        "NUMATIK menyimpan beberapa pilihan dan data fitur di penyimpanan lokal browser, seperti bahasa, tema, preferensi aplikasi, draf, progres, dan skor. Formulir serta draf fitur Pesan dan Kesan juga hanya disimpan di browser; pengiriman formulir tidak mengirimkannya ke server NUMATIK. ID perangkat Try Out juga disimpan di sana. Data lokal tetap berada di browser sampai Anda menghapusnya melalui pengaturan browser; fitur tertentu mengirim data ke server sebagaimana dijelaskan di atas.",
    },
    {
      title: "Penyedia layanan",
      body:
        "NUMATIK di-host di Cloudflare, yang juga menjalankan fungsi server Chat AI; permintaan ke situs dan fungsi tersebut dapat menyertakan alamat IP dan informasi browser. Bergantung pada halaman dan fitur yang Anda gunakan, browser juga dapat meminta konten dari layanan pihak ketiga—misalnya Google (login, email, spreadsheet Try Out, Google Drive, dan Google Fonts), Cloudinary, YouTube, serta Vercel Blob—dan penyedia konten lain yang dapat berubah. Saat browser memuat konten langsung dari layanan tersebut, penyedianya dapat menerima alamat IP dan informasi browser/perangkat. Chat AI meneruskan teks pesan ke Groq; Try Out menggunakan Google untuk verifikasi, email, dan spreadsheet. Google Analytics memproses analitik penggunaan. Daftar ini adalah contoh, bukan daftar lengkap; setiap penyedia memproses data berdasarkan layanan dan kebijakan privasinya.",
    },
    {
      title: "Iklan, cookie, dan teknologi serupa",
      body:
        "Saat kebijakan ini dibuat, NUMATIK belum memuat script penayangan iklan. Karena NUMATIK digunakan oleh anak, jika iklan diaktifkan kami akan menandai situs sebagai ditujukan untuk anak sehingga iklan berbasis minat tidak ditampilkan. Google dan mitra pihak ketiga dapat menggunakan atau membaca cookie dan teknologi serupa untuk menayangkan dan mengukur iklan. Anda dapat mengatur preferensi iklan melalui Google Ads Settings atau pilihan iklan industri di aboutads.info. Anda juga dapat mengatur cookie melalui browser; pemblokiran cookie dapat memengaruhi sebagian layanan.",
      links: [
        { label: "Google Ads Settings", href: "https://adssettings.google.com/" },
        { label: "aboutads.info", href: "https://www.aboutads.info/choices/" },
      ],
    },
    {
      title: "Pengguna anak dan peran orang tua",
      body:
        "NUMATIK adalah aplikasi pendidikan yang dapat digunakan siswa. Anak sebaiknya menggunakan fitur yang meminta akun atau data peserta dengan pendampingan orang tua/wali atau guru. Orang tua/wali diharapkan membantu memastikan data yang dimasukkan hanya data yang diperlukan, mendampingi penggunaan Chat AI, dan menghubungi kami jika memiliki pertanyaan atau permintaan terkait data anak.",
    },
    {
      title: "Pilihan, penyimpanan, dan kontak",
      body:
        "Anda dapat menghapus data lokal melalui pengaturan browser dan memilih untuk tidak menggunakan fitur Chat AI atau Try Out. Data Try Out dapat tersimpan di basis data server dan Google Sheets untuk pengelolaan hasil; aplikasi tidak mencantumkan jadwal penghapusan otomatis. Untuk pertanyaan atau permintaan terkait data, hubungi:",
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
  sections: [
    {
      title: "Technical data and analytics",
      body:
        "NUMATIK uses Google Analytics 4 to record page visits and platform (web or Android app). Google may process usage and device information under its policies.",
    },
    {
      title: "AI Chat",
      body:
        "When you use AI Chat, your conversation history and selected language are sent to NUMATIK's Chat AI function running on Cloudflare. If you attach an image, its image data is also sent to that server. The function forwards only message text to Groq; image data is not forwarded to Groq. Do not enter passwords, financial data, or sensitive personal information in chat.",
    },
    {
      title: "TKA Try Out",
      body:
        "To take a Try Out, you sign in with Google and verify your email with a one-time code. The server processes your verified email, the name and school you enter, answers, exam session and timing, score, duration, and secure-mode violation records. A device ID is generated as a hash of browser information, screen dimensions, and time zone, stored in your browser, and sent to the server. Try Out data is stored in the server database and Google Sheets; a result summary is also emailed.",
    },
    {
      title: "Browser storage",
      body:
        "NUMATIK stores some choices and feature data in your browser's local storage, such as language, theme, app preferences, drafts, progress, and scores. The Messages and Impressions form and its draft are also stored only in your browser; submitting that form does not send it to NUMATIK's server. The Try Out device ID is also stored there. Local data stays in your browser until you remove it through browser settings; certain features send data to the server as described above.",
    },
    {
      title: "Service providers",
      body:
        "NUMATIK is hosted on Cloudflare, which also runs the Chat AI server function; requests to the site and function may include your IP address and browser information. Depending on the page and feature, your browser may also request content from third-party services—for example Google (sign-in, email, Try Out spreadsheets, Google Drive, and Google Fonts), Cloudinary, YouTube, and Vercel Blob—as well as other providers that may change. When your browser loads content directly from these services, they may receive your IP address and browser/device information. AI Chat forwards message text to Groq; Try Out uses Google for verification, email, and spreadsheets. Google Analytics processes usage analytics. This is an example list, not an exhaustive list; each provider processes data under its own services and privacy policy.",
    },
    {
      title: "Ads, cookies, and similar technologies",
      body:
        "At the time this policy was prepared, NUMATIK does not load an ad-serving script. Because children use NUMATIK, if ads are enabled we will mark the site as child-directed so interest-based ads are not shown. Google and third-party partners may use or read cookies and similar technologies to serve and measure ads. You can manage ad preferences in Google Ads Settings or use the advertising industry choices at aboutads.info. You can also manage cookies in your browser; blocking cookies may affect some services.",
      links: [
        { label: "Google Ads Settings", href: "https://adssettings.google.com/" },
        { label: "aboutads.info", href: "https://www.aboutads.info/choices/" },
      ],
    },
    {
      title: "Children and parents",
      body:
        "NUMATIK is an educational app that students may use. Children should use features that request an account or participant information with guidance from a parent, guardian, or teacher. Parents and guardians should help ensure only required information is entered, supervise AI Chat use, and contact us with questions or requests about a child's data.",
    },
    {
      title: "Choices, storage, and contact",
      body:
        "You can remove local data through your browser settings and choose not to use AI Chat or the Try Out feature. Try Out data may remain in the server database and Google Sheets for result administration; the app does not specify an automatic deletion schedule. For questions or requests about data, contact:",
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
  sections: [
    {
      title: "Data teknikal dan analitik",
      body:
        "NUMATIK menggunakan Google Analytics 4 untuk merekod lawatan halaman dan platform (web atau aplikasi Android). Google mungkin memproses maklumat penggunaan dan peranti mengikut dasarnya.",
    },
    {
      title: "Chat AI",
      body:
        "Apabila menggunakan Chat AI, sejarah perbualan dan bahasa pilihan anda dihantar kepada fungsi Chat AI NUMATIK yang berjalan di Cloudflare. Jika anda melampirkan imej, data imej itu turut dihantar ke pelayan tersebut. Fungsi ini hanya meneruskan teks mesej kepada Groq; data imej tidak diteruskan kepada Groq. Jangan masukkan kata laluan, data kewangan atau maklumat peribadi sensitif dalam chat.",
    },
    {
      title: "Try Out TKA",
      body:
        "Untuk menyertai Try Out, anda log masuk dengan Google dan mengesahkan e-mel menggunakan kod sekali guna. Pelayan memproses e-mel yang disahkan, nama dan sekolah yang anda masukkan, jawapan, sesi dan masa peperiksaan, skor, tempoh serta rekod pelanggaran mod selamat. ID peranti dijana sebagai cincangan maklumat pelayar, dimensi skrin dan zon waktu, disimpan dalam pelayar dan dihantar ke pelayan. Data Try Out disimpan dalam pangkalan data pelayan dan Google Sheets; ringkasan keputusan turut dihantar melalui e-mel.",
    },
    {
      title: "Storan dalam pelayar",
      body:
        "NUMATIK menyimpan beberapa pilihan dan data ciri dalam storan setempat pelayar, seperti bahasa, tema, pilihan aplikasi, draf, kemajuan dan skor. Borang serta draf ciri Pesan dan Kesan juga hanya disimpan dalam pelayar; penghantaran borang itu tidak menghantarnya ke pelayan NUMATIK. ID peranti Try Out juga disimpan di situ. Data setempat kekal dalam pelayar sehingga anda memadamkannya melalui tetapan pelayar; ciri tertentu menghantar data ke pelayan seperti yang diterangkan di atas.",
    },
    {
      title: "Penyedia perkhidmatan",
      body:
        "NUMATIK dihoskan di Cloudflare, yang turut menjalankan fungsi pelayan Chat AI; permintaan ke laman dan fungsi tersebut mungkin menyertakan alamat IP dan maklumat pelayar. Bergantung pada halaman dan ciri yang digunakan, pelayar juga mungkin meminta kandungan daripada perkhidmatan pihak ketiga—contohnya Google (log masuk, e-mel, hamparan Try Out, Google Drive dan Google Fonts), Cloudinary, YouTube serta Vercel Blob—dan penyedia lain yang boleh berubah. Apabila pelayar memuatkan kandungan terus daripada perkhidmatan ini, penyedianya mungkin menerima alamat IP dan maklumat pelayar/peranti anda. Chat AI menghantar teks mesej kepada Groq; Try Out menggunakan Google untuk pengesahan, e-mel dan hamparan. Google Analytics memproses analitik penggunaan. Ini ialah senarai contoh, bukan senarai lengkap; setiap penyedia memproses data mengikut perkhidmatan dan dasar privasinya sendiri.",
    },
    {
      title: "Iklan, kuki dan teknologi serupa",
      body:
        "Semasa dasar ini disediakan, NUMATIK belum memuatkan skrip penyiaran iklan. Oleh sebab NUMATIK digunakan oleh kanak-kanak, jika iklan diaktifkan kami akan menandakan laman ini sebagai ditujukan kepada kanak-kanak supaya iklan berasaskan minat tidak dipaparkan. Google dan rakan pihak ketiga boleh menggunakan atau membaca kuki dan teknologi serupa untuk menyiarkan dan mengukur iklan. Anda boleh mengurus pilihan iklan melalui Google Ads Settings atau pilihan iklan industri di aboutads.info. Anda juga boleh mengurus kuki melalui pelayar; sekatan kuki mungkin menjejaskan sesetengah perkhidmatan.",
      links: [
        { label: "Google Ads Settings", href: "https://adssettings.google.com/" },
        { label: "aboutads.info", href: "https://www.aboutads.info/choices/" },
      ],
    },
    {
      title: "Pengguna kanak-kanak dan peranan ibu bapa",
      body:
        "NUMATIK ialah aplikasi pendidikan yang boleh digunakan oleh murid. Kanak-kanak wajar menggunakan ciri yang meminta akaun atau maklumat peserta dengan bimbingan ibu bapa/penjaga atau guru. Ibu bapa/penjaga digalakkan memastikan hanya maklumat yang diperlukan dimasukkan, memantau penggunaan Chat AI dan menghubungi kami tentang pertanyaan atau permintaan berkaitan data anak.",
    },
    {
      title: "Pilihan, penyimpanan dan hubungan",
      body:
        "Anda boleh memadam data setempat melalui tetapan pelayar dan memilih untuk tidak menggunakan Chat AI atau ciri Try Out. Data Try Out mungkin kekal dalam pangkalan data pelayan dan Google Sheets untuk pengurusan keputusan; aplikasi tidak menyatakan jadual pemadaman automatik. Untuk pertanyaan atau permintaan berkaitan data, hubungi:",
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
  sections: [
    {
      title: "技術データと分析",
      body:
        "NUMATIKはGoogle Analytics 4を使用して、ページ閲覧とプラットフォーム（ウェブまたはAndroidアプリ）を記録します。Googleはそのポリシーに従って利用状況や端末情報を処理する場合があります。",
    },
    {
      title: "AIチャット",
      body:
        "AIチャットを利用すると、会話履歴と選択した言語がCloudflare上で動作するNUMATIKのChat AI機能に送信されます。画像を添付した場合、その画像データもサーバーに送信されます。この機能からGroqに転送されるのはメッセージのテキストのみで、画像データはGroqに転送されません。パスワード、金融情報、機微な個人情報を入力しないでください。",
    },
    {
      title: "TKA模擬試験",
      body:
        "模擬試験にはGoogleログインとワンタイムコードによるメール確認が必要です。サーバーは確認済みメールアドレス、入力した氏名と学校名、解答、試験セッションと時刻、得点、所要時間、安全モード違反記録を処理します。端末IDはブラウザー情報、画面サイズ、タイムゾーンから生成したハッシュで、ブラウザーに保存されサーバーに送信されます。試験データはサーバーデータベースとGoogle Sheetsに保存され、結果概要はメールでも送信されます。",
    },
    {
      title: "ブラウザー内の保存",
      body:
        "NUMATIKは言語、テーマ、アプリ設定、下書き、進捗、スコアなど、一部の設定や機能データをブラウザーのローカルストレージに保存します。「メッセージと感想」フォームと下書きもブラウザー内だけに保存され、送信操作でNUMATIKのサーバーに送られることはありません。模擬試験の端末IDも保存されます。ローカルデータはブラウザー設定から削除するまで残ります。特定の機能では上記のとおりデータをサーバーに送信します。",
    },
    {
      title: "サービス提供者",
      body:
        "NUMATIKはCloudflareでホストされ、Chat AIのサーバー機能もCloudflare上で動作します。サイトや機能へのリクエストにはIPアドレスやブラウザー情報が含まれる場合があります。ページや機能に応じて、ブラウザーはGoogle（ログイン、メール、模擬試験のスプレッドシート、Google Drive、Google Fonts）、Cloudinary、YouTube、Vercel Blobなど、その他変更される可能性のある第三者サービスからコンテンツを取得する場合があります。ブラウザーがこれらのサービスから直接コンテンツを読み込むと、提供元にIPアドレスやブラウザー／端末情報が伝わる場合があります。AIチャットはメッセージのテキストをGroqに転送し、模擬試験は認証、メール、スプレッドシートにGoogleを使用します。Google Analyticsは利用状況を分析します。これは例示であり、完全な一覧ではありません。各提供者はそれぞれのサービスとプライバシーポリシーに従ってデータを処理します。",
    },
    {
      title: "広告、Cookie、類似技術",
      body:
        "本ポリシーの作成時点で、NUMATIKは広告配信スクリプトを読み込んでいません。NUMATIKは子どもも利用するため、広告を有効にする場合はサイトを子ども向けとして指定し、インタレストベース広告を表示しないようにします。Googleと第三者パートナーは、広告の配信や測定のためCookieなどを使用または読み取ることがあります。Google Ads Settingsまたはaboutads.infoで広告の設定を管理できます。ブラウザーでもCookieを管理できますが、ブロックすると一部機能に影響する場合があります。",
      links: [
        { label: "Google Ads Settings", href: "https://adssettings.google.com/" },
        { label: "aboutads.info", href: "https://www.aboutads.info/choices/" },
      ],
    },
    {
      title: "子どもの利用と保護者の役割",
      body:
        "NUMATIKは生徒が利用する場合のある教育アプリです。アカウントや受験者情報が必要な機能は、保護者または教師の見守りのもとで利用してください。保護者は必要な情報だけを入力するよう確認し、AIチャットの利用を見守り、お子さまのデータに関する質問や依頼があれば当方にご連絡ください。",
    },
    {
      title: "選択、保存期間、お問い合わせ",
      body:
        "ブラウザー設定からローカルデータを削除でき、AIチャットや模擬試験を利用しない選択もできます。模擬試験データは結果管理のためサーバーデータベースとGoogle Sheetsに保存される場合があります。アプリでは自動削除の期間を定めていません。データに関するお問い合わせや依頼は、次の連絡先までお送りください。",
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
  sections: [
    {
      title: "技术数据与分析",
      body:
        "NUMATIK 使用 Google Analytics 4 记录页面访问和平台类型（网页或 Android 应用）。Google 可能依据其政策处理使用情况和设备信息。",
    },
    {
      title: "AI 聊天",
      body:
        "使用 AI 聊天时，您的对话历史和所选语言会发送到运行在 Cloudflare 上的 NUMATIK 聊天功能。如果您附加图片，图片数据也会发送到该服务器。该功能只向 Groq 转发消息文本，不会向 Groq 转发图片数据。请勿在聊天中输入密码、财务数据或敏感个人信息。",
    },
    {
      title: "TKA 模拟考试",
      body:
        "参加模拟考试需要使用 Google 登录，并通过一次性验证码验证邮箱。服务器会处理已验证的邮箱、您填写的姓名和学校、答案、考试会话和时间、分数、时长及安全模式违规记录。设备 ID 是根据浏览器信息、屏幕尺寸和时区生成的哈希值，会保存在浏览器并发送到服务器。模拟考试数据保存在服务器数据库和 Google Sheets 中，结果摘要也会通过电子邮件发送。",
    },
    {
      title: "浏览器存储",
      body:
        "NUMATIK 会在浏览器本地存储部分选项和功能数据，例如语言、主题、应用偏好、草稿、进度和分数。“留言与感想”表单及其草稿也只保存在浏览器中；提交表单不会将其发送到 NUMATIK 服务器。模拟考试设备 ID 也会保存在此处。本地数据会保留到您通过浏览器设置删除为止；某些功能会按上述说明将数据发送到服务器。",
    },
    {
      title: "服务提供商",
      body:
        "NUMATIK 托管在 Cloudflare，AI 聊天服务器功能也由 Cloudflare 运行；发送到网站或该功能的请求可能包含 IP 地址和浏览器信息。根据您访问的页面和功能，浏览器还可能向第三方服务请求内容，例如 Google（登录、电子邮件、模拟考试表格、Google Drive 和 Google Fonts）、Cloudinary、YouTube、Vercel Blob，以及其他可能变化的提供商。浏览器直接加载这些服务的内容时，服务提供商可能收到您的 IP 地址及浏览器/设备信息。AI 聊天会将消息文本转发给 Groq；模拟考试使用 Google 进行验证、电子邮件和表格处理。Google Analytics 用于使用情况分析。此列表仅为示例，并不完整；各提供商依据其服务和隐私政策处理数据。",
    },
    {
      title: "广告、Cookie 和类似技术",
      body:
        "编写本政策时，NUMATIK 尚未加载广告投放脚本。由于儿童会使用 NUMATIK，如果启用广告，我们会将网站标记为面向儿童，因此不会展示基于兴趣的广告。Google 和第三方合作伙伴可能使用或读取 Cookie 等技术来投放和衡量广告。您可以在 Google Ads Settings 或 aboutads.info 管理广告偏好，也可以通过浏览器管理 Cookie；屏蔽 Cookie 可能影响部分服务。",
      links: [
        { label: "Google Ads Settings", href: "https://adssettings.google.com/" },
        { label: "aboutads.info", href: "https://www.aboutads.info/choices/" },
      ],
    },
    {
      title: "儿童用户与家长的责任",
      body:
        "NUMATIK 是学生可能使用的教育应用。使用需要账户或参与者信息的功能时，儿童应由家长、监护人或教师陪同。家长和监护人应帮助确认只填写必需信息、监督 AI 聊天的使用，并就儿童数据相关问题或请求联系我们。",
    },
    {
      title: "选择、保存与联系",
      body:
        "您可以通过浏览器设置删除本地数据，也可以选择不使用 AI 聊天或模拟考试功能。模拟考试数据可能保存在服务器数据库和 Google Sheets 中以管理考试结果；应用未设定自动删除期限。如有数据相关问题或请求，请联系：",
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
  sections: [
    {
      title: "Технические данные и аналитика",
      body:
        "NUMATIK использует Google Analytics 4 для записи посещений страниц и платформы (веб-версия или приложение Android). Google может обрабатывать сведения об использовании и устройстве согласно своей политике.",
    },
    {
      title: "Чат с ИИ",
      body:
        "При использовании чата история переписки и выбранный язык отправляются в функцию чата NUMATIK, работающую на Cloudflare. Если вы прикрепляете изображение, его данные также отправляются на этот сервер. В Groq функция передаёт только текст сообщений; данные изображений в Groq не передаются. Не вводите в чат пароли, финансовые данные и чувствительную личную информацию.",
    },
    {
      title: "Пробный экзамен TKA",
      body:
        "Для участия нужно войти через Google и подтвердить электронную почту одноразовым кодом. Сервер обрабатывает подтверждённую почту, введённые имя и школу, ответы, сессию и время экзамена, баллы, длительность и записи о нарушениях безопасного режима. Идентификатор устройства создаётся как хеш сведений о браузере, размере экрана и часовом поясе, сохраняется в браузере и отправляется на сервер. Данные экзамена хранятся в серверной базе данных и Google Sheets; сводка результатов также отправляется по электронной почте.",
    },
    {
      title: "Хранение в браузере",
      body:
        "NUMATIK хранит некоторые настройки и данные функций в локальном хранилище браузера: например, язык, тему, предпочтения приложения, черновики, прогресс и результаты. Форма «Сообщения и впечатления» и её черновик также хранятся только в браузере; отправка формы не передаёт её на сервер NUMATIK. Там же хранится идентификатор устройства для экзамена. Локальные данные остаются в браузере, пока вы не удалите их в его настройках; отдельные функции отправляют данные на сервер, как описано выше.",
    },
    {
      title: "Поставщики услуг",
      body:
        "NUMATIK размещён на Cloudflare; там же работает серверная функция чата с ИИ. Запросы к сайту и этой функции могут содержать IP-адрес и сведения о браузере. В зависимости от страницы и функции браузер также может запрашивать контент у сторонних сервисов, например Google (вход, почта, таблицы экзамена, Google Drive и Google Fonts), Cloudinary, YouTube, Vercel Blob и других поставщиков, перечень которых может меняться. При прямой загрузке контента браузером такие поставщики могут получать ваш IP-адрес и сведения о браузере/устройстве. Чат с ИИ передаёт текст сообщений в Groq; для проверки, почты и таблиц пробного экзамена используется Google. Google Analytics обрабатывает аналитику использования. Это примеры, а не полный список; каждый поставщик обрабатывает данные согласно своим услугам и политике конфиденциальности.",
    },
    {
      title: "Реклама, файлы cookie и похожие технологии",
      body:
        "На момент подготовки этой политики NUMATIK не загружает скрипт показа рекламы. Поскольку NUMATIK используют дети, при включении рекламы мы отметим сайт как предназначенный для детей, поэтому реклама на основе интересов показываться не будет. Google и сторонние партнёры могут использовать или считывать файлы cookie и похожие технологии для показа и измерения рекламы. Настройки рекламы можно изменить в Google Ads Settings или на aboutads.info. Cookie также можно настроить в браузере; их блокировка может повлиять на некоторые сервисы.",
      links: [
        { label: "Google Ads Settings", href: "https://adssettings.google.com/" },
        { label: "aboutads.info", href: "https://www.aboutads.info/choices/" },
      ],
    },
    {
      title: "Дети и роль родителей",
      body:
        "NUMATIK — образовательное приложение, которым могут пользоваться школьники. Детям следует пользоваться функциями, запрашивающими аккаунт или данные участника, под присмотром родителей, опекунов или учителей. Родителям и опекунам следует проверять, что вводятся только необходимые сведения, следить за использованием чата с ИИ и обращаться к нам с вопросами или запросами о данных ребёнка.",
    },
    {
      title: "Выбор, хранение и контакты",
      body:
        "Вы можете удалить локальные данные в настройках браузера и не пользоваться чатом с ИИ или пробным экзаменом. Данные экзамена могут храниться в серверной базе данных и Google Sheets для управления результатами; приложение не устанавливает срок автоматического удаления. По вопросам или запросам о данных свяжитесь с нами:",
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
