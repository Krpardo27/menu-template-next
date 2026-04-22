"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import MotionHeading from "@/src/components/ui/typography/MotionHeading";
import Image from "next/image";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

export default function Experience() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const ref = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const [count, setCount] = useState(0);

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

  const galleryVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let start = 0;
          const end = 30;
          const duration = 3000;
          const increment = end / (duration / 16);

          const timer = setInterval(() => {
            start += increment;

            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      {
        threshold: 0.4, // 👈 empieza cuando 40% es visible
      },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [hasAnimated]);

  const images = [
    "/images/experience/choose-1.png",
    "/images/experience/choose-2.png",
    "/images/experience/choose-3.png",
    "/images/experience/choose-4.png",
    "/images/experience/choose-5.png",
    "/images/experience/choose-6.png",
  ];

  return (
    <section className="py-16 lg:py-24 p-4 flex-col">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 ">
        <motion.div
          className="grid grid-cols-2 gap-4 order-2 lg:order-1"
          variants={galleryVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {/* GRANDES */}
          <motion.div
            onClick={() => {
              setIndex(0);
              setOpen(true);
            }}
            className="relative rounded-2xl overflow-hidden cursor-pointer"
            variants={itemVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Image
              src="/images/experience/choose-1.png"
              alt=""
              width={400}
              height={500}
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </motion.div>

          <motion.div
            onClick={() => {
              setIndex(1);
              setOpen(true);
            }}
            className="relative rounded-2xl overflow-hidden lg:aspect-square"
            variants={itemVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Image
              src="/images/experience/choose-2.png"
              alt=""
              width={400}
              height={500}
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </motion.div>

          <motion.div className="grid grid-cols-3 gap-4 col-span-2" variants={itemVariants}>
            {/* IZQUIERDA (grandes) */}
            <div className="col-span-2 flex gap-4">
              <motion.div
                onClick={() => {
                  setIndex(3);
                  setOpen(true);
                }}
                className="relative w-[60%] rounded-xl overflow-hidden"
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Image
                  src="/images/experience/choose-3.png"
                  alt=""
                  width={600}
                  height={600}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </motion.div>

              <motion.div
                onClick={() => {
                  setIndex(4);
                  setOpen(true);
                }}
                className="relative w-[40%] rounded-xl overflow-hidden"
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Image
                  src="/images/experience/choose-4.png"
                  alt=""
                  width={200}
                  height={100}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            </div>

            {/* DERECHA (pequeñas) */}
            <div className="flex flex-col">
              <motion.div
                onClick={() => {
                  setIndex(5);
                  setOpen(true);
                }}
                className="relative rounded-xl overflow-hidden scale-90"
                whileHover={{ y: -6, scale: 0.96 }}
                whileTap={{ scale: 0.9 }}
              >
                <Image
                  src="/images/experience/choose-5.png"
                  alt=""
                  width={200}
                  height={100}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          ref={ref}
          className="flex flex-col gap-6 text-white order-1 lg:order-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* TITLES */}
          <div className="flex flex-col gap-3">
            <MotionHeading
              level={1}
              className="italic text-[28px] md:text-[32px] opacity-80 font-(family-name:--font-great-vibes)"
            >
              ¿Por qué elegirnos?
            </MotionHeading>

            <MotionHeading
              level={2}
              className="font-bold text-[28px] md:text-[40px] lg:text-[56px] leading-tight"
            >
              <span className="text-primary">Ex</span>perimenta la mejor 
              calidad gastronómica
            </MotionHeading>
          </div>

          {/* DESCRIPTION */}
          <motion.p className="opacity-70 max-w-md leading-relaxed" variants={itemVariants}>
            Ofrecemos calidad, rapidez y una experiencia única en cada plato.
            Cada ingrediente está cuidadosamente seleccionado para entregarte lo
            mejor.
          </motion.p>

          {/* ICONS */}
          <motion.div className="flex gap-4 pt-2 justify-center lg:justify-start" variants={itemVariants}>
            {[
              { src: "/images/experience/Cookie.svg", label: "Comida fresca" },
              { src: "/images/experience/Hamburger.svg", label: "Entrega rápida" },
              { src: "/images/experience/Wine.svg", label: "Sabor premium" },
            ].map((item, i) => (
              <div
                key={i}
                className="
        flex flex-col items-center gap-2 
        transition-all duration-300
        hover:-translate-y-1
      "
              >
                <div
                  className="
          bg-primary/90 p-4 rounded-xl
          transition-all duration-300
          shadow-lg shadow-primary/20
          group-hover:scale-110 group
          group-hover:bg-primary
          group-hover:shadow-[0_0_20px_rgba(255,140,0,0.35)]
        "
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={40}
                    height={40}
                    className="
            transition-transform duration-500 ease-out
            group-hover:rotate-12
          "
                  />
                </div>

                <span
                  className="
          text-xs opacity-70
          transition-all duration-300
          group-hover:opacity-100
        "
                >
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* EXPERIENCE BLOCK */}
          <motion.div
            className="
          flex items-center gap-6 mt-4
          border-l-4 border-primary pl-4
        "
            variants={itemVariants}
          >
            <span className="text-4xl lg:text-5xl font-bold text-primary">
              {count}+
            </span>

            <div className="leading-tight">
              <h3 className="text-lg font-semibold">Años de experiencia</h3>
              <p className="text-sm opacity-60">
                Ofreciendo comida de calidad de forma constante
              </p>
            </div>
          </motion.div>
        </motion.div>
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
