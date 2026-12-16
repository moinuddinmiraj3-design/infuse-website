export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  action?: React.ReactNode;
}) {
  const centered = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <p
            className={`mb-3 text-xs font-semibold uppercase tracking-[0.2em] ${light ? "text-secondary/70" : "text-primary-soft"}`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`text-[2rem] leading-[1.05] font-medium tracking-[-0.03em] sm:text-5xl ${light ? "text-secondary" : "text-primary"}`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-4 text-base leading-relaxed ${light ? "text-secondary/80" : "text-muted"}`}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
