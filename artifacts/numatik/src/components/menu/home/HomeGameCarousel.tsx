import { useCallback, useId, useRef } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import { useTranslation } from "react-i18next";
import HomePreview from "./HomePreview";
import type { HomeGameItem } from "./homeTypes";

interface HomeGameCarouselProps {
  games: HomeGameItem[];
  isIndonesian: boolean;
}

const HOME_CAROUSEL_GAMES: Array<Omit<HomeGameItem, "level"> & { image: string; category: "3D" | "2D" }> = [
  { title: "Numatik City Rider", href: "/ruang-untuk-guru/numatik-game/city-ride", description: "Jelajahi kota 3D dengan motor, temukan lima peti, dan jawab tantangan matematika.", image: "numatik-ride", category: "3D" },
  { title: "Numatik World", href: "/smp/numatik-gamez/umum/numatik-world", description: "Jelajahi pulau 3D, lompat, kumpulkan kristal, dan jawab soal matematika.", image: "numatik-world", category: "3D" },
  { title: "Numatik Strike", href: "/smp/numatik-gamez/umum/numatik-strike", description: "Masuki arena 3D, bidik target dengan tepat, dan jawab soal matematika.", image: "numatik-strike", category: "3D" },
  { title: "Pesawat Tembak Meteor", href: "/lkpd/bilangan-bulat/pesawat-tembak-meteor", description: "Terbangkan pesawat, tembak meteor, dan jawab soal matematika.", image: "pesawat-tembak-meteor", category: "2D" },
  { title: "Galaksi Tempur", href: "/smp/numatik-gamez/umum/asteroid-blaster", description: "Tembak pesawat musuh dan jawab pertanyaan matematika.", image: "galaksi-tempur", category: "2D" },
  { title: "Flappy Rocket", href: "/smp/numatik-gamez/umum/flappy-rocket", description: "Terbangkan roket melewati gerbang neon dan jawab soal bonus.", image: "flappy-rocket", category: "2D" },
  { title: "Shot Tank", href: "/smp/numatik-gamez/umum/tembak-tank", description: "Arahkan meriam dan hancurkan target dengan jawaban matematika.", image: "shot-tank", category: "2D" },
  { title: "Space Impact Math", href: "/smp/numatik-gamez/umum/space-impact", description: "Tembak pesawat musuh berlabel jawaban benar dan kumpulkan power-up.", image: "space-impact", category: "2D" },
  { title: "Turtle Run Math", href: "/smp/numatik-gamez/umum/dino-run", description: "Loncat dan tiarap menghindari rintangan, lalu jawab soal untuk bonus skor.", image: "turtle-run", category: "2D" },
  { title: "Tetris Numatik", href: "/smp/numatik-gamez/umum/tetris", description: "Susun blok warna-warni, kumpulkan skor tertinggi, dan naiki level.", image: "tetris", category: "2D" },
  { title: "Meteor Pantul Numatik", href: "/numatik-gamez/bilangan-bulat/penjumlahan/meteor-pantul", description: "Pantulkan meteor dengan pesawatmu dan hancurkan kristal asteroid.", image: "meteor-pantul", category: "2D" },
  { title: "Zum Math", href: "/numatik-gamez/umum/zuma-math", description: "Tembak bola warna untuk membuat kluster dan jawab soal matematika.", image: "zum-math", category: "2D" },
  { title: "Spider Math", href: "/numatik-gamez/umum/pacman-math", description: "Jelajahi labirin, ambil jawaban benar, dan hindari hantu.", image: "spider-math", category: "2D" },
];

const HomeGameCarousel = ({ games: _games }: HomeGameCarouselProps) => {
  const { t } = useTranslation();
  const idPrefix = useId().replaceAll(":", "");
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ pointerId: -1, startX: 0, startScrollLeft: 0, moved: false });
  const suppressClickRef = useRef(false);
  const suppressClickTimerRef = useRef<number | undefined>(undefined);

  const scrollByCards = useCallback((direction: number) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".wh-game-card");
    if (!track || !card) return;
    track.scrollBy({
      left: direction * (card.offsetWidth + 18) * 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, []);

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCards(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    const track = event.currentTarget;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
    track.setPointerCapture(event.pointerId);
    track.classList.add("is-dragging");
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;
    const distance = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(distance) > 4) drag.moved = true;
    if (!drag.moved) return;
    event.preventDefault();
    event.currentTarget.scrollLeft = drag.startScrollLeft - distance;
  };

  const finishPointerDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    event.currentTarget.classList.remove("is-dragging");
    dragRef.current.pointerId = -1;
    if (drag.moved) {
      suppressClickRef.current = true;
      window.clearTimeout(suppressClickTimerRef.current);
      suppressClickTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 300);
    }
  };

  const imageSrc = (game: (typeof HOME_CAROUSEL_GAMES)[number]) => {
    if (game.image === "numatik-ride") return "/home/game-numatik-ride.png";
    if (game.image === "numatik-world") return "/home/game-numatik-world.png";
    if (game.image === "numatik-strike") return "/home/game-numatik-strike.png";
    return `/home/card-${game.image}.png`;
  };

  return (
    <section className="wh-band wh-game-carousel-band" aria-labelledby="wh-game-heading">
      <div className="wh-container">
        <header className="wh-center wh-game-carousel-heading">
          <p className="wh-eyebrow">{t("menu.webHome.games.eyebrow")}</p>
          <h2 id="wh-game-heading" className="wh-title">{t("menu.webHome.games.title")}</h2>
          <p className="wh-lead">{t("menu.webHome.games.description")}</p>
        </header>
        <div className="wh-carousel">
          <button className="wh-carousel-arrow wh-carousel-arrow--previous" type="button" aria-label={t("menu.webHome.games.previous")} onClick={() => scrollByCards(-1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <div
            ref={trackRef}
            id={`${idPrefix}-track`}
            className="wh-game-track"
            role="region"
            aria-label={t("menu.webHome.games.title")}
            tabIndex={0}
            onKeyDown={handleTrackKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={finishPointerDrag}
            onClickCapture={(event) => {
              if (!suppressClickRef.current) return;
              event.preventDefault();
              event.stopPropagation();
              suppressClickRef.current = false;
            }}
            onDragStart={(event) => event.preventDefault()}
          >
            {HOME_CAROUSEL_GAMES.map((game, index) => (
              <a
                className="wh-game-card"
                key={game.href ?? game.title}
                href={game.href}
              >
                <HomePreview title={game.title} variant="game" image={imageSrc(game)} gameIndex={index} />
                <h3>{game.title}</h3>
                <p>{game.description}</p>
                <span className="wh-game-category">{game.category === "3D" ? t("menu.webHome.games.game3dTitle") : t("menu.webHome.games.game2dLabel")}</span>
              </a>
            ))}
          </div>
          <button className="wh-carousel-arrow wh-carousel-arrow--next" type="button" aria-label={t("menu.webHome.games.next")} onClick={() => scrollByCards(1)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeGameCarousel;
