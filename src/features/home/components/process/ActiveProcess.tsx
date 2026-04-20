import Heading from "@/src/components/ui/typography/Heading";

export default function ActiveProcess() {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0 -z-10">
        <div
          className="
            w-full h-full
            bg-[url('/images/active-process/active-process.jpg')]
            bg-cover bg-center bg-no-repeat
          "
        />
        {/* overlay */}
        {/* <div className="absolute inset-0 bg-black/60" /> */}
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT (vacío para empujar contenido) */}
        <div className="hidden md:block" />

        {/* RIGHT CONTENT */}
        <div className="text-white flex flex-col gap-4 max-w-lg">

          <Heading
            level={1}
            className="italic tracking-wide text-[30px] md:text-[32px] font-(family-name:--font-great-vibes)"
          >
            Restaurant Active Process
          </Heading>

          <h2 className="text-2xl md:text-4xl font-bold leading-tight">
            <span className="text-primary">We</span> Document Every Food Bean
            Process until it is saved
          </h2>

          <p className="text-sm md:text-base opacity-90">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit
            reprehenderit, maiores ab aspernatur praesentium iste deleniti in,
            porro nobis quod voluptate facilis consectetur fugiat earum
            voluptatem.
          </p>

          <div className="flex gap-4 mt-4">
            <button
              className="
                px-6 py-2 rounded-full bg-primary text-white
                hover:bg-primary-dark transition
              "
            >
              Leer más
            </button>

            <button
              className="
                px-6 py-2 rounded-full border border-white/40
                hover:bg-white/10 transition
              "
            >
              ▶ Play Video
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}