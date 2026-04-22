"use client";

import Button from "@/src/components/ui/button/Button";
import MotionHeading from "@/src/components/ui/typography/MotionHeading";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Chefs() {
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

  const chefs = [
    {
      id: 1,
      image: "/images/chefs/chef-1.jpg",
      name: "Chef John Doe",
      title: "Chef principal",
      description:
        "Descubre cómo mantenemos la calidad mientras ofrecemos rapidez en cada plato.",
    },
    {
      id: 2,
      image: "/images/chefs/chef-2.jpg",
      name: "Chef Jane Smith",
      title: "Sous chef",
      description:
        "Un vistazo a fondo de cómo tratamos cada ingrediente con precisión.",
    },
    {
      id: 3,
      image: "/images/chefs/chef-3.jpg",
      name: "Chef Alex Brown",
      title: "Chef pastelero",
      description: "Te explicamos por qué la frescura es la base de nuestro menú.",
    },
    {
      id: 4,
      image: "/images/chefs/chef-4.jpg",
      name: "Chef Maria Gonzalez",
      title: "Chef ejecutiva",
      description:
        "Descubre la pasión y la experiencia de la chef Maria, nuestra maestra culinaria.",
    },
  ];

  return (
    <section className="lg:py-20 py-8 px-4 lg:px-0">
      {/* HEADER */}
      <motion.div
        className="flex flex-col justify-center items-center text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <MotionHeading
          level={1}
          className="italic tracking-wide text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
        >
          Chefs
        </MotionHeading>

        <MotionHeading
          level={2}
          className="font-bold text-[20px] lg:text-[56px] leading-tight"
        >
          <span className="text-primary">Co</span>noce a nuestros chefs
        </MotionHeading>
      </motion.div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 py-12">
        {chefs.map((chef) => (
          <article
            key={chef.id}
            className="
        group relative overflow-hidden rounded-2xl w-full max-w-85 mx-auto
        border border-white/10
        transition-all duration-300
        hover:border-white/20 hover:-translate-y-1
      "
          >
            {/* IMAGE */}
            <div className="relative w-full aspect-3/4 overflow-hidden">
              <Image
                src={chef.image}
                alt={chef.name}
                fill
                className="
            object-cover
            transition duration-500
            group-hover:scale-110 group-hover:brightness-75
          "
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />

              {/* CONTENT */}
              <div
                className="
            absolute bottom-0 left-0 w-full
            p-5 flex flex-col gap-1
            translate-y-4 group-hover:translate-y-0
            transition-all duration-300
          "
              >
                <h3 className="text-white font-semibold text-lg">
                  {chef.name}
                </h3>

                <span className="text-sm text-primary font-medium">
                  {chef.title}
                </span>

                {/* DESCRIPTION (solo hover) */}
                <p
                  className="
              text-xs text-white/70 mt-2
              opacity-0 group-hover:opacity-100
              transition duration-300
              line-clamp-2
            "
                >
                  {chef.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <Button variant="outline" size="lg">Ver todos los chefs</Button>
      </div>
    </section>
  );
}
