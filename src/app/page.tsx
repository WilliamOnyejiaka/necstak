import Intro from "@/components/v2/Intro";
import Menubar from "@/components/v2/Menubar";
import Hero from "@/components/v2/Hero";
import Logos from "@/components/v2/Logos";
import Services from "@/components/v2/Services";
import Playground from "@/components/v2/Playground";
import Process from "@/components/v2/Process";
import Work from "@/components/v2/Work";
import Projects from "@/components/v2/Projects";
import Status from "@/components/v2/Status";
import Testimonials from "@/components/v2/Testimonials";
import Contact from "@/components/v2/Contact";
import Footer from "@/components/v2/Footer";
import ThemeScroll from "@/components/v2/ThemeScroll";
import ScrollFx from "@/components/v2/ScrollFx";
import { SITE } from "@/lib/site";
import { PROJECT_LIST } from "@/lib/projects";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: `${SITE.url}/icon`,
      email: SITE.email,
      description: SITE.description,
      areaServed: { "@type": "Country", name: "Nigeria" },
      address: { "@type": "PostalAddress", addressCountry: SITE.country },
      knowsAbout: SITE.services,
      contactPoint: { "@type": "ContactPoint", contactType: "sales", email: SITE.email, availableLanguage: ["English"] },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en-NG",
    },
    {
      "@type": "ItemList",
      name: "Necstak projects",
      itemListElement: PROJECT_LIST.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "CreativeWork", name: p.title, description: p.summary, ...(p.url ? { url: p.url } : {}), creator: { "@id": `${SITE.url}/#organization` } },
      })),
    },
  ],
};

export default function V2() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD for search engines; "<" is escaped so the payload can't close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Intro />
      <Menubar />
      <main id="main">
        <Hero />
        <Logos />
        <Services />
        <Playground />
        <Process />
        <Work />
        <Projects />
        <Status />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ThemeScroll />
      <ScrollFx />
    </>
  );
}
