"use client";

import Heading from "@/src/components/ui/typography/Heading";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { PiQuotes } from "react-icons/pi";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  content: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Camila Torres",
    role: "Cliente frecuente",
    content:
      "Los pancakes del desayuno son increíblemente esponjosos y tienen el punto justo de dulzura. El ambiente del local hace que uno quiera quedarse horas. Sin duda es mi lugar favorito para empezar el día con energía.",
  },
  {
    id: 2,
    name: "Diego Ramírez",
    role: "Food lover",
    content:
      "Probé el bacon burger y estaba brutal. La carne jugosa, el pan brioche perfectamente tostado y las salsas equilibradas hacen de esta burger algo único. Definitivamente vuelvo la próxima semana.",
  },
  {
    id: 3,
    name: "Valentina Soto",
    role: "Diseñadora",
    content:
      "El avocado toast es fresco, bien equilibrado y se nota la calidad de los ingredientes. El aguacate estaba en su punto perfecto y el pan artesanal le da una textura increíble. Una opción saludable y deliciosa.",
  },
  {
    id: 4,
    name: "Sebastián Muñoz",
    role: "Cliente habitual",
    content:
      "El steak con garlic butter estaba en su punto exacto, tierno y lleno de sabor. La guarnición de vegetales asados complementó perfectamente el plato. De los mejores cortes que he probado en mucho tiempo.",
  },
  {
    id: 5,
    name: "Fernanda Rojas",
    role: "Amante del dulce",
    content:
      "El cheesecake es cremoso, suave y tiene una base crujiente que lo hace irresistible. No empalaga nada, lo que es difícil de encontrar. Perfecto para cerrar cualquier comida con un toque especial.",
  },
  {
    id: 6,
    name: "Matías Vega",
    role: "Fitness",
    content:
      "El smoothie y la fruit salad son ideales cuando quiero algo ligero pero rico y nutritivo. Los ingredientes son siempre frescos y la combinación de sabores está muy bien pensada. Mi opción favorita después de entrenar.",
  },
  {
    id: 7,
    name: "Constanza Pérez",
    role: "Cliente",
    content:
      "El chicken noodle soup es reconfortante, con un caldo lleno de sabor y los fideos en su punto. Es exactamente lo que uno necesita en días fríos. El servicio fue atento y la porción generosa.",
  },
  {
    id: 8,
    name: "Ignacio Díaz",
    role: "Fan de snacks",
    content:
      "El trail mix y los snacks son perfectos para compartir en grupo. Todo muy fresco, variado y presentado con mucho cuidado. Se nota que usan ingredientes de calidad y no escatiman en los detalles.",
  },
];

export default function Testimonials() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({
      delay: 4000,
      stopOnInteraction: false,
    }),
  ]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="lg:py-20 py-8 px-4 lg:px-0">
      {/* HEADER */}
      <div className="flex flex-col justify-center items-center text-center mb-12  p-4">
        <Heading
          level={1}
          className="italic tracking-wide text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
        >
          Testimonios
        </Heading>

        <Heading
          level={2}
          className="font-bold text-[28px] lg:text-[48px] leading-tight"
        >
          <span className="text-primary">L</span>o que dicen nuestros clientes
        </Heading>
      </div>

      {/* SLIDER */}
      <div className="w-full max-w-4xl mx-auto relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t, index) => {
              const isActive = index === selectedIndex;

              return (
                <div key={t.id} className="min-w-full px-4 flex justify-center">
                  <div
                    className={`
                relative max-w-xl w-full
                min-h-[400px]
                flex flex-col justify-between
                rounded-2xl p-12 pt-12
                bg-white
                border border-black/10
                transition-all duration-500

                ${
                  isActive
                    ? "scale-100 opacity-100 shadow-xl"
                    : "scale-95 opacity-60"
                }
              `}
                  >
                    {/* QUOTE ICON (centrado arriba) */}
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
                        <PiQuotes className="text-white text-xl" />
                      </div>
                    </div>

                    {/* CONTENT */}
                    <p className="text-gray-700 text-center text-lg leading-relaxed mt-12">
                      {t.content}
                    </p>

                    {/* USER */}
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {t.name.charAt(0)}
                      </div>

                      <div>
                        <p className="text-gray-900 font-semibold">{t.name}</p>
                        <p className="text-gray-500 text-sm">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ARROWS */}
        <button
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canPrev}
          className={`
      absolute lg:left-0 left-3 top-1/2 lg:-translate-y-1/2 z-10
      w-10 h-10 flex items-center justify-center
      rounded-full
      backdrop-blur-md
      border border-white/20
      transition-all

      ${
        canPrev
          ? "bg-black/40 hover:bg-primary text-white"
          : "bg-black/20 text-white/30 cursor-not-allowed"
      }
    `}
        >
          <FiChevronLeft size={20} />
        </button>

        <button
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canNext}
          className={`
      absolute lg:right-0 right-3 top-1/2 lg:-translate-y-1/2 z-10
      w-10 h-10 flex items-center justify-center
      rounded-full
      backdrop-blur-md
      border border-white/20
      transition-all

      ${
        canNext
          ? "bg-black/40 hover:bg-primary text-white"
          : "bg-black/20 text-white/30 cursor-not-allowed"
      }
    `}
        >
          <FiChevronRight size={20} />
        </button>

        {/* DOTS */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`
          h-2.5 rounded-full transition-all duration-300 bg-primary
          ${index === selectedIndex ? "w-6 " : "w-2.5  "}
        `}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
