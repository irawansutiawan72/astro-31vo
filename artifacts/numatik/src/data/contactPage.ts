import type { Language } from "@/contexts/LanguageContext";

const id = {
  h1: "Kontak NUMATIK",
  intro:
    "Punya pertanyaan, saran, atau menemukan bagian yang perlu diperbaiki? Ceritakan kebutuhanmu dengan jelas supaya kami memahami konteks dan meneruskan pesan kepada orang yang tepat. Kami berusaha membalas dalam beberapa hari kerja; waktu balasan bisa berbeda jika pesan perlu diperiksa lebih lanjut.",
  sections: [
    {
      title: "Email",
      paragraphs: ["Kirim pesan ke alamat email NUMATIK:"],
      links: [{ title: "numatik.app@gmail.com", href: "mailto:numatik.app@gmail.com" }],
    },
    {
      title: "Waktu respons",
      paragraphs: [
        "Kami berusaha membalas pesan dalam beberapa hari kerja. Terima kasih sudah menunggu jika kami belum dapat merespons segera.",
      ],
    },
    {
      title: "Topik yang bisa kamu kirim",
      items: [
        "Saran atau permintaan materi matematika.",
        "Laporan kesalahan pada soal, jawaban, atau pembahasan.",
        "Tawaran atau pertanyaan tentang kerja sama dengan sekolah dan guru.",
        "Pertanyaan atau permintaan terkait privasi.",
        "Permintaan penghapusan data yang berkaitan dengan penggunaan NUMATIK.",
      ],
    },
    {
      title: "Cara menulis laporan yang jelas",
      paragraphs: [
        "Agar kami lebih mudah meninjau pesanmu, sertakan nama atau tautan halaman, jenjang dan topik, serta nomor soal jika ada. Jelaskan apa yang kamu harapkan dan apa yang muncul, lalu sebutkan perangkat serta browser atau aplikasi yang digunakan.",
      ],
      items: [
        "Lampirkan tangkapan layar jika membantu menunjukkan masalah.",
        "Pastikan gambar tidak menampilkan kata sandi atau data pribadi yang tidak diperlukan.",
      ],
    },
    {
      title: "Pertanyaan yang sering diajukan",
      faqs: [
        {
          question: "Apakah NUMATIK gratis?",
          answer: "Ketentuan biaya dan ketersediaan dapat berbeda menurut platform atau fitur. Periksa informasi terbaru di situs atau Google Play sebelum menggunakan aplikasi; hubungi kami jika ada keterangan yang belum jelas.",
        },
        {
          question: "Apakah saya perlu membuat akun?",
          answer: "Kebutuhan data bergantung pada fitur. Try Out TKA meminta pengguna masuk dengan Google dan mengisi informasi peserta; baca pemberitahuan fitur sebelum mengirim data.",
        },
        {
          question: "Perangkat apa yang dapat digunakan?",
          answer: "NUMATIK tersedia melalui situs web numatik.app dan aplikasi Android di Google Play. Tampilan dan dukungan dapat berbeda menurut perangkat, jadi gunakan browser atau aplikasi yang masih diperbarui.",
        },
        {
          question: "Bagaimana melaporkan soal yang keliru?",
          answer: "Kirim tautan halaman, topik, nomor soal, bagian yang menurutmu salah, dan tangkapan layar bila perlu. Jelaskan juga perangkat yang kamu gunakan agar kami dapat memahami konteksnya.",
        },
      ],
    },
    {
      title: "Kritik dan Saran",
      paragraphs: [
        "Kamu juga dapat memakai halaman Kritik dan Saran atau membaca informasi NUMATIK dan kebijakan privasinya.",
      ],
      links: [
        { title: "Buka Kritik dan Saran", href: "/kritik-saran" },
        { title: "Tentang Aplikasi", href: "/tentang-aplikasi" },
        { title: "Kebijakan Privasi", href: "/kebijakan-privasi" },
      ],
    },
  ],
};

type T = typeof id;

