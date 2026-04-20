"use client";

import { useEffect, useRef, useState } from "react";
import Heading from "@/src/components/ui/typography/Heading";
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
        <div className="grid grid-cols-2 gap-4 order-2 lg:order-1">
          {/* GRANDES */}
          <div
            onClick={() => {
              setIndex(0);
              setOpen(true);
            }}
            className="relative rounded-2xl overflow-hidden cursor-pointer"
          >
            <Image
              src="/images/experience/choose-1.png"
              alt=""
              width={400}
              height={500}
              className="object-cover"
            />
          </div>

          <div
            onClick={() => {
              setIndex(1);
              setOpen(true);
            }}
            className="relative rounded-2xl overflow-hidden lg:aspect-square"
          >
            <Image
              src="/images/experience/choose-2.png"
              alt=""
              width={400}
              height={500}
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 col-span-2">
            {/* IZQUIERDA (grandes) */}
            <div className="col-span-2 flex gap-4">
              <div
                onClick={() => {
                  setIndex(3);
                  setOpen(true);
                }}
                className="relative w-[60%] rounded-xl overflow-hidden"
              >
                <Image
                  src="/images/experience/choose-3.png"
                  alt=""
                  width={600}
                  height={600}
                  className="object-cover"
                />
              </div>

              <div
                onClick={() => {
                  setIndex(4);
                  setOpen(true);
                }}
                className="relative w-[40%] rounded-xl overflow-hidden"
              >
                <Image
                  src="/images/experience/choose-4.png"
                  alt=""
                  width={200}
                  height={100}
                  className="object-cover"
                />
              </div>
            </div>

            {/* DERECHA (pequeñas) */}
            <div className="flex flex-col">
              <div
                onClick={() => {
                  setIndex(5);
                  setOpen(true);
                }}
                className="relative rounded-xl overflow-hidden scale-90"
              >
                <Image
                  src="/images/experience/choose-5.png"
                  alt=""
                  width={200}
                  height={100}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        <div ref={ref} className="flex flex-col gap-6 text-white order-1 lg:order-2">
          {/* TITLES */}
          <div className="flex flex-col gap-3">
            <Heading
              level={1}
              className="italic text-[28px] md:text-[32px] opacity-80 font-(family-name:--font-great-vibes)"
            >
              ¿Por qué elegirnos?
            </Heading>

            <Heading
              level={2}
              className="font-bold text-[28px] md:text-[40px] lg:text-[56px] leading-tight"
            >
              <span className="text-primary">Ex</span>perience the best <br />
              food quality
            </Heading>
          </div>

          {/* DESCRIPTION */}
          <p className="opacity-70 max-w-md leading-relaxed">
            Ofrecemos calidad, rapidez y una experiencia única en cada plato.
            Cada ingrediente está cuidadosamente seleccionado para entregarte lo
            mejor.
          </p>

          {/* ICONS */}
          <div className="flex gap-4 pt-2 justify-center lg:justify-start">
            {[
              { src: "/images/experience/Cookie.svg", label: "Fresh Food" },
              { src: "/images/experience/Hamburger.svg", label: "Fast Delivery" },
              { src: "/images/experience/Wine.svg", label: "Premium Taste" },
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
          </div>

          {/* EXPERIENCE BLOCK */}
          <div
            className="
          flex items-center gap-6 mt-4
          border-l-4 border-primary pl-4
        "
          >
            <span className="text-4xl lg:text-5xl font-bold text-primary">
              {count}+
            </span>

            <div className="leading-tight">
              <h3 className="text-lg font-semibold">Years of Experience</h3>
              <p className="text-sm opacity-60">
                Delivering quality food consistently
              </p>
            </div>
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
