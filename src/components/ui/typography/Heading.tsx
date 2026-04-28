import clsx from "clsx";
import React from "react";

type Props = {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
};

// Optimized: move outside component to avoid recreation
const sizeMap: Record<1 | 2 | 3 | 4 | 5 | 6, string> = {
  1: "text-[#FF9F0D]",
  2: "text-3xl md:text-7xl",
  3: "text-lg md:text-xl",
  4: "text-base",
  5: "text-sm",
  6: "text-xs",
};

export default function Heading({
  children,
  level = 1,
  className,
}: Props) {
  const Tag: React.ElementType = `h${level}`;

  const headingClassName = clsx(
    "tracking-tight",
    sizeMap[level],
    className
  );

  return (
    <Tag
      className={headingClassName}
    >
      {children}
    </Tag>
  );
}
