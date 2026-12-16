// Display heading in the Teddy style. Words in [square brackets] are shown in the accent colour
// (no background box). tone "maroon" = maroon words, "cream" = cream words (for dark backgrounds).
type Tone = "maroon" | "cream";

const toneClass: Record<Tone, string> = {
  maroon: "text-primary",
  cream: "text-secondary",
};

export function renderMarked(text: string, tone: Tone = "maroon") {
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <span key={i} className={toneClass[tone]}>
        {part.slice(1, -1)}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export default function Heading({
  text,
  as: Tag = "h2",
  tone = "maroon",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  tone?: Tone;
  className?: string;
}) {
  return <Tag className={`display ${className}`}>{renderMarked(text, tone)}</Tag>;
}
