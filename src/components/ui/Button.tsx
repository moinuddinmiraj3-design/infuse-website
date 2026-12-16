import Link from "next/link";

type Variant = "primary" | "secondary" | "outline" | "outline-light";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-secondary hover:bg-primary-dark",
  secondary: "bg-secondary text-primary hover:bg-sand",
  outline: "border border-primary text-primary hover:bg-primary hover:text-secondary",
  "outline-light": "border border-secondary/70 text-secondary hover:bg-secondary hover:text-primary",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-[15px]",
};

export const buttonClass = (variant: Variant = "primary", size: Size = "md", className = "") =>
  `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variants[variant]} ${sizes[size]} ${className}`;

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}
