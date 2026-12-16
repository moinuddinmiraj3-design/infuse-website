// Display heading in the Teddy style. Words in [square brackets] get a highlight box.
// tone "maroon" = maroon box with cream text, "cream" = cream box with maroon text.
type Tone = "maroon" | "cream";

const toneClass: Record<Tone, string> = {
  maroon: "bg-primary text-secondary",
  cream: "bg-secondary text-primary",
};

export function renderMarked(text: string, tone: Tone = "maroon") {
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <span key={i} className={`mark ${toneClass[tone]}`}>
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
