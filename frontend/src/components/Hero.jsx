import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

const roles = ["Software Engineer", "Full Stack Developer", "RPA Developer"];

const Hero = () => {
  const root = useRef(null);

  // One orchestrated load sequence; skipped for reduced-motion users.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-line > span", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.12,
      });
      gsap.from(".hero-fade", {
        opacity: 0,
        y: 14,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.55,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={root}
      className="flex min-h-[100svh] flex-col justify-between px-6 pb-10 pt-24 sm:px-10 xl:px-14 xl:pt-10"
    >
      {/* Status row */}
      <div className="hero-fade flex flex-wrap items-center justify-between gap-x-8 gap-y-2 font-sans text-[15px] font-medium">
        <p className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          Available for Full-Time Opportunities
        </p>
        <p className="text-muted">B.Tech CSE, class of 2026</p>
      </div>

      {/* Name — sized from the container's own width (cqw), calibrated to the
          rendered Bricolage widths, so it spans ~92% of the hero content area.
          Tablet/desktop: one line. Phones: the words wrap onto two lines, each
          sized to fill the width. */}
      <div className="my-8 [container-type:inline-size]">
        <h1
          aria-label="Shahbaz Ansari"
          className="cond flex flex-wrap font-bold"
        >
          <span className="hero-line block shrink-0 overflow-hidden pb-[0.03em] pt-[0.04em] leading-[0.82] text-[length:clamp(2.5rem,34cqw,12rem)] sm:mr-[0.2em] sm:text-[length:clamp(3rem,18.5cqw,22rem)]">
            <span className="inline-block">Shahbaz</span>
          </span>
          <span className="hero-line -mt-[0.1em] block shrink-0 overflow-hidden pb-[0.03em] pt-[0.04em] leading-[0.82] text-[length:clamp(2.5rem,44cqw,14rem)] sm:mt-0 sm:text-[length:clamp(3rem,18.5cqw,22rem)]">
            <span className="inline-block">Ansari</span>
          </span>
        </h1>
      </div>

      {/* Intro */}
      <div className="grid gap-10 border-t border-ink pt-8 lg:grid-cols-12 lg:gap-8">
        <ul className="hero-fade font-sans text-2xl font-semibold leading-snug tracking-tight sm:text-3xl lg:col-span-5">
          {roles.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <div className="hero-fade lg:col-span-6 lg:col-start-7">
          <p className="max-w-xl text-xl leading-relaxed text-muted">
            B.Tech Computer Science and Engineering graduate with hands-on project experience in Python, software development, databases and IoT systems. Familiar with REST APIs, debugging, data processing, AI/ML, LLM integration, prompt engineering and Retrieval-Augmented Generation (RAG). Strong foundation in programming logic and problem-solving, with an interest in Python scripting, workflow automation and RPA technologies.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 font-sans text-base font-semibold">
            <a
              href="#projects"
              className="bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-mark hover:text-on-mark"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hl inline-flex items-center gap-2 underline underline-offset-4"
            >
              <FaDownload aria-hidden="true" />
              Resume
            </a>
            <a href="#contact" className="hl underline underline-offset-4">
              Contact Me
            </a>
          </div>

          <div className="mt-6 flex gap-6 font-sans text-base font-medium">
            <a
              href="https://github.com/Shahbaz9832"
              target="_blank"
              rel="noopener noreferrer"
              className="hl inline-flex items-center gap-2"
            >
              <FaGithub aria-hidden="true" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shahbaz-ansari-469326274/"
              target="_blank"
              rel="noopener noreferrer"
              className="hl inline-flex items-center gap-2"
            >
              <FaLinkedin aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
