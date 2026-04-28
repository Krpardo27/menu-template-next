"use client";

import Heading from "@/src/components/ui/typography/Heading";
import { motion } from "framer-motion";
import type { MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const scrollToOurMenu = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    const section = document.getElementById("our-menu");
    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.2,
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

  return (
    <section
      id="menu"
      className="
        relative min-h-screen flex items-center justify-center w-full pt-44 md:pt-36"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero/hero-home.png"
          alt="Hero background"
          fill
          sizes="100vw"
          className="object-cover"
          priority={false}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl relative z-10 w-full mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center pb-8 md:pb-0 mt-8">
        {/* TEXT */}
        <div
          className="flex flex-col gap-4 text-white p-4 sm:p-5 max-w-xl mx-auto md:mx-0 items-center md:items-start text-center md:text-left"
        >
          <Heading
            level={1}
            className="italic tracking-wide text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
          >
            ¡Es rápido y delicioso!
          </Heading>

          <Heading
            level={2}
            className="font-(family-name:--font-inter) font-bold text-[34px] sm:text-[44px] lg:text-[60px] leading-[1.08] max-w-[16ch]"
          >
            <span className="text-primary">El</span> arte de la calidad <br />
            en comida rápida
          </Heading>

          <motion.span className="text-sm sm:text-base opacity-90 max-w-[34ch]" variants={itemVariants}>
            Experimenta la combinación perfecta de rapidez y calidad con nuestro menú.
          </motion.span>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="self-center md:self-start">
            <Link
              href="#our-menu"
              onClick={scrollToOurMenu}
              className="
                text-white bg-primary px-6 py-2 rounded-4xl w-full sm:w-max text-center
                font-medium transition-colors duration-300
                hover:bg-primary-dark
              "
            >
              Explora nuestro menú
            </Link>
          </motion.div>
        </div>

        {/* IMAGE */}
        <div className="flex justify-center relative">
          {/* ICONOS CLICKABLES */}
          <motion.div
            className="hidden md:flex z-20 pointer-events-auto absolute inset-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            {/* ITEM 1 */}
            <motion.button
              className="
      absolute
      top-0 left-15
      md:top-[12%] md:left-[2%] lg:left-[8%]
      group
    "
              onClick={() => console.log("categoria 1")}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src="/images/hero/thm-hero-0.svg"
                alt="Categoria 1"
                width={80}
                height={80}
                sizes="80px"
                className="
        w-14 md:w-16 lg:w-20 h-auto
        transition-transform duration-300
        group-hover:scale-110
      "
              />
            </motion.button>

            {/* ITEM 2 */}
            <motion.button
              className="
      absolute
      top-32 left-0
      md:top-[48%] md:-left-[8%] lg:-left-2
      group
    "
              onClick={() => console.log("categoria 2")}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src="/images/hero/thm-hero-2.png"
                alt="Categoria 2"
                width={80}
                height={80}
                sizes="80px"
                className="
        w-14 md:w-16 lg:w-20 h-auto
        transition-transform duration-300
        group-hover:scale-110
      "
              />
            </motion.button>

            {/* ITEM 3 */}
            <motion.button
              className="
      absolute
      bottom-2 left-16
      md:bottom-[3%] md:left-12 lg:left-20
      group
    "
              onClick={() => console.log("categoria 3")}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src="/images/hero/thm-hero-3.svg"
                alt="Categoria 3"
                width={80}
                height={80}
                sizes="80px"
                className="
        w-14 md:w-16 lg:w-20 h-auto
        transition-transform duration-300
        group-hover:scale-110
      "
              />
            </motion.button>
          </motion.div>

          <div className="relative w-75 md:w-105 lg:w-120 aspect-square z-10">
            {/* HOJA */}
            <motion.div
              className="
                absolute inset-0 z-0
                lg:translate-x-[50%]
                pointer-events-none
              "
              initial={{ opacity: 0, scale: 0.88, y: 44 }}
              whileInView={{ opacity: 0.6, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.08, ease: "easeOut" }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ rotate: 0, y: 40 }}
                animate={{ rotate: [0, 2, 0, -2, 0], y: [40, 34, 40] }}
                transition={{ duration: 8, delay: 0.92, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/hero/hoja.svg"
                  alt="Hoja decorativa"
                  fill
                  sizes="300px"
                  className="object-contain"
                />
              </motion.div>
            </motion.div>

            {/* PLATO */}
            <motion.div
              className="relative z-10 w-full h-full"
              initial={{ opacity: 0, scale: 0.92, y: 28 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.72, delay: 0.18, ease: "easeOut" }}
            >
              <motion.div
                className="relative w-full h-full rounded-full border-2 border-[#C4C4C4] p-2"
                animate={{ y: [0, -8, 0], rotate: [0, 0.6, 0] }}
                transition={{ duration: 5.5, delay: 0.98, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/hero/hero-1.png"
                  alt="Imagen principal"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 280px, (max-width: 1024px) 400px, 480px"
                  className="object-cover rounded-full lg:ml-10"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* MOBILE CATEGORIES */}
        <div className="md:hidden w-full mt-8 px-4">
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">

            {[
              { id: 1, src: "/images/hero/thm-hero-0.svg", label: "Entradas" },
              { id: 2, src: "/images/hero/thm-hero-2.png", label: "Makis" },
              { id: 3, src: "/images/hero/thm-hero-3.svg", label: "Hamburguesas" },
            ].map((item) => (
              <motion.button
                key={item.id}
                onClick={() => console.log(`categoria ${item.id}`)}
                className="
          group relative
          flex flex-col items-center justify-center
          min-w-24
          px-5 py-4
          rounded-2xl
          bg-white/10
          border border-white/10
          backdrop-blur-xl

          transition-all duration-300 ease-out
          active:scale-95

          hover:bg-white/20
        "
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
              >
                {/* GLOW */}
                <div
                  className="
            absolute inset-0 rounded-2xl
            opacity-0 group-hover:opacity-100
            transition duration-300
            bg-linear-to-br from-primary/30 via-transparent to-transparent
            blur-xl
          "
                />

                {/* ICON */}
                <Image
                  src={item.src}
                  alt={item.label}
                  width={64}
                  height={64}
                  sizes="64px"
                  className="
            relative z-10
            transition-transform duration-300
            group-hover:scale-110
          "
                />

                {/* LABEL */}
                <span
                  className="
            relative z-10
            text-sm font-semibold text-white mt-2
            tracking-wide
          "
                >
                  {item.label}
                </span>
              </motion.button>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
