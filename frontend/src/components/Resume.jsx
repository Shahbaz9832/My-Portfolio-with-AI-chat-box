import { useEffect, useState } from "react";
import { FaExternalLinkAlt, FaDownload, FaEnvelope } from "react-icons/fa";

const EMAIL = "shahbazansari6464141@gmail.com";

const rowClass =
  "group flex items-center justify-between gap-6 border-b border-ink/25 py-6 transition-[padding,background-color] duration-300 hover:bg-mark hover:px-5 hover:text-on-mark focus-visible:bg-mark focus-visible:px-5 focus-visible:text-on-mark";

const Resume = () => {
  const [available, setAvailable] = useState(true);

  // If /resume.pdf is missing from /public, fall back to an email request
  // instead of showing a broken link. (Static hosts often return the HTML
  // shell with a 200 for missing files, so the content type is checked too.)
  useEffect(() => {
    let cancelled = false;
    fetch("/resume.pdf", { method: "HEAD" })
      .then((res) => {
        const type = res.headers.get("content-type") || "";
        if (!cancelled && (!res.ok || !type.includes("pdf"))) {
          setAvailable(false);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="resume"
      className="scroll-mt-16 border-t border-ink px-6 py-24 sm:px-10 lg:py-32 xl:scroll-mt-0 xl:px-14"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="cond-md text-[length:clamp(3rem,8vw,7rem)] font-bold leading-[0.9] tracking-tight">
              Resume
            </h2>
            <p className="mt-8 max-w-md text-xl leading-relaxed text-muted">
              Download my latest resume to learn more about my technical
              skills, projects, certifications, and academic background.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
            <div className="border-t border-ink/25 font-sans text-3xl font-semibold tracking-tight sm:text-4xl">
              {available ? (
                <>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={rowClass}
                  >
                    View Resume
                    <FaExternalLinkAlt aria-hidden="true" className="text-2xl" />
                  </a>
                  <a href="/resume.pdf" download className={rowClass}>
                    Download Resume
                    <FaDownload aria-hidden="true" className="text-2xl" />
                  </a>
                </>
              ) : (
                <>
                  <a
                    href={`mailto:${EMAIL}?subject=Resume%20request`}
                    className={rowClass}
                  >
                    Request Resume by Email
                    <FaEnvelope aria-hidden="true" className="text-2xl" />
                  </a>
                  <p className="py-4 font-serif text-lg font-normal tracking-normal text-muted">
                    The PDF isn't available online right now.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
