import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import FeaturedProjects from './components/FeaturedProjects';
import ProfessionalWork from './components/ProfessionalWork';
import Research from './components/Research';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
  return (
    <ThemeProvider>
      <div className="bg-gray-50 dark:bg-[#0B0F19] min-h-screen transition-colors duration-300">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <FeaturedProjects />
        <ProfessionalWork />
        <Research />
        <Achievements />
        <Certifications />
        <Contact />
      </div>
    </ThemeProvider>
  );
}

export default App;