const en: T = {
  h1: "Contact NUMATIK",
  intro:
    "Have a question, suggestion, or found something that needs correction? Give us enough context so we can understand your message and route it appropriately. We aim to reply within a few business days; a response may take longer when a report needs further review.",
  sections: [
    {
      title: "Email",
      paragraphs: ["Send a message to the NUMATIK email address:"],
      links: [{ title: "numatik.app@gmail.com", href: "mailto:numatik.app@gmail.com" }],
    },
    {
      title: "Response time",
      paragraphs: [
        "We aim to reply within a few business days. Thank you for your patience if we cannot respond right away.",
      ],
    },
    {
      title: "What you can contact us about",
      items: [
        "Suggestions or requests for math learning materials.",
        "Reports about errors in questions, answers, or explanations.",
        "Proposals or questions about working with schools or teachers.",
        "Privacy questions or requests.",
        "Requests to delete data related to your use of NUMATIK.",
      ],
    },
    {
      title: "How to write a useful report",
      paragraphs: [
        "Include the page name or link, grade level and topic, and question number if applicable. Explain what you expected and what happened, then mention the device and browser or app you used.",
      ],
      items: [
        "Attach a screenshot when it helps show the issue.",
        "Make sure the image does not reveal passwords or unnecessary personal data.",
      ],
    },
    {
      title: "Frequently asked questions",
      faqs: [
        {
          question: "Is NUMATIK free?",
          answer: "Costs and availability may differ by platform or feature. Check the latest information on the website or Google Play before using the app, and contact us if anything is unclear.",
        },
        {
          question: "Do I need to create an account?",
          answer: "Data requirements depend on the feature. The TKA Try Out asks users to sign in with Google and provide participant details; read each feature's notice before submitting data.",
        },
        {
          question: "Which devices can I use?",
          answer: "NUMATIK is available on the web at numatik.app and as an Android app on Google Play. Display and support may vary by device, so use an up-to-date browser or app.",
        },
        {
          question: "How do I report an incorrect question?",
          answer: "Send the page link, topic, question number, what seems wrong, and a screenshot if useful. Also mention your device so we can understand the context.",
        },
      ],
    },
    {
      title: "Feedback",
      paragraphs: ["You can also use the dedicated feedback page or read about NUMATIK and its privacy policy."],
      links: [
        { title: "Open Feedback", href: "/kritik-saran" },
        { title: "About the App", href: "/tentang-aplikasi" },
        { title: "Privacy Policy", href: "/kebijakan-privasi" },
      ],
    },
  ],
};

const msMY: T = {
  h1: "Hubungi NUMATIK",
  intro:
    "Ada soalan, cadangan atau perkara yang perlu dibetulkan? Berikan konteks yang mencukupi supaya kami dapat memahami mesej anda dan mengarahkannya kepada pihak yang sesuai. Kami berusaha membalas dalam beberapa hari bekerja; maklum balas mungkin mengambil masa lebih lama jika laporan perlu disemak.",
  sections: [
    {
      title: "E-mel",
      paragraphs: ["Hantarkan mesej ke alamat e-mel NUMATIK:"],
      links: [{ title: "numatik.app@gmail.com", href: "mailto:numatik.app@gmail.com" }],
    },
    {
      title: "Masa maklum balas",
      paragraphs: [
        "Kami berusaha membalas mesej dalam beberapa hari bekerja. Terima kasih kerana bersabar jika kami belum dapat membalas dengan segera.",
      ],
    },
    {
      title: "Perkara yang boleh anda tanyakan",
      items: [
        "Cadangan atau permintaan bahan pembelajaran matematik.",
        "Laporan kesilapan pada soalan, jawapan atau penerangan.",
        "Cadangan atau pertanyaan tentang kerjasama dengan sekolah dan guru.",
        "Pertanyaan atau permintaan berkaitan privasi.",
        "Permintaan untuk memadam data berkaitan penggunaan NUMATIK.",
      ],
    },
    {
      title: "Cara menulis laporan yang jelas",
      paragraphs: [
        "Sertakan nama atau pautan halaman, tingkatan dan topik, serta nombor soalan jika berkaitan. Terangkan perkara yang anda jangkakan dan perkara yang berlaku, kemudian nyatakan peranti serta pelayar atau aplikasi yang digunakan.",
      ],
      items: [
        "Lampirkan tangkapan skrin jika membantu menunjukkan masalah.",
        "Pastikan gambar tidak memaparkan kata laluan atau data peribadi yang tidak diperlukan.",
      ],
    },
    {
      title: "Soalan lazim",
      faqs: [
        {
          question: "Adakah NUMATIK percuma?",
          answer: "Kos dan ketersediaan mungkin berbeza mengikut platform atau ciri. Semak maklumat terkini di laman web atau Google Play sebelum menggunakan aplikasi, dan hubungi kami jika ada perkara yang kurang jelas.",
        },
        {
          question: "Adakah saya perlu membuat akaun?",
          answer: "Keperluan data bergantung pada ciri. Try Out TKA meminta pengguna log masuk dengan Google dan memberikan maklumat peserta; baca notis ciri sebelum menghantar data.",
        },
        {
          question: "Peranti apakah yang boleh digunakan?",
          answer: "NUMATIK tersedia melalui laman web numatik.app dan aplikasi Android di Google Play. Paparan dan sokongan mungkin berbeza mengikut peranti, jadi gunakan pelayar atau aplikasi yang terkini.",
        },
        {
          question: "Bagaimanakah saya melaporkan soalan yang salah?",
          answer: "Hantarkan pautan halaman, topik, nombor soalan, bahagian yang kelihatan salah dan tangkapan skrin jika perlu. Nyatakan juga peranti yang digunakan supaya konteksnya jelas.",
        },
      ],
    },
    {
      title: "Maklum Balas",
      paragraphs: ["Anda juga boleh menggunakan halaman maklum balas khusus atau membaca tentang NUMATIK dan dasar privasinya."],
      links: [
        { title: "Buka Maklum Balas", href: "/kritik-saran" },
        { title: "Tentang Aplikasi", href: "/tentang-aplikasi" },
        { title: "Dasar Privasi", href: "/kebijakan-privasi" },
      ],
    },
  ],
};

