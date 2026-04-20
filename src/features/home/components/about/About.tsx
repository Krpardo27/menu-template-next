"use client";

import { useState } from "react";
import Heading from "@/src/components/ui/typography/Heading";
import Link from "next/link";
import Image from "next/image";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

export default function About() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const images = [
    "/images/about/about-1.png", // principal
    "/images/about/about-2.png",
    "/images/about/about-3.png",
  ];

  return (
    <section id="about" className="py-16 lg:py-24 p-4">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* TEXT */}
        <div className="flex flex-col gap-5 text-white">
          <Heading
            level={1}
            className="italic text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
          >
            About us
          </Heading>

          <Heading
            level={2}
            className="font-bold text-[20px] lg:text-[56px] leading-tight"
          >
            <span className="text-primary">We</span> Create the best <br />
            food products
          </Heading>

          <p className="opacity-80 max-w-md">
            Experience the perfect blend of speed and quality with our premium
            food experience.
          </p>

          <ul className="space-y-2 text-sm opacity-90">
            <li>✔ Ingredientes de alta calidad</li>
            <li>✔ Preparación rápida</li>
            <li>✔ Sabor único</li>
          </ul>

          <Link
            href="/menu"
            className="mt-4 text-white bg-primary px-6 py-2 rounded-full w-max hover:bg-primary-dark transition"
          >
            Leer más
          </Link>
        </div>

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
              alt="About main"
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
                  alt={`About ${i}`}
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
