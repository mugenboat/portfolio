type Variant = "grass" | "bricks" | "coins" | "castle";

/** Repeating pixel-art strip used between page sections (optionally with the black cat on it). */
export default function PixelDivider({ variant, cat = false }: { variant: Variant; cat?: boolean }) {
  return (
    <div aria-hidden className={`pdiv pdiv-${variant} ${cat ? "relative" : ""}`}>
      {cat && <span className="pixel-cat" title="Meow!" />}
    </div>
  );
}
