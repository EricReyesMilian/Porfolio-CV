import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Shot } from "./data/content";
import { useI18n } from "./i18n";

/** Segundos que permanece cada foto. Los videos se reproducen completos. */
const PHOTO_SECONDS = 3;

export function Slideshow({ shots, title }: { shots: Shot[]; title: string }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const touchStart = useRef<number | null>(null);

  const running = inView && !paused;
  const current = shots[index];
  const go = (next: number) => setIndex((next + shots.length) % shots.length);

  // Solo avanza cuando el carrusel está a la vista
  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (i !== index) {
        video.pause();
        video.currentTime = 0;
      } else if (running) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [index, running]);

  return (
    <div
      className="slideshow"
      ref={root}
      role="group"
      aria-roledescription={t("carrusel")}
      aria-label={`${t("Capturas de")} ${title}`}
      onPointerDown={(event) => {
        touchStart.current =
          event.pointerType === "touch" ? event.clientX : null;
      }}
      onPointerUp={(event) => {
        if (touchStart.current === null) return;
        const delta = event.clientX - touchStart.current;
        if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
        touchStart.current = null;
      }}
    >
      {shots.map((shot, i) => {
        const className = `slideshow__slide ${i === index ? "slideshow__slide--active" : ""}`;
        return shot.video ? (
          <video
            key={shot.src}
            ref={(element) => {
              videos.current[i] = element;
            }}
            className={className}
            src={shot.src}
            poster={shot.video.poster}
            aria-label={shot.alt}
            aria-hidden={i !== index}
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            key={shot.src}
            className={className}
            src={shot.src}
            alt={shot.alt ?? shot.label}
            aria-hidden={i !== index}
            loading="lazy"
          />
        );
      })}

      <div className="slideshow__bar">
        <div className="slideshow__caption">
          <span key={index}>{current.label}</span>
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={t(paused ? "Reanudar carrusel" : "Pausar carrusel")}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
        <div className="slideshow__steps">
          {shots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              className={
                i < index
                  ? "slideshow__step slideshow__step--done"
                  : "slideshow__step"
              }
              onClick={() => go(i)}
              aria-label={`${t("Ver")} ${shot.label}`}
              aria-current={i === index}
            >
              <span>
                {i === index && (
                  <i
                    key={index}
                    className="slideshow__fill"
                    style={{
                      animationDuration: `${shot.video?.seconds ?? PHOTO_SECONDS}s`,
                      animationPlayState: running ? "running" : "paused",
                    }}
                    onAnimationEnd={() => go(index + 1)}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
