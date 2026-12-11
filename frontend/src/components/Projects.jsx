import { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Plastecure",
    description:
      "AI-powered plastic waste detection platform using YOLOv8 and OpenCV with TensorFlow Lite deployment on ESP32-CAM.",
    tech: ["React", "Node.js", "YOLOv8", "OpenCV", "MongoDB"],
    achievement: "92% Plastic Detection Accuracy",
    demo: "https://plastecure.netlify.app",
    github: "https://github.com/Shahbaz9832/Plastecure",
  },
  {
    title: "AI Interview Preparation Platform",
    description:
      "Full-stack interview preparation platform featuring AI-generated questions, authentication, and interactive interview practice.",
    tech: ["React", "Node.js", "Express", "MongoDB", "AI"],
    achievement: "Full Stack AI Platform",
    demo: "https://ai-interview-preparation-platform-five.vercel.app",
    github: "https://github.com/Shahbaz9832/AI-Interview-Preparation-Platform",
  },
  {
    title: "iPhone Website Clone",
    description:
      "Modern Apple-inspired landing page built using React, GSAP, Tailwind CSS and Three.js with smooth animations.",
    tech: ["React", "GSAP", "Tailwind", "Three.js"],
    achievement: "Responsive 3D UI",
    demo: "https://iphone-website-nu-nine.vercel.app/",
    github: "https://github.com/Shahbaz9832/iphone_website",
  },
  {
    title: "MERN E-Commerce Backend API",
    description:
      "RESTful backend with JWT authentication, product management, protected routes and MongoDB integration.",
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    achievement: "Secure REST APIs",
    github: "https://github.com/Shahbaz9832/MERN-Stack-E-Commerce-Backend",
  },
  {
    title: "Note Taking Web Application",
    description:
      "Responsive React application supporting CRUD operations with reusable components and clean UI.",
    tech: ["React", "JavaScript", "CSS"],
    achievement: "CRUD Functionality",
    github: "https://github.com/Shahbaz9832/Note-Taking-WebApplication1",
  },
];

const Projects = () => {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-ink px-6 py-24 sm:px-10 lg:py-32 xl:scroll-mt-0 xl:px-14"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Heading row */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="cond-md text-[length:clamp(3rem,8vw,7rem)] font-bold leading-[0.9] tracking-tight lg:col-span-7">
            Featured Projects
          </h2>
          <p className="max-w-md text-xl leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
            A selection of projects demonstrating my experience in full-stack
            development, backend engineering, AI, and modern frontend
            technologies.
          </p>
        </div>

        {/* Case-study index */}
        <ul className="mt-16 border-t border-ink lg:mt-24">
          {projects.map((project, i) => {
            const isOpen = open === i;
            const panelId = `project-panel-${i}`;

            return (
              <li key={project.title} className="border-b border-ink/25">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-4 py-7 text-left md:grid-cols-12 md:gap-x-8 md:py-9"
                  >
                    <span className="font-sans text-base font-medium tabular-nums text-muted md:col-span-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="md:col-span-7">
                      <span
                        className={`hl text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl ${
                          isOpen
                            ? "!bg-[length:100%_100%] text-on-mark"
                            : "group-hover:!bg-[length:100%_100%] group-hover:text-on-mark"
                        }`}
                      >
                        {project.title}
                      </span>
                    </span>

                    <span className="hidden font-sans text-[15px] font-medium text-muted md:col-span-3 md:block">
                      {project.achievement}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`justify-self-end font-sans text-4xl font-light leading-none transition-transform duration-300 md:col-span-1 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                {/* Expandable case-study panel */}
                <div
                  id={panelId}
                  role="region"
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-10 pb-12 md:grid-cols-12 md:gap-8">
                      <div className="md:col-span-7 md:col-start-2">
                        <p className="max-w-2xl text-2xl font-light leading-snug sm:text-3xl">
                          {project.description}
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 font-sans text-base font-semibold">
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-paper transition-colors hover:bg-mark hover:text-on-mark"
                            >
                              <FaExternalLinkAlt aria-hidden="true" />
                              Live Demo
                            </a>
                          )}
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hl inline-flex items-center gap-2 underline underline-offset-4"
                          >
                            <FaGithub aria-hidden="true" />
                            GitHub
                          </a>
                        </div>
                      </div>

                      <dl className="space-y-6 md:col-span-4 md:col-start-9">
                        <div>
                          <dt className="font-sans text-sm font-medium text-muted">
                            Built with
                          </dt>
                          <dd>
                            <ul className="comma-list mt-1 text-xl">
                              {project.tech.map((t) => (
                                <li key={t}>{t}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                        <div>
                          <dt className="font-sans text-sm font-medium text-muted">
                            Highlight
                          </dt>
                          <dd className="mt-1 text-xl">
                            {project.achievement}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
