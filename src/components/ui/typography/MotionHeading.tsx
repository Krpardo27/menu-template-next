"use client";

import clsx from "clsx";
import { motion, type MotionProps } from "framer-motion";
import React from "react";

type Props = {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  motionProps?: MotionProps;
};

const defaultHeadingVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const motionTagMap = {
  1: motion.h1,
  2: motion.h2,
  3: motion.h3,
  4: motion.h4,
  5: motion.h5,
  6: motion.h6,
};

export default function MotionHeading({
  children,
  level = 1,
  className,
  motionProps,
}: Props) {
  const MotionTag = motionTagMap[level];
  const mergedMotionProps: MotionProps = {
    variants: defaultHeadingVariants,
    ...motionProps,
  };

  const sizeMap: Record<1 | 2 | 3 | 4 | 5 | 6, string> = {
    1: "text-[#FF9F0D]",
    2: "text-3xl md:text-7xl",
    3: "text-lg md:text-xl",
    4: "text-base",
    5: "text-sm",
    6: "text-xs",
  };

  return (
    <MotionTag
      {...mergedMotionProps}
      className={clsx("tracking-tight", sizeMap[level], className)}
    >
      {children}
    </MotionTag>
  );
}