"use client";

import MotionHeading from "@/src/components/ui/typography/MotionHeading";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

type Dish = {
  id: number;
  name: string;
  price: string;
  image?: string;
  description?: string;
};

type Product = {
  id: number;
  name: string;
  category: string;
  description?: string;
  image: string;
  dishes: Dish[];
};

const categories = [
  {
    id: 1,
    name: "Desayuno",
    slug: "breakfast",
    image: "/images/categories/category-1.png",
  },
  {
    id: 2,
    name: "Almuerzo",
    slug: "lunch",
    image: "/images/categories/category-2.png",
  },
  {
    id: 3,
    name: "Cena",
    slug: "dinner",
    image: "/images/categories/category-3.png",
  },
  {
    id: 4,
    name: "Postres",
    slug: "desserts",
    image: "/images/categories/category-4.png",
  },
  {
    id: 5,
    name: "Bebidas",
    slug: "drinks",
    image: "/images/categories/category-1.png",
  },
  {
    id: 6,
    name: "Aperitivos",
    slug: "snacks",
    image: "/images/categories/category-2.png",
  },
  {
    id: 7,
    name: "Sopas",
    slug: "soups",
    image: "/images/categories/category-3.png",
  },
];

const products: Product[] = [
  {
    id: 1,
    name: "Desayuno",
    category: "breakfast",
    image: "/categories/category-1.png",
    dishes: [
      {
        id: 1,
        name: "Panqueques",
        price: "$8",
        image: "/images/menu/breakfast-1.svg",
        description: "Panqueques esponjosos servidos con jarabe y mantequilla.",
      },
      {
        id: 2,
        name: "Tortilla",
        price: "$7",
        image: "/images/menu/breakfast-2.svg",
        description: "Una deliciosa tortilla con el relleno de tu elección.",
      },
      {
        id: 3,
        name: "Tostadas francesas",
        price: "$9",
        image: "/images/menu/breakfast-3.svg",
        description: "Clásicas tostadas francesas espolvoreadas con azúcar glas.",
      },
      {
        id: 4,
        name: "Tostada con aguacate",
        price: "$10",
        image: "/images/menu/breakfast-4.svg",
        description:
          "Pan tostado cubierto con aguacate triturado y condimentos.",
      },
      {
        id: 5,
        name: "Burrito de desayuno",
        price: "$11",
        image: "/images/menu/breakfast-5.svg",
        description:
          "Un burrito abundante relleno de huevos, queso y la carne de tu elección.",
      },
      {
        id: 6,
        name: "Bagel con queso crema",
        price: "$6",
        image: "/images/menu/breakfast-6.svg",
        description:
          "Un bagel tostado servido con una generosa capa de queso crema.",
      },
      {
        id: 7,
        name: "Ensalada de frutas",
        price: "$7",
        image: "/images/menu/breakfast-7.svg",
        description: "Una mezcla refrescante de frutas de temporada.",
      },
      {
        id: 8,
        name: "Parfait de yogur",
        price: "$8",
        image: "/images/menu/breakfast-8.svg",
        description: "Capas de yogur, granola y frutos rojos frescos.",
      },
    ],
  },
  {
    id: 2,
    name: "Almuerzo",

    category: "lunch",
    image: "/categories/category-2.png",
    dishes: [
      {
        id: 1,
        name: "Hamburguesa clásica",
        price: "$12",
        image: "/images/menu/lunch-1.svg",
        description: "Una jugosa hamburguesa de res con lechuga, tomate y queso.",
      },
      {
        id: 2,
        name: "Hamburguesa con queso",
        price: "$13",
        image: "/images/menu/lunch-2.svg",
        description: "Una hamburguesa clásica coronada con queso derretido.",
      },
      {
        id: 3,
        name: "Hamburguesa con tocino",
        price: "$14",
        image: "/images/menu/lunch-3.svg",
        description: "Una sabrosa hamburguesa con crujientes tiras de tocino.",
      },
      {
        id: 4,
        name: "Hamburguesa vegetariana",
        price: "$11",
        image: "/images/menu/lunch-4.svg",
        description: "Una deliciosa hamburguesa elaborada con vegetales frescos.",
      },
      {
        id: 5,
        name: "Sándwich de pollo",
        price: "$12",
        image: "/images/menu/lunch-5.svg",
        description: "Un tierno sándwich de pollo con los ingredientes de tu elección.",
      },
      {
        id: 6,
        name: "Sándwich de queso a la plancha",
        price: "$10",
        image: "/images/menu/lunch-6.svg",
        description: "Un clásico sándwich de queso a la plancha con queso derretido.",
      },
      {
        id: 7,
        name: "Ensalada César",
        price: "$9",
        image: "/images/menu/lunch-7.svg",
        description:
          "Crujiente lechuga romana con aderezo César, crutones y queso parmesano.",
      },
      {
        id: 8,
        name: "Sándwich BLT",
        price: "$11",
        image: "/images/menu/lunch-8.svg",
        description: "Un clásico sándwich BLT con tocino, lechuga y tomate.",
      },
    ],
  },
  {
    id: 3,
    name: "Cena",
    category: "dinner",
    image: "/categories/category-3.png",
    dishes: [
      {
        id: 1,
        name: "Filete a la parrilla",
        price: "$20",
        image: "/images/menu/dinner-1.svg",
        description: "Un filete perfectamente cocinado a la parrilla.",
      },
      {
        id: 2,
        name: "Filete con mantequilla de ajo",
        price: "$22",
        image: "/images/menu/dinner-2.svg",
        description: "Un jugoso filete cubierto con mantequilla de ajo.",
      },
      {
        id: 3,
        name: "Filete a la pimienta",
        price: "$24",
        image: "/images/menu/dinner-3.svg",
        description: "Un sabroso filete con salsa de pimienta.",
      },
      {
        id: 4,
        name: "Filete con papas fritas",
        price: "$21",
        image: "/images/menu/dinner-4.svg",
        description: "Un clásico filete servido con papas fritas crujientes.",
      },
      {
        id: 5,
        name: "Ensalada con filete",
        price: "$19",
        image: "/images/menu/dinner-5.svg",
        description: "Una ensalada fresca coronada con filete en rebanadas.",
      },
      {
        id: 6,
        name: "Tacos de filete",
        price: "$18",
        image: "/images/menu/dinner-6.svg",
        description: "Tacos rellenos de tierno filete y acompañamientos.",
      },
      {
        id: 7,
        name: "Sándwich de filete",
        price: "$17",
        image: "/images/menu/dinner-7.svg",
        description: "Un sándwich contundente con filete en rebanadas.",
      },
      {
        id: 8,
        name: "Filete con huevos",
        price: "$23",
        image: "/images/menu/dinner-8.svg",
        description: "Un clásico desayuno con filete y huevos.",
      },
    ],
  },
  {
    id: 4,
    name: "Postres",
    category: "desserts",
    image: "/categories/category-4.png",
    dishes: [
      {
        id: 1,
        name: "Pastel de chocolate",
        price: "$6",
        image: "/images/menu/desserts-1.svg",
        description: "Un pastel de chocolate intenso y húmedo.",
      },
      {
        id: 2,
        name: "Helado",
        price: "$5",
        image: "/images/menu/desserts-2.svg",
        description: "Una bola de tu helado favorito.",
      },
      {
        id: 3,
        name: "Tarta de frutas",
        price: "$7",
        image: "/images/menu/desserts-3.svg",
        description: "Una tarta de frutas frescas con base mantecosa.",
      },
      {
        id: 4,
        name: "Tarta de queso",
        price: "$6",
        image: "/images/menu/desserts-4.svg",
        description: "Una cremosa tarta de queso con base de galleta.",
      },
      {
        id: 5,
        name: "Brownie",
        price: "$5",
        image: "/images/menu/desserts-5.svg",
        description: "Un brownie de chocolate denso y delicioso.",
      },
      {
        id: 6,
        name: "Tarta de limón con merengue",
        price: "$7",
        image: "/images/menu/desserts-6.svg",
        description: "Una tarta de limón con un toque cítrico, cubierta de merengue.",
      },
      {
        id: 7,
        name: "Tiramisu",
        price: "$8",
        image: "/images/menu/desserts-7.svg",
        description:
          "Un clásico postre italiano con bizcochos bañados en café.",
      },
      {
        id: 8,
        name: "Panna Cotta",
        price: "$6",
        image: "/images/menu/desserts-8.svg",
        description: "Un cremoso postre italiano con un toque de vainilla.",
      },
    ],
  },
  {
    id: 5,
    name: "Bebidas",
    category: "drinks",
    image: "/categories/category-5.png",
    dishes: [
      {
        id: 1,
        name: "Café",
        price: "$3",
        image: "/images/menu/drinks-1.svg",
        description: "Una taza caliente de café recién hecho.",
      },
      {
        id: 2,
        name: "Té",
        price: "$2",
        image: "/images/menu/drinks-2.svg",
        description: "Una reconfortante taza de té.",
      },
      {
        id: 3,
        name: "Jugo",
        price: "$4",
        image: "/images/menu/drinks-3.svg",
        description: "Un vaso refrescante de jugo.",
      },
      {
        id: 4,
        name: "Refresco",
        price: "$3",
        image: "/images/menu/drinks-4.svg",
        description: "Un refresco con gas y muy refrescante.",
      },
      {
        id: 5,
        name: "Batido",
        price: "$5",
        image: "/images/menu/drinks-5.svg",
        description: "Un batido cremoso y delicioso.",
      },
      {
        id: 6,
        name: "Smoothie",
        price: "$6",
        image: "/images/menu/drinks-6.svg",
        description: "Un smoothie saludable y sabroso.",
      },
      {
        id: 7,
        name: "Cóctel",
        price: "$8",
        image: "/images/menu/drinks-7.svg",
        description: "Un cóctel clásico con un toque especial.",
      },
      {
        id: 8,
        name: "Cóctel sin alcohol",
        price: "$7",
        image: "/images/menu/drinks-8.svg",
        description: "Un refrescante cóctel sin alcohol.",
      },
    ],
  },
  {
    id: 6,
    name: "Aperitivos",
    category: "snacks",
    image: "/categories/category-6.png",
    dishes: [
      {
        id: 1,
        name: "Papas fritas",
        price: "$3",
        image: "/images/menu/snacks-1.svg",
        description: "Crujientes y saladas papas fritas.",
      },
      {
        id: 2,
        name: "Frutos secos",
        price: "$4",
        image: "/images/menu/snacks-2.svg",
        description: "Una mezcla de frutos secos tostados.",
      },
      {
        id: 3,
        name: "Palomitas",
        price: "$5",
        image: "/images/menu/snacks-3.svg",
        description: "Un tazón de palomitas recién hechas.",
      },
      {
        id: 4,
        name: "Pretzels",
        price: "$4",
        image: "/images/menu/snacks-4.svg",
        description: "Pretzels salados y crujientes.",
      },
      {
        id: 5,
        name: "Barra de granola",
        price: "$3",
        image: "/images/menu/snacks-5.svg",
        description: "Una saludable barra de granola.",
      },
      {
        id: 6,
        name: "Snacks de fruta",
        price: "$4",
        image: "/images/menu/snacks-6.svg",
        description: "Snacks de fruta dulces y masticables.",
      },
      {
        id: 7,
        name: "Carne seca",
        price: "$6",
        image: "/images/menu/snacks-7.svg",
        description: "Carne seca sabrosa y llena de sabor.",
      },
      {
        id: 8,
        name: "Mezcla energética",
        price: "$5",
        image: "/images/menu/snacks-8.svg",
        description: "Una mezcla de frutos secos, semillas y frutas deshidratadas.",
      },
    ],
  },
  {
    id: 7,
    name: "Sopas",
    category: "soups",
    image: "/categories/category-7.png",
    dishes: [
      {
        id: 1,
        name: "Sopa de tomate",
        price: "$8",
        image: "/images/menu/soups-1.svg",
        description: "Una clásica sopa de tomate.",
      },
      {
        id: 2,
        name: "Sopa de pollo con fideos",
        price: "$9",
        image: "/images/menu/soups-2.svg",
        description: "Una reconfortante sopa de pollo con fideos.",
      },
      {
        id: 3,
        name: "Minestrone",
        price: "$10",
        image: "/images/menu/soups-3.svg",
        description: "Una abundante sopa italiana de verduras.",
      },
      {
        id: 4,
        name: "Crema de almejas",
        price: "$11",
        image: "/images/menu/soups-4.svg",
        description: "Una cremosa sopa de almejas al estilo de Nueva Inglaterra.",
      },
      {
        id: 5,
        name: "Sopa de cebolla francesa",
        price: "$12",
        image: "/images/menu/soups-5.svg",
        description: "Una sopa de cebolla francesa intensa y sabrosa.",
      },
      {
        id: 6,
        name: "Sopa de calabaza",
        price: "$9",
        image: "/images/menu/soups-6.svg",
        description: "Una suave y cremosa sopa de calabaza.",
      },
      {
        id: 7,
        name: "Sopa de lentejas",
        price: "$8",
        image: "/images/menu/soups-7.svg",
        description: "Una nutritiva y abundante sopa de lentejas.",
      },
      {
        id: 8,
        name: "Sopa de verduras",
        price: "$7",
        image: "/images/menu/soups-8.svg",
        description: "Una sopa de verduras ligera y saludable.",
      },
    ],
  },
];

