import useTheme from "./hooks/useTheme";
import SiteBackground from "./components/layout/SiteBackground";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/layout/BackToTop";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Education from "./components/education/Education";
import LearningRoadmap from "./components/learning/LearningRoadmap";
import GitHub from "./components/github/GitHub";
import Contact from "./components/contact/Contact";

export default function App() {
  const [dark, toggleTheme] = useTheme();
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
      >
        Skip to content
      </a>
      <SiteBackground />
      <Navbar dark={dark} toggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero /><About /><Skills /><Projects /><Education /><LearningRoadmap /><GitHub /><Contact />
      </main>
      <Footer /><BackToTop />
    </>
  );
}
