import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import seoContent from "@/data/seoContent.json";

const availableFeatureImages = new Set(__FEATURE_IMAGE_PATHS__);

const FiturShowcasePage = () => {
  const { slug } = useParams();
  const feature = seoContent.features.find((item) => item.slug === slug);
  const page = slug ? feature : seoContent.featureIndex;

  useEffect(() => {
    if (!page) return;
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = page.title;
    description?.setAttribute("content", page.description);
    return () => {
      document.title = previousTitle;
      if (previousDescription !== undefined) description?.setAttribute("content", previousDescription);
    };
  }, [page]);

  if (!page) {
    return (
      <main className="seo-static-page">
        <h1>Fitur tidak ditemukan</h1>
        <Link to="/fitur">Jelajahi semua fitur</Link>
      </main>
    );
  }

  if (!slug) {
    return (
      <main className="seo-static-page">
        <Link to="/" className="seo-back-link">← Beranda NUMATIK</Link>
        <h1>{seoContent.featureIndex.h1}</h1>
        <p className="seo-static-lead">{seoContent.featureIndex.intro}</p>
        {seoContent.featureIndex.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <section>
          <h2>Jelajahi halaman fitur</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {seoContent.features.map((item) => (
              <article key={item.slug} className="rounded-xl border border-border bg-card/70 p-5">
                <h3><Link to={item.route}>{item.title}</Link></h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    );
  }

  if (!feature) {
    return (
      <main className="seo-static-page">
        <h1>Fitur tidak ditemukan</h1>
        <Link to="/fitur">Jelajahi semua fitur</Link>
      </main>
    );
  }

  return (
    <main className="seo-static-page">
      <Link to="/fitur" className="seo-back-link">← Semua fitur</Link>
      <h1>{feature.h1}</h1>
      <p className="seo-static-lead">{feature.intro}</p>
      {feature.images.filter((image) => availableFeatureImages.has(image.src)).map((image) => (
        <figure key={image.src} className="my-6 overflow-hidden rounded-xl border border-border bg-card/70">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
          <figcaption className="px-4 py-3 text-sm text-muted-foreground">{image.caption}</figcaption>
        </figure>
      ))}
      <section>
        <h2>Konsep dan manfaat</h2>
        <ul>{feature.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section>
        <h2>Cara menggunakan</h2>
        <ol>{feature.steps.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>
      <section>
        <h2>Contoh dan langkah</h2>
        <p>{feature.example.prompt}</p>
        <ol>{feature.example.steps.map((item) => <li key={item}>{item}</li>)}</ol>
        <p>{feature.example.result}</p>
      </section>
      <section>
        <h2>Tips belajar</h2>
        <ul>{feature.tips.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section>
        <h2>Kesalahan yang perlu dihindari</h2>
        <ul>{feature.commonMistakes.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section>
        <h2>Coba fitur terkait</h2>
        <p><Link to={feature.primaryLink.href}>{feature.primaryLink.title}</Link></p>
        <ul>
          {feature.relatedLinks.map((item) => (
            <li key={item.href}>
              <Link to={item.href}>{item.title}</Link> — {item.description}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default FiturShowcasePage;
