"use client";

import { useState } from "react";
import MotionHeading from "@/src/components/ui/typography/MotionHeading";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

export default function About() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const images = [
    "/images/about/about-1.png", // principal
    "/images/about/about-2.png",
    "/images/about/about-3.png",
  ];

  return (
    <section id="about" className="py-16 lg:py-24 p-4">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* TEXT */}
        <motion.div
          className="flex flex-col gap-5 text-white"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <MotionHeading
            level={1}
            className="italic text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
          >
            Sobre nosotros
          </MotionHeading>

          <MotionHeading
            level={2}
            className="font-bold text-[20px] lg:text-[56px] leading-tight"
          >
            <span className="text-primary">Cre</span>amos los mejores <br />
            productos gastronómicos
          </MotionHeading>

          <motion.p className="opacity-80 max-w-md" variants={itemVariants}>
            Experimenta la combinación perfecta de rapidez y calidad con
            nuestra experiencia gastronómica premium.
          </motion.p>

          <motion.ul className="space-y-2 text-sm opacity-90" variants={itemVariants}>
            <li>✔ Ingredientes de alta calidad</li>
            <li>✔ Preparación rápida</li>
            <li>✔ Sabor único</li>
          </motion.ul>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/menu"
              className="mt-4 text-white bg-primary px-6 py-2 rounded-full w-max hover:bg-primary-dark transition"
            >
              Leer más
            </Link>
          </motion.div>
        </motion.div>

        {/* GALERÍA PREMIUM */}
        <div className="flex flex-col gap-4">
          {/* IMAGEN PRINCIPAL */}
          <div
            className="relative w-full aspect-4/3 overflow-hidden rounded-2xl cursor-pointer group"
            onClick={() => {
              setIndex(0);
              setOpen(true);
            }}
          >
            <Image
              src={images[0]}
              alt="Imagen principal sobre nosotros"
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              priority
            />

            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition" />
          </div>

          {/* IMÁGENES PEQUEÑAS */}
          <div className="grid grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="relative aspect-4/3 overflow-hidden rounded-xl cursor-pointer group"
                onClick={() => {
                  setIndex(i);
                  setOpen(true);
                }}
              >
                <Image
                  src={images[i]}
                  alt={`Imagen sobre nosotros ${i}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition" />
              </div>
            ))}
          </div>
        </div>
      </div>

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
