"use client";

import Heading from "@/src/components/ui/typography/Heading";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="
        relative min-h-screen flex items-center justify-center w-full"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div
          className="
      w-full h-full
      bg-[url('/images/hero/hero-home.png')]
      bg-cover bg-top bg-no-repeat
    "
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />
      {/* CONTENT */}
      <div className="max-w-6xl relative z-10 w-full mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* TEXT */}
        <div className="flex flex-col gap-4 text-white p-5">
          <Heading
            level={1}
            className="italic tracking-wide text-center  text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
          >
            Its Quick & Amusing!
          </Heading>

          <Heading
            level={2}
            className="font-(family-name:--font-inter) font-bold text-[16px] text-[18px] lg:text-[60px] max-w-lg"
          >
            <span className="text-primary">Th</span>e Art of speed <br />
            food Quality
          </Heading>

          <span className="text-sm text-base opacity-90 max-w-md">
            Experience the perfect blend of speed and quality with our
          </span>

          <Link
            href="/menu"
            className="
              text-white bg-primary px-6 py-2 rounded-4xl w-max
              font-medium transition-colors duration-300
              hover:bg-primary-dark
            "
          >
            Explore Our Menu
          </Link>
        </div>

        {/* IMAGE */}
        <div className="flex justify-center relative">
          {/* ICONOS CLICKABLES */}
          <div className="hidden md:flex z-20 pointer-events-auto absolute inset-0">
            {/* ITEM 1 */}
            <button
              className="
      absolute
      top-0 left-15
      md:top-[12%] md:left-[2%] lg:left-[8%]
      group
    "
              onClick={() => console.log("categoria 1")}
            >
              <Image
                src="/images/hero/thm-hero-0.svg"
                alt="Categoria 1"
                width={80}
                height={80}
                className="
        w-14 md:w-16 lg:w-20 h-auto
        transition-transform duration-300
        group-hover:scale-110
      "
              />
            </button>

            {/* ITEM 2 */}
            <button
              className="
      absolute
      top-32 left-0
      md:top-[48%] md:-left-[8%] lg:-left-2
      group
    "
              onClick={() => console.log("categoria 2")}
            >
              <Image
                src="/images/hero/thm-hero-2.png"
                alt="Categoria 2"
                width={80}
                height={80}
                className="
        w-14 md:w-16 lg:w-20 h-auto
        transition-transform duration-300
        group-hover:scale-110
      "
              />
            </button>

            {/* ITEM 3 */}
            <button
              className="
      absolute
      bottom-2 left-16
      md:bottom-[3%] md:left-12 lg:left-20
      group
    "
              onClick={() => console.log("categoria 3")}
            >
              <Image
                src="/images/hero/thm-hero-3.svg"
                alt="Categoria 3"
                width={80}
                height={80}
                className="
        w-14 md:w-16 lg:w-20 h-auto
        transition-transform duration-300
        group-hover:scale-110
      "
              />
            </button>
          </div>

          <div className="relative w-75 md:w-105 lg:w-120 aspect-square z-10">
            {/* HOJA */}
            <Image
              src="/images/hero/hoja.svg"
              alt="Decorative leaf"
              fill
              className="
                object-contain
                z-0
                lg:translate-x-[50%]
                translate-y-10
                opacity-60
                pointer-events-none
              "
            />

            {/* PLATO */}
            <div className="relative z-10 w-full h-full rounded-full border-2 border-[#C4C4C4] p-2">
              <Image
                src="/images/hero/hero-1.png"
                alt="Hero Image"
                fill
                className="object-cover rounded-full lg:ml-10"
                priority
              />
            </div>
          </div>
        </div>

        {/* MOBILE CATEGORIES */}
        <div className="md:hidden w-full mt-8 px-4">
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">

            {[
              { id: 1, src: "/images/hero/thm-hero-0.svg", label: "Entradas" },
              { id: 2, src: "/images/hero/thm-hero-2.png", label: "Makis" },
              { id: 3, src: "/images/hero/thm-hero-3.svg", label: "Burgers" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => console.log(`categoria ${item.id}`)}
                className="
          group relative
          flex flex-col items-center justify-center
          min-w-[96px]
          px-5 py-4
          rounded-2xl
          bg-white/10
          border border-white/10
          backdrop-blur-xl

          transition-all duration-300 ease-out
          active:scale-95

          hover:bg-white/20
        "
              >
                {/* GLOW */}
                <div
                  className="
            absolute inset-0 rounded-2xl
            opacity-0 group-hover:opacity-100
            transition duration-300
            bg-gradient-to-br from-primary/30 via-transparent to-transparent
            blur-xl
          "
                />

                {/* ICON */}
                <Image
                  src={item.src}
                  alt={item.label}
                  width={64}
                  height={64}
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
              </button>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
