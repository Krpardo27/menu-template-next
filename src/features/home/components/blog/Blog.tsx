"use client";

import MotionHeading from '@/src/components/ui/typography/MotionHeading'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaHeart, FaShareAlt } from 'react-icons/fa'

export default function Blog() {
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

  const posts = [
    {
      id: 1,
      image: "/images/blog/blog-1.jpg",
      date: "12 Feb 2026",
      title: "El arte de la calidad en la comida rápida",
      description:
        "Descubre cómo mantenemos la calidad mientras ofrecemos rapidez en cada plato.",
    },
    {
      id: 2,
      image: "/images/blog/blog-2.jpg",
      date: "18 Feb 2026",
      title: "Detrás de nuestro proceso en cocina",
      description:
        "Un vistazo a fondo de cómo tratamos cada ingrediente con precisión.",
    },
    {
      id: 3,
      image: "/images/blog/blog-3.jpg",
      date: "25 Feb 2026",
      title: "¿Por qué importan los ingredientes frescos?",
      description:
        "Te explicamos por qué la frescura es la base de nuestro menú.",
    },
  ];

  return (
    <section className='lg:py-20 py-8 px-4 lg:px-0'>
      <motion.div
        className='flex flex-col justify-center items-center'
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <MotionHeading
          level={1}
          className="italic tracking-wide text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
        >
          Publicaciones del blog
        </MotionHeading>
        <MotionHeading
          level={2}
          className="font-bold text-[20px] lg:text-[56px] leading-tight"
        >
          <span className="text-primary">Úl</span>timas noticias y blog
        </MotionHeading>
      </motion.div>
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
        {posts.map((post) => (
          <article
            key={post.id}
            className="
            group relative overflow-hidden rounded-2xl
            bg-zinc-900 border border-white/10
            shadow-lg shadow-black/20 transform-gpu
            transition-all duration-300
            hover:border-white/20 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40
          "
          >
            {/* IMAGE */}
            <div className="relative w-full aspect-4/3 overflow-hidden bg-black">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* DATE */}
              <span className="absolute top-3 left-3 text-xs bg-black/70 px-3 py-1 rounded-full text-white">
                {post.date}
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-5 flex flex-col gap-3">
              <h3 className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-primary">
                {post.title}
              </h3>

              <p className="text-sm text-gray-400 line-clamp-3">
                {post.description}
              </p>

              {/* ACTIONS */}
              <div className="flex items-center justify-between mt-3">
                <button
                  type="button"
                  className="
                  inline-flex items-center gap-2 text-primary text-sm font-medium
                  transition-all duration-300 hover:gap-3
                "
                >
                  <span>Saber más</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>

                <div className="flex items-center gap-3 text-white/70">
                  <button type="button" className="transition-colors duration-300 hover:text-white">
                    <FaHeart />
                  </button>
                  <button type="button" className="transition-colors duration-300 hover:text-white">
                    <FaShareAlt />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
