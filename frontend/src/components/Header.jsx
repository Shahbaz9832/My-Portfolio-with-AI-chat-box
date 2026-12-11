import { useEffect, useRef, useState } from "react";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

const ThemeToggle = ({ darkMode, onToggle, className = "" }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
    className={`group inline-flex items-center gap-2.5 text-sm font-medium ${className}`}
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      aria-hidden="true"
      className="transition-transform duration-500 group-hover:rotate-180"
    >
      <circle cx="9" cy="9" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 1.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" />
    </svg>
    <span className="hl px-1 -mx-1">{darkMode ? "Light mode" : "Dark mode"}</span>
  </button>
);

const Header = ({ toggleDarkMode, darkMode }) => {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const progress = useRef(null);

  // Scroll progress line (rAF-throttled, transform only)
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll-spy for the active section
  useEffect(() => {
    const ids = ["hero", ...links.map((l) => l.id)];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll + close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Progress line */}
      <div
        ref={progress}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left scale-x-0 bg-accent will-change-transform"
      />

      {/* Desktop rail */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 flex-col justify-between border-r border-ink bg-paper px-8 py-10 xl:flex">
        <div>
          <a
            href="#hero"
            className="block font-sans text-2xl font-bold leading-[1.05] tracking-tight"
          >
            Shahbaz
            <br />
            Ansari
          </a>
          <p className="mt-3 text-[15px] leading-snug text-muted">
            Software Engineer
          </p>
        </div>

        <nav aria-label="Primary">
          <ul className="space-y-1.5">
            {links.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`hl -mx-2 inline-block px-2 py-0.5 font-sans text-xl font-medium ${
                      isActive
                        ? "!bg-[length:100%_100%] text-on-mark"
                        : ""
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <ThemeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
      </aside>

      {/* Mobile / tablet bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-ink bg-paper px-6 sm:px-10 xl:hidden">
        <a
          href="#hero"
          className="font-sans text-lg font-bold tracking-tight"
        >
          Shahbaz Ansari
        </a>

        <div className="flex items-center gap-6">
          <ThemeToggle
            darkMode={darkMode}
            onToggle={toggleDarkMode}
            className="hidden sm:inline-flex"
          />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="border border-ink px-4 py-1.5 text-sm font-semibold"
          >
            Menu
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col bg-band px-6 py-5 text-band-ink sm:px-10 xl:hidden"
        >
          <div className="flex h-8 items-center justify-between">
            <span className="font-sans text-lg font-bold tracking-tight">
              Shahbaz Ansari
            </span>
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              className="border border-band-ink px-4 py-1.5 text-sm font-semibold"
            >
              Close
            </button>
          </div>

          <nav aria-label="Primary" className="mt-12 flex-1">
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="inline-block font-sans text-6xl font-bold leading-[1.05] tracking-tight active:text-mark sm:text-7xl"
                    aria-current={active === l.id ? "location" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle
            darkMode={darkMode}
            onToggle={toggleDarkMode}
            className="self-start text-band-ink"
          />
        </div>
      )}
    </>
  );
};

export default Header;
