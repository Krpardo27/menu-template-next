"use client";

import MotionHeading from "@/src/components/ui/typography/MotionHeading";
import { motion } from "framer-motion";

export default function ActiveProcess() {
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

  return (
    <section className="relative lg:py-20 py-8 px-4 lg:px-0">
      <div className="absolute inset-0 -z-10">
        <div
          className="
            w-full h-full
            bg-[url('/images/active-process/active-process.jpg')]
            bg-cover bg-center bg-no-repeat
          "
        />
        {/* overlay */}
        {/* <div className="absolute inset-0 bg-black/60" /> */}
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* LEFT (vacío para empujar contenido) */}
        <div className="hidden lg:block" />

        {/* RIGHT CONTENT */}
        <motion.div
          className="text-white flex flex-col gap-4 md:gap-5 max-w-xl lg:max-w-lg mx-auto lg:mx-0"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >

          <MotionHeading
            level={1}
            className="italic tracking-wide text-[28px] sm:text-[30px] md:text-[32px] font-(family-name:--font-great-vibes) text-center lg:text-left"
          >
            Proceso activo del restaurante
          </MotionHeading>

          <MotionHeading level={2} className="text-2xl sm:text-3xl md:text-[40px] lg:text-4xl font-bold leading-tight text-center lg:text-left max-w-[18ch] mx-auto lg:mx-0">
            <span className="text-primary">Do</span>cumentamos cada proceso
            de preparación hasta el resultado final
          </MotionHeading>

          <motion.p className="text-sm sm:text-base opacity-90 text-center lg:text-left max-w-[48ch] mx-auto lg:mx-0" variants={itemVariants}>
            Seguimos cada etapa con cuidado para garantizar calidad,
            consistencia y una experiencia gastronómica que cumpla con los más
            altos estándares.
          </motion.p>

          <motion.div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mt-4" variants={itemVariants}>
            <button
              className="
                px-5 sm:px-6 py-2 rounded-full bg-primary text-white text-sm sm:text-base
                hover:bg-primary-dark transition
              "
            >
              Leer más
            </button>

            <button
              className="
                px-5 sm:px-6 py-2 rounded-full border border-white/40 text-sm sm:text-base
                hover:bg-white/10 transition
              "
            >
              ▶ Reproducir video
            </button>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}