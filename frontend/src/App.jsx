import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const getInitialTheme = () => {
  try {
    return localStorage.getItem("theme") === "dark";
  } catch {
    return false;
  }
};

function App() {
  const [darkMode, setDarkMode] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      /* storage unavailable — theme still applies for this session */
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-paper text-ink xl:pl-56">
      <a
        href="#about"
        className="sr-only z-[80] bg-mark px-4 py-2 font-sans text-on-mark focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Header
        toggleDarkMode={() => setDarkMode((d) => !d)}
        darkMode={darkMode}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;
