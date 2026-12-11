import { useState } from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

const EMAIL = "shahbazansari6464141@gmail.com";

const channels = [
  {
    label: "LinkedIn",
    note: "Connect with me",
    href: "https://www.linkedin.com/in/shahbaz-ansari-469326274/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "GitHub",
    note: "View my repositories",
    href: "https://github.com/Shahbaz9832",
    icon: FaGithub,
    external: true,
  },
  {
    label: "Resume",
    note: "Download PDF",
    href: "/resume.pdf",
    icon: FaDownload,
    external: true,
  },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-ink bg-band px-6 py-24 text-band-ink sm:px-10 lg:py-32 xl:scroll-mt-0 xl:px-14"
    >
      <div className="mx-auto max-w-[1200px]">
        <h2 className="cond-md max-w-5xl text-[length:clamp(3rem,9vw,8.5rem)] font-bold leading-[0.9] tracking-tight">
          Let's Build Something Amazing
        </h2>

        <p className="mt-10 max-w-xl text-xl leading-relaxed text-band-ink/75">
          I'm currently looking for Software Engineer, Full Stack Developer,
          Backend Developer, and Java Developer opportunities. If you'd like to
          discuss a project or opportunity, feel free to connect.
        </p>

        {/* Primary action: the email address itself */}
        <div className="mt-16 lg:mt-24">
          <a
            href={`mailto:${EMAIL}`}
            className="hl inline-block break-all font-sans text-[length:clamp(1.2rem,3.6vw,3.25rem)] font-semibold leading-tight tracking-tight underline decoration-1 underline-offset-8"
          >
            {EMAIL}
          </a>
          <div className="mt-5 flex items-center gap-3 font-sans text-base font-medium">
            <FaEnvelope aria-hidden="true" />
            <button
              type="button"
              onClick={copyEmail}
              className="underline underline-offset-4 hover:text-mark"
            >
              Copy email
            </button>
            <span role="status" aria-live="polite" className="text-mark">
              {copied ? "Copied" : ""}
            </span>
          </div>
        </div>

        {/* Other channels */}
        <ul className="mt-16 border-t border-band-ink/30 lg:mt-24">
          {channels.map(({ label, note, href, icon, external }) => {
          const Icon = icon;
          return (
            <li key={label}>
              <a
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex items-center justify-between gap-6 border-b border-band-ink/30 py-6 transition-[padding,background-color] duration-300 hover:bg-mark hover:px-5 hover:text-on-mark focus-visible:bg-mark focus-visible:px-5 focus-visible:text-on-mark"
              >
                <span className="font-sans text-3xl font-semibold tracking-tight sm:text-4xl">
                  {label}
                </span>
                <span className="hidden flex-1 text-lg opacity-75 sm:block">
                  {note}
                </span>
                <Icon aria-hidden="true" className="text-3xl" />
              </a>
            </li>
          );
        })}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
