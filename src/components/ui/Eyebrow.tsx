// Small line above a heading, with an optional icon slot.
// Use this for every eyebrow on the site so they all match: 13px, medium weight, sentence case.
export default function Eyebrow({
  children,
  icon,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p className={`flex items-center gap-2 text-[13px] font-medium ${light ? "text-secondary" : "text-black"} ${className}`}>
      {icon}
      {children}
    </p>
  );
}
