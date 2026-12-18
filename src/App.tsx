import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Dashboards from './sections/Dashboards';
import PersonalProject from './sections/PersonalProject';
import Experience from './sections/Experience';
import Capabilities from './sections/Capabilities';
import Contact from './sections/Contact';
import { useReveal } from './lib/useReveal';

export default function App() {
  useReveal();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-[3px] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Dashboards />
        <PersonalProject />
        <Experience />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
