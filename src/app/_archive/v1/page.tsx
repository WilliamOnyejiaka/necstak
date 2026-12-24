import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Manifesto from "@/components/sections/Manifesto";
import Work from "@/components/sections/Work";
import Gallery from "@/components/sections/Gallery";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Stack from "@/components/sections/Stack";
import Stats from "@/components/sections/Stats";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main className="relative z-10 bg-bg">
        <Hero />
        <div className="border-y border-line py-6 text-[9vw] leading-none tracking-tighter md:text-[6vw]">
          <Marquee items={["Mobile Apps", "Websites", "APIs", "Databases", "Cloud & DevOps", "UI / UX"]} />
        </div>
        <Manifesto />
        <Work />
        <Gallery />
        <Projects />
        <Services />
        <Stack />
        <Marquee
          reverse
          className="bg-accent py-4 [&_svg]:fill-black text-[7vw] leading-none tracking-tighter text-black md:text-[4vw]"
          items={["Got an idea? Let’s ship it", "MVP in 8 weeks", "Got an idea? Let’s ship it", "MVP in 8 weeks"]}
        />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
