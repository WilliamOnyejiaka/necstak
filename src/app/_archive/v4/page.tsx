import Loader from "@/components/v4/Loader";
import Nav from "@/components/v4/Nav";
import Hero from "@/components/v4/Hero";
import Logos from "@/components/v4/Logos";
import Showcase from "@/components/v4/Showcase";
import Bento from "@/components/v4/Bento";
import Carousel from "@/components/v4/Carousel";
import Projects from "@/components/v4/Projects";
import Voices from "@/components/v4/Voices";
import Engage from "@/components/v4/Engage";
import { CTA, Footer } from "@/components/v4/Finale";

export default function V4() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Showcase />
        <Bento />
        <Carousel />
        <Projects />
        <Voices />
        <Engage />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