const ja: T = {
  h1: "NUMATIKへのお問い合わせ",
  intro:
    "ご質問、ご提案、修正が必要な箇所を見つけた場合は、状況が分かる情報を添えてご連絡ください。内容を確認し、適切に対応するために役立ちます。数営業日以内の返信を心がけていますが、詳しい確認が必要な場合は時間がかかることがあります。",
  sections: [
    {
      title: "メール",
      paragraphs: ["NUMATIKのメールアドレスへメッセージをお送りください。"],
      links: [{ title: "numatik.app@gmail.com", href: "mailto:numatik.app@gmail.com" }],
    },
    {
      title: "返信までの目安",
      paragraphs: [
        "数営業日以内の返信を心がけています。すぐに返信できない場合もありますので、ご了承ください。",
      ],
    },
    {
      title: "お問い合わせいただける内容",
      items: [
        "数学教材へのご提案やご要望",
        "問題、解答、解説の誤りに関するご報告",
        "学校や教師との連携に関するご提案やご質問",
        "プライバシーに関するご質問やご依頼",
        "NUMATIKの利用に関連するデータの削除依頼",
      ],
    },
    {
      title: "分かりやすい報告の書き方",
      paragraphs: [
        "ページ名またはリンク、学年とトピック、該当する場合は問題番号をお知らせください。期待した動作と実際に起きたこと、使用した端末とブラウザーまたはアプリも記載してください。",
      ],
      items: [
        "問題を示すのに役立つ場合は、スクリーンショットを添付してください。",
        "パスワードや不要な個人情報が画像に写らないようご注意ください。",
      ],
    },
    {
      title: "よくある質問",
      faqs: [
        {
          question: "NUMATIKは無料ですか？",
          answer: "料金や利用条件はプラットフォームや機能によって異なる場合があります。利用前にウェブサイトまたはGoogle Playの最新情報をご確認ください。不明点があればお問い合わせください。",
        },
        {
          question: "アカウント登録は必要ですか？",
          answer: "必要な情報は機能によって異なります。TKA模擬試験ではGoogleログインと受験者情報が必要です。データを送信する前に各機能の案内をご確認ください。",
        },
        {
          question: "どの端末で利用できますか？",
          answer: "NUMATIKはnumatik.appのウェブサイトとGoogle PlayのAndroidアプリで利用できます。表示や対応状況は端末によって異なる場合があるため、最新のブラウザーまたはアプリをご利用ください。",
        },
        {
          question: "誤った問題はどのように報告できますか？",
          answer: "ページのリンク、トピック、問題番号、誤りと思われる箇所をお知らせください。必要に応じてスクリーンショットと使用端末も添えてください。",
        },
      ],
    },
    {
      title: "ご意見・ご感想",
      paragraphs: ["専用ページからご意見を送ったり、NUMATIKやプライバシーについて確認したりできます。"],
      links: [
        { title: "ご意見・ご感想を送る", href: "/kritik-saran" },
        { title: "アプリについて", href: "/tentang-aplikasi" },
        { title: "プライバシーポリシー", href: "/kebijakan-privasi" },
      ],
    },
  ],
};

