import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-band-ink/30 bg-band px-6 py-10 text-band-ink sm:px-10 xl:px-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-2xl font-bold tracking-tight">
              Shahbaz Ansari
            </p>
            <p className="mt-2 max-w-md text-base text-band-ink/75">
              Aspiring Software Engineer, Full Stack Developer, Backend
              Developer
            </p>
          </div>

          <div className="flex items-center gap-6 font-sans text-base font-medium">
            <a
              href="https://github.com/Shahbaz9832"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-2xl hover:text-mark"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/shahbaz-ansari-469326274/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-2xl hover:text-mark"
            >
              <FaLinkedin />
            </a>
            <a href="#hero" className="underline underline-offset-4 hover:text-mark">
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-band-ink/30 pt-6 text-sm text-band-ink/75 md:flex-row">
          <p>© {new Date().getFullYear()} Shahbaz Ansari. All rights reserved.</p>
          <p>Built with React, Tailwind CSS & GSAP</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
