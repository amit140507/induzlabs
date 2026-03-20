import Intro from "./components/Intro";
import About from "./components/About";
import Services from "./components/Services";
import Stats from "./components/Stats";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <Intro />
      <About />
      <Services />
      <Stats />
      <Portfolio />
      <Testimonials />
      <Contact />
    </>
  );
}
