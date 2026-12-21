import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import homeContent from "@/data/seoContent.json";

const MateriHubPage = () => {
  const { jenjang } = useParams();
  const hub = homeContent.materiHubs.find((item) => item.route === `/materi/${jenjang}`);

  useEffect(() => {
    if (!hub) return;
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = hub.title;
    description?.setAttribute("content", hub.description);
    return () => {
      document.title = previousTitle;
      if (previousDescription !== undefined) description?.setAttribute("content", previousDescription);
    };
  }, [hub]);

  if (!hub) return <main className="seo-static-page"><h1>Jenjang tidak ditemukan</h1><Link to="/">Kembali ke beranda</Link></main>;

  return (
    <main className="seo-static-page">
      <Link to="/" className="seo-back-link">← Beranda NUMATIK</Link>
      <h1>{hub.h1}</h1>
      <p className="seo-static-lead">{hub.intro}</p>
      {hub.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
      <section>
        <h2>Jelajahi fitur terkait</h2>
        <ul>{hub.links.map((link) => <li key={link.href}><Link to={link.href}>{link.title}</Link></li>)}</ul>
      </section>
    </main>
  );
};

export default MateriHubPage;
