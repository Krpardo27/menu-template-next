"use client";

import { useState } from "react";
import MotionHeading from "@/src/components/ui/typography/MotionHeading";
import { motion } from "framer-motion";
import Image from "next/image";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

export default function FoodCategory() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const headerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.15,
      },
    },
  };

  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.45,
      },
    },
  };

  const images = [
    "/images/categories/category-1.png",
    "/images/categories/category-2.png",
    "/images/categories/category-3.png",
    "/images/categories/category-4.png",
  ];

  return (
    <section className="py-8 lg:py-24 p-4">
      {/* TEXT */}
      <motion.div
        className="flex flex-col gap-5 text-white mb-12 text-center items-center"
        variants={headerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <MotionHeading
          level={1}
          className="italic text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
        >
          Categoría de Platos
        </MotionHeading>

        <MotionHeading
          level={2}
          className="font-bold text-[20px] lg:text-[56px] leading-tight"
        >
          <span className="text-primary">Eli</span>ge tu plato
        </MotionHeading>
      </motion.div>

      {/* GRID */}
      <motion.div
        className="max-w-6xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {images.map((src, i) => (
          <motion.div
            key={i}
            className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
          >
            <Image
              src={src}
              alt={`Categoría ${i}`}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition" />

            {/* label opcional */}
            <div className="absolute bottom-4 left-4 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition">
              Ver categoría
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* LIGHTBOX */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={images.map((src) => ({ src }))}
        plugins={[Zoom]}
        zoom={{
          maxZoomPixelRatio: 3,
          zoomInMultiplier: 2,
          doubleTapDelay: 300,
        }}
      />
    </section>
  );
}