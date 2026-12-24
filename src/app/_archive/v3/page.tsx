import Loader from "@/components/v3/Loader";
import Nav from "@/components/v3/Nav";
import BgShift from "@/components/v3/BgShift";
import Hero from "@/components/v3/Hero";
import Clients from "@/components/v3/Clients";
import Services from "@/components/v3/Services";
import Projects from "@/components/v3/Projects";
import Stack from "@/components/v3/Stack";
import Process from "@/components/v3/Process";
import Love from "@/components/v3/Love";
import Odometer from "@/components/v3/Odometer";
import Contact, { Footer } from "@/components/v3/Contact";

export default function V3() {
  return (
    <>
      <Loader />
      <Nav />
      <BgShift />
      <main>
        <Hero />
        <Clients />
        <Services />
        <Projects />
        <Stack />
        <Process />
        <Love />
        <Odometer />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
