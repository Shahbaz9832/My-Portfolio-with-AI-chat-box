const highlights = [
  { title: "Degree", value: "B.Tech CSE" },
  { title: "Graduation", value: "2026" },
  { title: "Projects", value: "5+ Completed" },
  { title: "Focus", value: "Full Stack Development" },
];

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-ink px-6 py-24 sm:px-10 lg:py-32 xl:scroll-mt-0 xl:px-14"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left: heading + facts */}
          <div className="lg:col-span-5">
            <h2 className="cond-md text-[length:clamp(3rem,8vw,7rem)] font-bold leading-[0.9] tracking-tight">
              About Me
            </h2>

            <dl className="mt-14 max-w-sm border-t border-ink/25">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-baseline justify-between gap-6 border-b border-ink/25 py-4"
                >
                  <dt className="font-sans text-sm font-medium text-muted">
                    {item.title}
                  </dt>
                  <dd className="text-right font-sans text-xl font-semibold tracking-tight">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: editorial copy */}
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-3xl font-light italic leading-tight sm:text-4xl">
              Passionate about building scalable web applications with clean
              code, modern UI, and great user experience.
            </p>

            <h3 className="mt-16 font-sans text-xl font-semibold tracking-tight">
              Aspiring Software Engineer & Full Stack Developer
            </h3>

            <div className="mt-6 max-w-xl space-y-6 text-xl leading-[1.65] text-muted">
              <p>
                B.Tech Computer Science and Engineering graduate with hands-on project experience in Python, software development, databases and IoT systems. Familiar with REST APIs, debugging, data processing, AI/ML, LLM integration, prompt engineering and Retrieval-Augmented Generation (RAG). Strong foundation in programming logic and problem-solving, with an interest in Python scripting, workflow automation and RPA technologies.
              </p>

              <p>
                Through academic and personal projects, I've gained hands-on
                experience in full-stack development, REST APIs, authentication,
                responsive UI design, and AI-powered applications. I enjoy
                writing clean, reusable code while continuously improving my
                problem-solving skills.
              </p>

              <p>
                I'm currently seeking opportunities as a Software Engineer, Full
                Stack Developer, Backend Developer, or Java Developer where I
                can contribute to impactful projects, collaborate with
                experienced teams, and continue growing as a developer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
