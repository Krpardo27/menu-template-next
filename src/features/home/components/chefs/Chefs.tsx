import Button from "@/src/components/ui/button/Button";
import Heading from "@/src/components/ui/typography/Heading";
import Image from "next/image";
import { FaHeart, FaShareAlt } from "react-icons/fa";

export default function Chefs() {
  const chefs = [
    {
      id: 1,
      image: "/images/chefs/chef-1.jpg",
      name: "Chef John Doe",
      title: "Chief Chef",
      description:
        "Discover how we maintain quality while delivering speed in every dish.",
    },
    {
      id: 2,
      image: "/images/chefs/chef-2.jpg",
      name: "Chef Jane Smith",
      title: "Sous Chef",
      description:
        "A deep dive into how every ingredient is handled with precision.",
    },
    {
      id: 3,
      image: "/images/chefs/chef-3.jpg",
      name: "Chef Alex Brown",
      title: "Pastry Chef",
      description: "We explain why freshness is the backbone of our menu.",
    },
    {
      id: 4,
      image: "/images/chefs/chef-4.jpg",
      name: "Chef Maria Gonzalez",
      title: "Executive Chef",
      description:
        "Discover the passion and expertise of Chef Maria, our culinary maestro.",
    },
  ];

  return (
    <section className="py-20">
      {/* HEADER */}
      <div className="flex flex-col justify-center items-center text-center">
        <Heading
          level={1}
          className="italic tracking-wide text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
        >
          Chefs
        </Heading>

        <Heading
          level={2}
          className="font-bold text-[20px] lg:text-[56px] leading-tight"
        >
          <span className="text-primary">Me</span>et Our Chefs
        </Heading>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
        {chefs.map((chef) => (
          <article
            key={chef.id}
            className="
        group relative overflow-hidden rounded-2xl
        border border-white/10
        transition-all duration-300
        hover:border-white/20 hover:-translate-y-1
      "
          >
            {/* IMAGE */}
            <div className="relative w-full aspect-[3/4] overflow-hidden">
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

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
        <Button variant="outline" size="lg">See All Chefs</Button>
      </div>
    </section>
  );
}
