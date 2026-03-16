import { Navbar }       from "@/components/Navbar";
import { Hero }         from "@/components/Hero";
import { Stats }        from "@/components/Stats";
import { Services }     from "@/components/Services";
import { Process }      from "@/components/Process";
import { Gallery }      from "@/components/Gallery";
import { About }        from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Contact }      from "@/components/Contact";
import { Footer }       from "@/components/Footer";
import { FloatButton }  from "@/components/FloatButton";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Stats />
        <Services />
        <Process />
        <Gallery />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatButton />
    </>
  );
}
