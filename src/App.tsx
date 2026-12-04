import '@fontsource-variable/unbounded';
import '@fontsource-variable/montserrat';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/assistant.css';

import { Intro } from './components/Intro';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Projects } from './components/Projects';
import { Capabilities } from './components/Capabilities';
import { Process } from './components/Process';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Assistant } from './components/Assistant';
import { useSectionTheme } from './lib/motion';

export default function App() {
  useSectionTheme();
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Intro />
      <Nav />
      <main id="contenido">
        <Hero />
        <Manifesto />
        <Projects />
        <Capabilities />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Assistant />
    </>
  );
}
