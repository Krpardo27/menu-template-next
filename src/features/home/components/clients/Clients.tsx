"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const stats = [
  {
    icon: "/images/clients/Chef.svg",
    label: "Chef Profesionales",
    value: 420,
  },
  {
    icon: "/images/clients/Iteam-food.svg",
    label: "Platos Servidos",
    value: 1200,
  },
  {
    icon: "/images/clients/Years-Experienced.svg",
    label: "Años de Experiencia",
    value: 30,
  },
  {
    icon: "/images/clients/Happy-customers.svg",
    label: "Clientes Felices",
    value: 5000,
  },
];

export default function Clients() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [start, setStart] = useState(false);

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!start) return;

    stats.forEach((stat, i) => {
      let current = 0;
      const end = stat.value;
      const duration = 1500;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        current += increment;

        setCounts((prev) => {
          const updated = [...prev];
          updated[i] = current >= end ? end : Math.floor(current);
          return updated;
        });

        if (current >= end) clearInterval(timer);
      }, 16);
    });
  }, [start]);

  return (
    <section className="relative py-16 lg:py-24 p-4">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/clients/hero-client.jpg"
          alt="Clients Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* CONTENT */}
      <div
        ref={ref}
        className="max-w-6xl mx-auto lg:px-4 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-white text-center"
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            className="
    flex flex-col items-center gap-4
    transition-all duration-300
    hover:-translate-y-1
  "
          >
            {/* ICON */}
            <div
              className="
      bg-primary/90 p-4 rounded-xl
      transition-all duration-300
      shadow-lg shadow-primary/20 group 
      group-hover:scale-110 group-hover:bg-primary
    "
            >
              <Image
                src={stat.icon}
                alt={stat.label}
                width={40}
                height={40}
                className="
        transition-transform duration-500 ease-out
        group-hover:rotate-12
      "
              />
            </div>

            {/* COUNT */}
            <span
              className="
      text-3xl md:text-4xl font-bold text-primary
      transition-all duration-300
      group-hover:scale-110
      group-hover:drop-shadow-[0_0_10px_rgba(255,140,0,0.4)]
    "
            >
              {counts[i]}+
            </span>

            {/* LABEL */}
            <span
              className="
      text-sm opacity-80
      transition-all duration-300
      group-hover:opacity-100
    "
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
