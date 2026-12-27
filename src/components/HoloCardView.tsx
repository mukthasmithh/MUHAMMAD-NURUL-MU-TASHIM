import { useEffect, useRef } from "react";
import { HoloCard } from "../lib/holo-card/engine";
import { composeCard, prepareFonts } from "../lib/holo-card/compose";
import { shapeOf, type HoloSettings, type HoloText } from "../data/holo-card-presets";

// Exact settings from the reference holographic foil card.
const SETTINGS: HoloSettings = {
  template: "fullart",
  art: "fox",
  foil: "cosmos",
  foilGain: 1.15,
  foilScale: 1,
  hue: 0,
  chroma: 1,
  sparkle: 1,
  artFoil: 1,
  frameFoil: 1,
  foilTint: "#ffffff",
  glare: 1,
  softness: 0.5,
  ambient: 0.9,
  bloom: 0.7,
  lightColor: "#ffffff",
  tilt: 22,
  bounce: 0.55,
  sway: 0.6,
  gyro: true,
  stock: "#05060f",
  ink: "#eaf0ff",
  edge: "#141735",
  finish: "foil",
  radius: 0.042,
  thickness: 0.016,
  relief: 1,
  artZoom: 1,
  artX: 0,
  artY: 0,
  background: "#05050b",
  glowColor: "#4d6bff",
  glow: 0.8,
};

const DEFAULT_TEXT: HoloText = {
  eyebrow: "Survey 09",
  title: "Deep Field",
  subtitle: "Thirteen billion years, one exposure.",
  number: "No. 0009",
};

interface HoloCardViewProps {
  portraitSrc?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  number?: string;
  className?: string;
  ariaLabel?: string;
}

const isCrossOriginHttpUrl = (src: string): boolean => {
  if (!/^https?:\/\//i.test(src)) return false;
  try {
    return new URL(src).origin !== window.location.origin;
  } catch {
    return false;
  }
};

const loadPortraitImage = (src?: string): Promise<HTMLImageElement | null> => {
  if (!src) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    if (isCrossOriginHttpUrl(src)) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => resolve(img.naturalWidth > 0 ? img : null);
    img.onerror = () => resolve(null);
    img.src = src;
  });
};

/** Interactive raw-WebGL2 holographic foil card filling its parent container. */
export default function HoloCardView({
  portraitSrc,
  eyebrow = DEFAULT_TEXT.eyebrow,
  title = DEFAULT_TEXT.title,
  subtitle = DEFAULT_TEXT.subtitle,
  number = DEFAULT_TEXT.number,
  className = "",
  ariaLabel,
}: HoloCardViewProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HoloCard | null>(null);
  const fontsReadyRef = useRef<Promise<void> | null>(null);
  const hasPrintedRef = useRef(false);

  // Mount WebGL2 engine once per component lifecycle (StrictMode-safe).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    hasPrintedRef.current = false;

    // Fonts: the General Sans <link> is in <head>; name the family, then wait.
    document.body.style.setProperty("--font-general", '"General Sans"');
    fontsReadyRef.current = prepareFonts();

    const canvas = document.createElement("canvas");
    canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab";
    stage.appendChild(canvas);
    try {
      cardRef.current = new HoloCard(stage, canvas, SETTINGS);
    } catch {
      canvas.remove();
      cardRef.current = null;
      stage.textContent = "This card needs WebGL2.";
      return;
    }

    return () => {
      cardRef.current?.dispose();
      cardRef.current = null;
      canvas.remove();
      hasPrintedRef.current = false;
    };
  }, []);

  // Compose & print card sheets on mount and whenever profile photo or text changes.
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    let cancelled = false;
    const text: HoloText = { eyebrow, title, subtitle, number };

    void (async () => {
      await (fontsReadyRef.current ?? prepareFonts());
      const img = await loadPortraitImage(portraitSrc);
      if (cancelled || cardRef.current !== card) return;
      const shape = shapeOf(SETTINGS.template, SETTINGS.radius, SETTINGS.thickness);
      let sheets;
      try {
        sheets = composeCard({ settings: SETTINGS, text, upload: img }, shape);
      } catch {
        sheets = composeCard({ settings: SETTINGS, text, upload: null }, shape);
      }
      card.setSheets(sheets, {
        settings: SETTINGS,
        fade: hasPrintedRef.current ? 0.25 : 0,
      });
      hasPrintedRef.current = true;
    })().catch((error: unknown) => console.error("Holo card:", error));

    return () => {
      cancelled = true;
    };
  }, [portraitSrc, eyebrow, title, subtitle, number]);

  return (
    <div
      ref={stageRef}
      role="img"
      aria-label={ariaLabel ?? `Kartu profil holografik ${title}`}
      className={`holo-stage ${className}`}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: SETTINGS.background,
      }}
    />
  );
}
