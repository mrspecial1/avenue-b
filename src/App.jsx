import { useScrollReveal } from './hooks/useScrollReveal.js';

import Navbar        from './components/Navbar.jsx';
import Hero          from './components/Hero.jsx';
import StatsBar      from './components/StatsBar.jsx';
import About         from './components/About.jsx';
import Services      from './components/Services.jsx';
import Projects      from './components/Projects.jsx';
import WhyUs         from './components/WhyUs.jsx';
import Testimonials  from './components/Testimonials.jsx';
import Contact       from './components/Contact.jsx';
import Footer        from './components/Footer.jsx';

export default function App() {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <About />
        <Services />
        <Projects />
        <WhyUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
