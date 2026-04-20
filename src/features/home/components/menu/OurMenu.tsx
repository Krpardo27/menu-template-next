"use client";

import Heading from "@/src/components/ui/typography/Heading";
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
    name: "Breakfast",
    slug: "breakfast",
    image: "/images/categories/category-1.png",
  },
  {
    id: 2,
    name: "Lunch",
    slug: "lunch",
    image: "/images/categories/category-2.png",
  },
  {
    id: 3,
    name: "Dinner",
    slug: "dinner",
    image: "/images/categories/category-3.png",
  },
  {
    id: 4,
    name: "Desserts",
    slug: "desserts",
    image: "/images/categories/category-4.png",
  },
  {
    id: 5,
    name: "Drinks",
    slug: "drinks",
    image: "/images/categories/category-1.png",
  },
  {
    id: 6,
    name: "Snacks",
    slug: "snacks",
    image: "/images/categories/category-2.png",
  },
  {
    id: 7,
    name: "Soups",
    slug: "soups",
    image: "/images/categories/category-3.png",
  },
];

const products: Product[] = [
  {
    id: 1,
    name: "Breakfast",
    category: "breakfast",
    image: "/categories/category-1.png",
    dishes: [
      {
        id: 1,
        name: "Pancakes",
        price: "$8",
        image: "/images/menu/breakfast-1.svg",
        description: "Fluffy pancakes served with syrup and butter.",
      },
      {
        id: 2,
        name: "Omelette",
        price: "$7",
        image: "/images/menu/breakfast-2.svg",
        description: "A delicious omelette with your choice of fillings.",
      },
      {
        id: 3,
        name: "French Toast",
        price: "$9",
        image: "/images/menu/breakfast-3.svg",
        description: "Classic French toast dusted with powdered sugar.",
      },
      {
        id: 4,
        name: "Avocado Toast",
        price: "$10",
        image: "/images/menu/breakfast-4.svg",
        description:
          "Toasted bread topped with smashed avocado and seasonings.",
      },
      {
        id: 5,
        name: "Breakfast Burrito",
        price: "$11",
        image: "/images/menu/breakfast-5.svg",
        description:
          "A hearty burrito filled with eggs, cheese, and your choice of meat.",
      },
      {
        id: 6,
        name: "Bagel with Cream Cheese",
        price: "$6",
        image: "/images/menu/breakfast-6.svg",
        description:
          "A toasted bagel served with a generous spread of cream cheese.",
      },
      {
        id: 7,
        name: "Fruit Salad",
        price: "$7",
        image: "/images/menu/breakfast-7.svg",
        description: "A refreshing mix of seasonal fruits.",
      },
      {
        id: 8,
        name: "Yogurt Parfait",
        price: "$8",
        image: "/images/menu/breakfast-8.svg",
        description: "Layers of yogurt, granola, and fresh berries.",
      },
    ],
  },
  {
    id: 2,
    name: "Lunch",

    category: "lunch",
    image: "/categories/category-2.png",
    dishes: [
      {
        id: 1,
        name: "Classic Burger",
        price: "$12",
        image: "/images/menu/lunch-1.svg",
        description: "A juicy beef patty with lettuce, tomato, and cheese.",
      },
      {
        id: 2,
        name: "Cheese Burger",
        price: "$13",
        image: "/images/menu/lunch-2.svg",
        description: "A classic burger topped with melted cheese.",
      },
      {
        id: 3,
        name: "Bacon Burger",
        price: "$14",
        image: "/images/menu/lunch-3.svg",
        description: "A savory burger with crispy bacon strips.",
      },
      {
        id: 4,
        name: "Veggie Burger",
        price: "$11",
        image: "/images/menu/lunch-4.svg",
        description: "A delicious burger made with fresh vegetables.",
      },
      {
        id: 5,
        name: "Chicken Sandwich",
        price: "$12",
        image: "/images/menu/lunch-5.svg",
        description: "A tender chicken sandwich with your choice of toppings.",
      },
      {
        id: 6,
        name: "Grilled Cheese",
        price: "$10",
        image: "/images/menu/lunch-6.svg",
        description: "A classic grilled cheese sandwich with melted cheese.",
      },
      {
        id: 7,
        name: "Caesar Salad",
        price: "$9",
        image: "/images/menu/lunch-7.svg",
        description:
          "Crisp romaine lettuce with Caesar dressing, croutons, and Parmesan cheese.",
      },
      {
        id: 8,
        name: "BLT Sandwich",
        price: "$11",
        image: "/images/menu/lunch-8.svg",
        description: "A classic BLT sandwich with bacon, lettuce, and tomato.",
      },
    ],
  },
  {
    id: 3,
    name: "Dinner",
    category: "dinner",
    image: "/categories/category-3.png",
    dishes: [
      {
        id: 1,
        name: "Grilled Steak",
        price: "$20",
        image: "/images/menu/dinner-1.svg",
        description: "A perfectly grilled steak.",
      },
      {
        id: 2,
        name: "Steak with Garlic Butter",
        price: "$22",
        image: "/images/menu/dinner-2.svg",
        description: "A juicy steak topped with garlic butter.",
      },
      {
        id: 3,
        name: "Peppercorn Steak",
        price: "$24",
        image: "/images/menu/dinner-3.svg",
        description: "A flavorful steak with a peppercorn sauce.",
      },
      {
        id: 4,
        name: "Steak Frites",
        price: "$21",
        image: "/images/menu/dinner-4.svg",
        description: "A classic steak served with crispy fries.",
      },
      {
        id: 5,
        name: "Steak Salad",
        price: "$19",
        image: "/images/menu/dinner-5.svg",
        description: "A fresh salad topped with sliced steak.",
      },
      {
        id: 6,
        name: "Steak Tacos",
        price: "$18",
        image: "/images/menu/dinner-6.svg",
        description: "Tacos filled with tender steak and toppings.",
      },
      {
        id: 7,
        name: "Steak Sandwich",
        price: "$17",
        image: "/images/menu/dinner-7.svg",
        description: "A hearty sandwich with sliced steak.",
      },
      {
        id: 8,
        name: "Steak and Eggs",
        price: "$23",
        image: "/images/menu/dinner-8.svg",
        description: "A classic breakfast with steak and eggs.",
      },
    ],
  },
  {
    id: 4,
    name: "Desserts",
    category: "desserts",
    image: "/categories/category-4.png",
    dishes: [
      {
        id: 1,
        name: "Chocolate Cake",
        price: "$6",
        image: "/images/menu/desserts-1.svg",
        description: "A rich and moist chocolate cake.",
      },
      {
        id: 2,
        name: "Ice Cream",
        price: "$5",
        image: "/images/menu/desserts-2.svg",
        description: "A scoop of your favorite ice cream.",
      },
      {
        id: 3,
        name: "Fruit Tart",
        price: "$7",
        image: "/images/menu/desserts-3.svg",
        description: "A fresh fruit tart with a buttery crust.",
      },
      {
        id: 4,
        name: "Cheesecake",
        price: "$6",
        image: "/images/menu/desserts-4.svg",
        description: "A creamy cheesecake with a graham cracker crust.",
      },
      {
        id: 5,
        name: "Brownie",
        price: "$5",
        image: "/images/menu/desserts-5.svg",
        description: "A fudgy chocolate brownie.",
      },
      {
        id: 6,
        name: "Lemon Meringue Pie",
        price: "$7",
        image: "/images/menu/desserts-6.svg",
        description: "A tangy lemon pie topped with meringue.",
      },
      {
        id: 7,
        name: "Tiramisu",
        price: "$8",
        image: "/images/menu/desserts-7.svg",
        description:
          "A classic Italian dessert with coffee-soaked ladyfingers.",
      },
      {
        id: 8,
        name: "Panna Cotta",
        price: "$6",
        image: "/images/menu/desserts-8.svg",
        description: "A creamy Italian dessert with a hint of vanilla.",
      },
    ],
  },
  {
    id: 5,
    name: "Drinks",
    category: "drinks",
    image: "/categories/category-5.png",
    dishes: [
      {
        id: 1,
        name: "Coffee",
        price: "$3",
        image: "/images/menu/drinks-1.svg",
        description: "A hot cup of freshly brewed coffee.",
      },
      {
        id: 2,
        name: "Tea",
        price: "$2",
        image: "/images/menu/drinks-2.svg",
        description: "A soothing cup of tea.",
      },
      {
        id: 3,
        name: "Juice",
        price: "$4",
        image: "/images/menu/drinks-3.svg",
        description: "A refreshing glass of juice.",
      },
      {
        id: 4,
        name: "Soda",
        price: "$3",
        image: "/images/menu/drinks-4.svg",
        description: "A fizzy and refreshing soda.",
      },
      {
        id: 5,
        name: "Milkshake",
        price: "$5",
        image: "/images/menu/drinks-5.svg",
        description: "A creamy and delicious milkshake.",
      },
      {
        id: 6,
        name: "Smoothie",
        price: "$6",
        image: "/images/menu/drinks-6.svg",
        description: "A healthy and tasty smoothie.",
      },
      {
        id: 7,
        name: "Cocktail",
        price: "$8",
        image: "/images/menu/drinks-7.svg",
        description: "A classic cocktail with a twist.",
      },
      {
        id: 8,
        name: "Mocktail",
        price: "$7",
        image: "/images/menu/drinks-8.svg",
        description: "A refreshing non-alcoholic mocktail.",
      },
    ],
  },
  {
    id: 6,
    name: "Snacks",
    category: "snacks",
    image: "/categories/category-6.png",
    dishes: [
      {
        id: 1,
        name: "Chips",
        price: "$3",
        image: "/images/menu/snacks-1.svg",
        description: "Crispy and salty potato chips.",
      },
      {
        id: 2,
        name: "Nuts",
        price: "$4",
        image: "/images/menu/snacks-2.svg",
        description: "A mix of roasted nuts.",
      },
      {
        id: 3,
        name: "Popcorn",
        price: "$5",
        image: "/images/menu/snacks-3.svg",
        description: "A bowl of freshly popped popcorn.",
      },
      {
        id: 4,
        name: "Pretzels",
        price: "$4",
        image: "/images/menu/snacks-4.svg",
        description: "Salted and crunchy pretzels.",
      },
      {
        id: 5,
        name: "Granola Bar",
        price: "$3",
        image: "/images/menu/snacks-5.svg",
        description: "A healthy granola bar.",
      },
      {
        id: 6,
        name: "Fruit Snacks",
        price: "$4",
        image: "/images/menu/snacks-6.svg",
        description: "Sweet and chewy fruit snacks.",
      },
      {
        id: 7,
        name: "Jerky",
        price: "$6",
        image: "/images/menu/snacks-7.svg",
        description: "Savory and flavorful jerky.",
      },
      {
        id: 8,
        name: "Trail Mix",
        price: "$5",
        image: "/images/menu/snacks-8.svg",
        description: "A mix of nuts, seeds, and dried fruits.",
      },
    ],
  },
  {
    id: 7,
    name: "Soups",
    category: "soups",
    image: "/categories/category-7.png",
    dishes: [
      {
        id: 1,
        name: "Tomato Soup",
        price: "$8",
        image: "/images/menu/soups-1.svg",
        description: "A classic tomato soup.",
      },
      {
        id: 2,
        name: "Chicken Noodle Soup",
        price: "$9",
        image: "/images/menu/soups-2.svg",
        description: "A comforting chicken noodle soup.",
      },
      {
        id: 3,
        name: "Minestrone",
        price: "$10",
        image: "/images/menu/soups-3.svg",
        description: "A hearty Italian vegetable soup.",
      },
      {
        id: 4,
        name: "Clam Chowder",
        price: "$11",
        image: "/images/menu/soups-4.svg",
        description: "A creamy New England clam chowder.",
      },
      {
        id: 5,
        name: "French Onion Soup",
        price: "$12",
        image: "/images/menu/soups-5.svg",
        description: "A rich and savory French onion soup.",
      },
      {
        id: 6,
        name: "Butternut Squash Soup",
        price: "$9",
        image: "/images/menu/soups-6.svg",
        description: "A smooth and creamy butternut squash soup.",
      },
      {
        id: 7,
        name: "Lentil Soup",
        price: "$8",
        image: "/images/menu/soups-7.svg",
        description: "A nutritious and hearty lentil soup.",
      },
      {
        id: 8,
        name: "Vegetable Soup",
        price: "$7",
        image: "/images/menu/soups-8.svg",
        description: "A light and healthy vegetable soup.",
      },
    ],
  },
];

