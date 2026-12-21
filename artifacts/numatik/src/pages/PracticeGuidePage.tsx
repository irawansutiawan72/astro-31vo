import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import seoContent from "@/data/seoContent.json";

const PracticeGuidePage = () => {
  const { slug } = useParams();
  const guide = seoContent.practiceGuides.find((item) => item.slug === slug);
  const actionLabel = guide && "actionLabel" in guide ? guide.actionLabel : "Mulai berlatih";
  const actionHeading = guide && "actionHeading" in guide ? guide.actionHeading : "Mulai berlatih";

  useEffect(() => {
    if (!guide) return;
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    const previousOgUrl = ogUrl?.content;
    document.title = guide.title;
    description?.setAttribute("content", guide.description);
    ogUrl?.setAttribute("content", new URL(guide.route, `${seoContent.siteUrl}/`).toString());
    return () => {
      document.title = previousTitle;
      if (previousDescription !== undefined) description?.setAttribute("content", previousDescription);
      if (previousOgUrl !== undefined) ogUrl?.setAttribute("content", previousOgUrl);
    };
  }, [guide]);

  if (!guide) {
    return (
      <main className="seo-static-page">
        <h1>Panduan latihan tidak ditemukan</h1>
        <Link to="/materi/sma">Jelajahi materi</Link>
      </main>
    );
  }

  return (
    <main className="seo-static-page">
      <h1>{guide.h1}</h1>
      <p className="seo-static-lead">{guide.intro}</p>
      <section>
        <h2>Konsep dan manfaat</h2>
        <ul>{guide.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section>
        <h2>Cara menggunakan</h2>
        <ol>{guide.steps.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>
      <section>
        <h2>Contoh dan langkah</h2>
        <p>{guide.example.prompt}</p>
        <ol>{guide.example.steps.map((item) => <li key={item}>{item}</li>)}</ol>
        <p>{guide.example.result}</p>
      </section>
      <section>
        <h2>Tips belajar</h2>
        <ul>{guide.tips.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section>
        <h2>Kesalahan yang perlu dihindari</h2>
        <ul>{guide.commonMistakes.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section>
        <h2>Materi terkait</h2>
        <p><Link to={guide.primaryLink.href}>{guide.primaryLink.title}</Link></p>
        <ul>
          {guide.relatedLinks.map((item) => (
            <li key={item.href}>
              <Link to={item.href}>{item.title}</Link> — {item.description}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{actionHeading}</h2>
        <p><Link to={guide.practiceHref}>{actionLabel}</Link></p>
      </section>
    </main>
  );
};

export default PracticeGuidePage;
