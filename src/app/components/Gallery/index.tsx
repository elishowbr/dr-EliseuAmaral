import Image from "next/image";
import { type UIEvent, useRef, useState } from "react";
import { useReveal } from "@/app/lib/motion";
import { defaultTheme } from "@/app/styles/theme/default";
import { Tiles } from "../Tiles";
import { Veil, lift } from "../Veil";
import { GalleryFrame } from "./styles";

const { color, wall } = defaultTheme;

const SIZES = "(min-width: 768px) 480px, 100vw";

// Uma ou duas fotos por quadro. Para incluir fotos novas, basta acrescentar um quadro aqui.
const slides = [
  {
    caption: "No consultório, durante um atendimento.",
    photos: [
      { src: "/images/imgProfile.jpeg", width: 960, height: 1280, alt: "Dr. Eliseu Amaral, de máscara e lupa, atendendo uma paciente" },
    ],
  },
  {
    caption: "Em cirurgia, e a sala onde atendo.",
    photos: [
      { src: "/images/Cirurgia.jpg", width: 600, height: 300, alt: "Dr. Eliseu Amaral durante uma cirurgia no consultório" },
      { src: "/images/saiba-mais.jpg", width: 600, height: 300, alt: "Sala de atendimento, com a cadeira, os equipamentos e a parede de pastilhas azuis" },
    ],
  },
];

const ARROW = ["..#", ".#.", "#..", ".#.", "..#"];
const ARROW_BACK = ARROW.map((row) => Array.from(row).reverse().join(""));

function Arrow({ rows }: { rows: readonly string[] }) {
  return (
    <svg viewBox="0 0 30 50" width={20} height={33} aria-hidden="true">
      <Tiles rows={rows} colors={{ "#": color.cobalt }} gap={1.4} />
    </svg>
  );
}

/** A primeira foto surge da parede de pastilhas. */
function revealPhoto(photos: HTMLElement) {
  const veil = photos.querySelector<SVGSVGElement>(".veil");
  return veil ? lift(veil, { delay: 60 }) : [];
}

export function Gallery() {
  const frame = useReveal<HTMLDivElement>("figure:first-child .photos", revealPhoto);
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const { scrollLeft, clientWidth } = event.currentTarget;
    setCurrent(Math.round(scrollLeft / clientWidth));
  };

  const move = (step: number) => {
    const element = track.current;
    if (!element) return;

    const next = (current + step + slides.length) % slides.length;
    const slide = element.children[next] as HTMLElement;
    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: slide.offsetLeft - element.offsetLeft, behavior: isCalm ? "auto" : "smooth" });
  };

  return (
    <GalleryFrame ref={frame}>
      <div
        ref={track}
        className="track"
        role="region"
        aria-label="Fotos do Dr. Eliseu e do consultório"
        tabIndex={0}
        onScroll={handleScroll}
      >
        {slides.map((slide, index) => (
          <figure key={slide.caption}>
            <div className="photos">
              {slide.photos.map((photo) => (
                <Image key={photo.src} {...photo} alt={photo.alt} sizes={SIZES} />
              ))}
              {index === 0 && <Veil columns={8} rows={10} colors={wall} />}
            </div>
            <figcaption>{slide.caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="controls">
        <button type="button" aria-label="Foto anterior" onClick={() => move(-1)}>
          <Arrow rows={ARROW} />
        </button>
        <div aria-live="polite">
          <span className="marks" role="img" aria-label={`Foto ${current + 1} de ${slides.length}`}>
            {slides.map((slide, index) => (
              <span key={slide.caption} className={index === current ? "current" : undefined} />
            ))}
          </span>
        </div>
        <button type="button" aria-label="Próxima foto" onClick={() => move(1)}>
          <Arrow rows={ARROW_BACK} />
        </button>
      </div>
    </GalleryFrame>
  );
}