export default function OurMenu({}) {
  const [active, setActive] = useState("breakfast");
  const [activeDish, setActiveDish] = useState<number>(1);

  const activeProduct = products.find((product) => product.category === active);

  const selectedDish = activeProduct?.dishes.find((d) => d.id === activeDish);

  const activeCategory = categories.find((c) => c.slug === active);

  return (
    <section className="py-20">
      {/* HEADER */}
      <div className="flex flex-col justify-center items-center text-center">
        <Heading
          level={1}
          className="italic tracking-wide text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
        >
          Choose & Enjoy
        </Heading>

        <Heading
          level={2}
          className="font-bold text-[20px] lg:text-[56px] leading-tight"
        >
          <span className="text-primary">Fr</span>om Our Menu
        </Heading>
      </div>

      {/* CATEGORIES */}
      <div className="max-w-7xl mx-auto px-4 mt-10">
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
        <div className="px-4 mt-10 gap-6">
          {activeProduct && (
            <div
              className="
      grid lg:grid-cols-2 gap-10 items-center
      mt-10 p-6 rounded-2xl
      
    "
            >
              {/* IMAGE DINÁMICA */}
              <div className="relative w-full aspect-square">
                {activeCategory?.image && (
                  <Image
                    src={activeCategory.image}
                    alt={activeCategory.name}
                    width={500}
                    height={500}
                    className="object-contain transition-all duration-500"
                  />
                )}
              </div>

              {/* LISTA DE DISHES */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeProduct.dishes.map((dish) => {
                  const isActive = dish.id === activeDish;

                  return (
                    <button
                      key={dish.id}
                      onMouseEnter={() => setActiveDish(dish.id)}
                      onClick={() => setActiveDish(dish.id)}
                      className={`
          relative flex items-center gap-4
          p-2 rounded-2xl text-left
          transition-all duration-300

          ${
            isActive
              ? "bg-primary text-white scale-[1.02] shadow-lg"
              : "text-white/70 hover:bg-white/5 hover:text-white hover:scale-[1.01]"
          }
        `}
                    >
                      {/*  INDICADOR LATERAL */}
                      <span
                        className={`
            absolute left-0 top-1/2 -translate-y-1/2
            w-[4px] h-8 rounded-full
            transition-all duration-300

            ${
              isActive
                ? "bg-white opacity-100"
                : "bg-white/0 group-hover:bg-white/60"
            }
          `}
                      />

                      {/*  THUMBNAIL */}
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-white/5">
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
                      <div className="flex flex-col">
                        <span className="font-semibold text-base leading-tight">
                          {dish.name}
                        </span>
                        <p className="text-sm opacity-70">{dish.description}</p>
                        <span className="text-sm opacity-70">{dish.price}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CONTENT */}
    </section>
  );
}
