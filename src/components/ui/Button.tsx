import Link from "next/link";

type Variant = "primary" | "cream" | "outline";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-secondary hover:bg-primary-dark",
  cream: "bg-secondary text-primary hover:bg-white",
  outline: "border border-black/80 text-black hover:bg-black hover:text-cream-light",
};

export const buttonClass = (variant: Variant = "primary", className = "") =>
  `inline-flex h-12 items-center justify-center rounded-full px-7 font-heading text-base font-medium tracking-[-0.04em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variants[variant]} ${className}`;

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
