import clsx from "clsx";
import React from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

type Props = {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: Props) {
  const base =
    "inline-flex cursor-pointer items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none";

  const variants: Record<Variant, string> = {
    primary:
      "bg-primary text-white hover:bg-primary-400 active:scale-95",
    outline:
      "border border-primary text-white hover:bg-white/10 active:scale-95",
    ghost:
      "text-white hover:bg-white/10 active:scale-95",
  };

  const sizes: Record<Size, string> = {
    sm: "px-4 py-1 text-sm",
    md: "px-6 py-2 text-sm",
    lg: "px-8 py-3 text-lg",
  };

  // 👇 clave: usar ElementType bien tipado
  const Comp: React.ElementType = "button";

  return (
    <Comp
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Comp>
  );
}