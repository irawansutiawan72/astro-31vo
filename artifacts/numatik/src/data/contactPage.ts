import type { Language } from "@/contexts/LanguageContext";

const id = {
  h1: "Kontak NUMATIK",
  intro:
    "Ada pertanyaan atau masukan tentang NUMATIK? Kami senang mendengarnya. Pilih cara yang paling nyaman untuk menghubungi kami.",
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
        "Pertanyaan tentang kerja sama dengan sekolah.",
        "Pertanyaan atau permintaan terkait privasi.",
      ],
    },
    {
      title: "Kritik dan Saran",
      paragraphs: [
        "Untuk membagikan masukan melalui halaman khusus, kunjungi halaman Kritik dan Saran.",
      ],
      links: [{ title: "Buka Kritik dan Saran", href: "/kritik-saran" }],
    },
  ],
};

type T = typeof id;

const en: T = {
  h1: "Contact NUMATIK",
  intro:
    "Do you have a question or feedback about NUMATIK? We would love to hear from you. Choose the most convenient way to get in touch.",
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
        "Questions about working with schools.",
        "Privacy questions or requests.",
      ],
    },
    {
      title: "Feedback",
      paragraphs: ["You can also share your thoughts on our dedicated feedback page."],
      links: [{ title: "Open Feedback", href: "/kritik-saran" }],
    },
  ],
};

const msMY: T = {
  h1: "Hubungi NUMATIK",
  intro:
    "Ada soalan atau maklum balas tentang NUMATIK? Kami sedia mendengarnya. Pilih cara yang paling sesuai untuk menghubungi kami.",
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
        "Pertanyaan tentang kerjasama dengan sekolah.",
        "Pertanyaan atau permintaan berkaitan privasi.",
      ],
    },
    {
      title: "Maklum Balas",
      paragraphs: ["Anda juga boleh berkongsi pandangan melalui halaman maklum balas khusus kami."],
      links: [{ title: "Buka Maklum Balas", href: "/kritik-saran" }],
    },
  ],
};

const ja: T = {
  h1: "NUMATIKへのお問い合わせ",
  intro:
    "NUMATIKについてのご質問やご意見をお聞かせください。ご都合のよい方法でお問い合わせいただけます。",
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
        "学校との連携に関するご質問",
        "プライバシーに関するご質問やご依頼",
      ],
    },
    {
      title: "ご意見・ご感想",
      paragraphs: ["専用ページからご意見やご感想をお送りいただくこともできます。"],
      links: [{ title: "ご意見・ご感想を送る", href: "/kritik-saran" }],
    },
  ],
};

const zhCN: T = {
  h1: "联系 NUMATIK",
  intro: "如果您对 NUMATIK 有疑问或建议，欢迎与我们联系。请选择方便的方式发送消息。",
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
        "与学校合作相关的问题。",
        "隐私相关问题或请求。",
      ],
    },
    {
      title: "意见反馈",
      paragraphs: ["您也可以通过专门的反馈页面分享意见。"],
      links: [{ title: "打开意见反馈", href: "/kritik-saran" }],
    },
  ],
};

const ru: T = {
  h1: "Контакты NUMATIK",
  intro:
    "Есть вопросы или предложения о NUMATIK? Мы будем рады их получить. Выберите удобный способ связаться с нами.",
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
        "Вопросы о сотрудничестве со школами.",
        "Вопросы или запросы о конфиденциальности.",
      ],
    },
    {
      title: "Отзывы и предложения",
      paragraphs: ["Также можно оставить отзыв на специальной странице."],
      links: [{ title: "Открыть страницу отзывов", href: "/kritik-saran" }],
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