const zhCN: T = {
  h1: "联系 NUMATIK",
  intro: "如果您有疑问、建议或发现需要更正的内容，欢迎联系我们。请提供足够的背景信息，方便我们了解情况并进行核查。我们会尽量在几个工作日内回复；如果需要进一步检查，可能需要更长时间。",
  sections: [
    {
      title: "电子邮件",
      paragraphs: ["请发送邮件至 NUMATIK 联系邮箱："],
      links: [{ title: "numatik.app@gmail.com", href: "mailto:numatik.app@gmail.com" }],
    },
    {
      title: "回复时间",
      paragraphs: ["我们会尽量在几个工作日内回复。如果暂时无法及时回复，感谢您的耐心等待。"],
    },
    {
      title: "可咨询的内容",
      items: [
        "数学学习材料的建议或需求。",
        "题目、答案或解析中的错误报告。",
        "与学校或教师合作的建议或问题。",
        "隐私相关问题或请求。",
        "与使用 NUMATIK 相关的数据删除请求。",
      ],
    },
    {
      title: "如何写清楚问题报告",
      paragraphs: [
        "请提供页面名称或链接、年级和主题，以及适用时的题目编号。说明您预期的结果和实际发生的情况，并告知使用的设备、浏览器或应用。",
      ],
      items: [
        "如果有助于说明问题，请附上截图。",
        "请确保截图中不包含密码或不必要的个人信息。",
      ],
    },
    {
      title: "常见问题",
      faqs: [
        {
          question: "NUMATIK 免费吗？",
          answer: "费用和可用范围可能因平台或功能而异。使用前请查看网站或 Google Play 上的最新说明；如有不清楚之处，请联系我们。",
        },
        {
          question: "我需要注册账户吗？",
          answer: "所需信息取决于具体功能。TKA 模拟考试需要使用 Google 登录并填写考生信息；提交数据前请阅读相应功能的提示。",
        },
        {
          question: "哪些设备可以使用？",
          answer: "NUMATIK 可通过 numatik.app 网站和 Google Play 上的 Android 应用使用。不同设备的显示和支持情况可能不同，请使用较新的浏览器或应用。",
        },
        {
          question: "如何报告错误题目？",
          answer: "请发送页面链接、主题、题目编号和您认为有误的内容；必要时附上截图，并说明使用的设备。",
        },
      ],
    },
    {
      title: "意见反馈",
      paragraphs: ["您也可以通过专门页面提交意见，或了解 NUMATIK 和隐私政策。"],
      links: [
        { title: "打开意见反馈", href: "/kritik-saran" },
        { title: "关于应用", href: "/tentang-aplikasi" },
        { title: "隐私政策", href: "/kebijakan-privasi" },
      ],
    },
  ],
};

const ru: T = {
  h1: "Контакты NUMATIK",
  intro:
    "Есть вопросы, предложения или вы заметили ошибку? Напишите нам и добавьте контекст, чтобы мы могли понять ситуацию и проверить сообщение. Мы стараемся отвечать в течение нескольких рабочих дней; проверка некоторых обращений может занять больше времени.",
  sections: [
    {
      title: "Электронная почта",
      paragraphs: ["Отправьте сообщение на адрес NUMATIK:"],
      links: [{ title: "numatik.app@gmail.com", href: "mailto:numatik.app@gmail.com" }],
    },
    {
      title: "Срок ответа",
      paragraphs: [
        "Мы стараемся отвечать в течение нескольких рабочих дней. Благодарим за терпение, если не можем ответить сразу.",
      ],
    },
    {
      title: "О чём можно написать",
      items: [
        "Предложения или запросы по учебным материалам по математике.",
        "Сообщения об ошибках в заданиях, ответах или разборах.",
        "Предложения и вопросы о сотрудничестве со школами и учителями.",
        "Вопросы или запросы о конфиденциальности.",
        "Запросы на удаление данных, связанных с использованием NUMATIK.",
      ],
    },
    {
      title: "Как составить понятное сообщение",
      paragraphs: [
        "Укажите название или ссылку на страницу, класс и тему, а также номер задания, если он есть. Опишите ожидаемый результат и то, что произошло, и назовите устройство и браузер или приложение.",
      ],
      items: [
        "Если это поможет показать проблему, приложите снимок экрана.",
        "Убедитесь, что на изображении нет паролей и лишних личных данных.",
      ],
    },
    {
      title: "Часто задаваемые вопросы",
      faqs: [
        {
          question: "NUMATIK бесплатен?",
          answer: "Стоимость и доступность могут различаться в зависимости от платформы или функции. Перед использованием проверьте актуальную информацию на сайте или в Google Play; если что-то непонятно, напишите нам.",
        },
        {
          question: "Нужно ли создавать аккаунт?",
          answer: "Требования к данным зависят от функции. Для пробного экзамена TKA требуется вход через Google и сведения об участнике; перед отправкой данных прочитайте уведомление функции.",
        },
        {
          question: "На каких устройствах можно пользоваться NUMATIK?",
          answer: "NUMATIK доступен на сайте numatik.app и в приложении Android из Google Play. Отображение и поддержка могут различаться; используйте обновлённый браузер или приложение.",
        },
        {
          question: "Как сообщить об ошибке в задании?",
          answer: "Отправьте ссылку на страницу, тему, номер задания и описание ошибки. При необходимости приложите снимок экрана и укажите устройство.",
        },
      ],
    },
    {
      title: "Отзывы и предложения",
      paragraphs: ["Также можно оставить отзыв на специальной странице или узнать больше о NUMATIK и политике конфиденциальности."],
      links: [
        { title: "Открыть страницу отзывов", href: "/kritik-saran" },
        { title: "О приложении", href: "/tentang-aplikasi" },
        { title: "Политика конфиденциальности", href: "/kebijakan-privasi" },
      ],
    },
  ],
};

export const contactPageTranslations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;
