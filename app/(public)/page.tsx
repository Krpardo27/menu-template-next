import Footer from "@/src/components/ui/Footer";
import About from "@/src/features/home/components/about/About";
import Blog from "@/src/features/home/components/blog/Blog";
import FoodCategory from "@/src/features/home/components/category/FoodCategory";
import Chefs from "@/src/features/home/components/chefs/Chefs";
import Clients from "@/src/features/home/components/clients/Clients";
import Experience from "@/src/features/home/components/experience/Experience";
import Hero from "@/src/features/home/components/hero/Hero";
import OurMenu from "@/src/features/home/components/menu/OurMenu";
import ActiveProcess from "@/src/features/home/components/process/ActiveProcess";
import Testimonials from "@/src/features/home/components/testimonials/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FoodCategory />
      <Experience />
      <Clients />
      <OurMenu />
      <Chefs />
      <Testimonials />
      <ActiveProcess />
      <Blog />
      <Footer />
    </>
  );
}