export default function OurMenu({}) {
  const [active, setActive] = useState("breakfast");
  const [activeDish, setActiveDish] = useState<number>(1);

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

  const activeProduct = products.find((product) => product.category === active);

  const activeCategory = categories.find((c) => c.slug === active);

  return (
    <section id="our-menu" className="lg:py-20 py-8 px-4 lg:px-0">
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
          className="italic tracking-widest text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
        >
          Elige y disfruta
        </MotionHeading>

        <MotionHeading
          level={2}
          className="font-bold text-[20px] lg:text-[56px] leading-tight"
        >
          <span className="text-primary">De</span> nuestro menú
        </MotionHeading>
      </motion.div>

      {/* CATEGORIES */}
      <div className="max-w-7xl mx-auto mt-10">
        <ul className="flex gap-6 overflow-x-auto py-4 no-scrollbar">
          {categories.map((category) => (
            <li key={category.id}>
              <button
                onClick={() => {
                  setActive(category.slug);
                  setActiveDish(1);
                }}
                className={`
                  px-4 py-2 rounded-full whitespace-nowrap
                  transition-all duration-300
                  ${
                    active === category.slug
                      ? "bg-primary text-white"
                      : "text-white/70 hover:text-white"
                  }
                `}
              >
                {category.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-5 gap-6">
          <AnimatePresence mode="sync">
            {activeProduct && (
              <motion.div
                key={activeProduct.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="
      flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-10
      mt-8 p-4 sm:p-6 rounded-2xl
    "
              >
                {/* IMAGE DINÁMICA */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="relative w-full aspect-4/3 sm:aspect-square max-w-65 sm:max-w-sm mx-auto mb-4 sm:mb-8"
                >
                  {activeCategory?.image && (
                    <Image
                      src={activeCategory.image}
                      alt={activeCategory.name}
                      width={500}
                      height={500}
                      className="object-contain transition-all duration-500"
                    />
                  )}
                </motion.div>

                {/* LISTA DE DISHES */}
                <div className="flex flex-col gap-3 mt-16">
                  {activeProduct.dishes.map((dish, index) => {
                    const isActive = dish.id === activeDish;

                    return (
                      <motion.button
                        key={dish.id}
                        onClick={() => setActiveDish(dish.id)}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.14, delay: index * 0.015 }}
                        className={`
          relative flex items-start sm:items-center gap-3 sm:gap-4
          p-3 sm:p-4 rounded-2xl text-left
          transition-all duration-300

          ${
            isActive
              ? "bg-primary text-white scale-[1.01] shadow-lg"
              : "text-white/70 hover:bg-white/5 hover:text-white hover:scale-[1.01]"
          }
        `}
                      >
                        {/*  INDICADOR LATERAL */}
                        <span
                          className={`
            absolute left-0 top-1/2 -translate-y-1/2
            w-1 h-8 rounded-full
            transition-all duration-300

            ${
              isActive
                ? "bg-white opacity-100"
                : "bg-white/0 group-hover:bg-white/60"
            }
          `}
                        />

                        {/*  THUMBNAIL */}
                        <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden shrink-0 bg-white/5">
                          {dish.image ? (
                            <Image
                              src={dish.image}
                              alt={dish.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <span className="flex items-center justify-center w-full h-full text-xs opacity-40">
                              N/A
                            </span>
                          )}
                        </div>

                        {/* 🧾 INFO */}
                        <div className="flex flex-col min-w-0">
                          <span className="font-semibold text-sm sm:text-base leading-tight">
                            {dish.name}
                          </span>
                          <p className="text-xs sm:text-sm opacity-70 line-clamp-2">{dish.description}</p>
                          <span className="text-xs sm:text-sm opacity-70">{dish.price}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

    </section>
  );
}
