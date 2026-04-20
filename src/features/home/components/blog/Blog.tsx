import Heading from '@/src/components/ui/typography/Heading'
import Image from 'next/image'
import { FaHeart, FaShareAlt } from 'react-icons/fa'

export default function Blog() {

  const posts = [
    {
      id: 1,
      image: "/images/blog/blog-1.jpg",
      date: "12 Feb 2026",
      title: "The Art of Fast Food Quality",
      description:
        "Discover how we maintain quality while delivering speed in every dish.",
    },
    {
      id: 2,
      image: "/images/blog/blog-2.jpg",
      date: "18 Feb 2026",
      title: "Behind Our Kitchen Process",
      description:
        "A deep dive into how every ingredient is handled with precision.",
    },
    {
      id: 3,
      image: "/images/blog/blog-3.jpg",
      date: "25 Feb 2026",
      title: "Why Fresh Ingredients Matter",
      description:
        "We explain why freshness is the backbone of our menu.",
    },
  ];

  return (
    <section className='py-20'>
      <div className='flex flex-col justify-center items-center'>
        <Heading
          level={1}
          className="italic tracking-wide text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
        >
          Blog Post
        </Heading>
        <Heading
          level={2}
          className="font-bold text-[20px] lg:text-[56px] leading-tight"
        >
          <span className="text-primary">La</span>test News & Blog
        </Heading>
      </div>
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
        {posts.map((post) => (
          <article
            key={post.id}
            className="
            group overflow-hidden rounded-2xl
            bg-zinc-900 border border-white/10
            transition-all duration-300
            hover:border-white/20 hover:-translate-y-1
          "
          >
            {/* IMAGE */}
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

              {/* DATE */}
              <span className="absolute top-3 left-3 text-xs bg-black/70 px-3 py-1 rounded-full text-white">
                {post.date}
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-5 flex flex-col gap-3">
              <h3 className="text-lg font-semibold text-white">
                {post.title}
              </h3>

              <p className="text-sm text-gray-400 line-clamp-3">
                {post.description}
              </p>

              {/* ACTIONS */}
              <div className="flex items-center justify-between mt-3">
                <button
                  className="
                  text-primary text-sm font-medium
                  hover:underline
                "
                >
                  Saber más →
                </button>

                <div className="flex items-center gap-3 text-white/70">
                  <button className="hover:text-white transition">
                    <FaHeart />
                  </button>
                  <button className="hover:text-white transition">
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
