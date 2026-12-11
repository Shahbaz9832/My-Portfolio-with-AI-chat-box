const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["C", "C++", "JavaScript"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "GSAP"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST API"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "MySQL", "Mongoose"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Vercel", "Netlify", "Google Colab"],
  },
  {
    title: "AI & Computer Vision",
    skills: ["YOLOv8", "OpenCV", "PyTorch", "TensorFlow Lite", "ESP32-CAM"],
  },
  {
    title: "Core Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-t border-ink px-6 py-24 sm:px-10 lg:py-32 xl:scroll-mt-0 xl:px-14"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Heading row */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="cond-md text-[length:clamp(3rem,8vw,7rem)] font-bold leading-[0.9] tracking-tight lg:col-span-7">
            Technical Skills
          </h2>
          <p className="max-w-md text-xl leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
            A collection of technologies, programming languages, frameworks,
            and tools that I use to build scalable and modern web applications.
          </p>
        </div>

        {/* Stack index */}
        <ul className="skill-list mt-16 border-t border-ink lg:mt-24">
          {skillCategories.map((category) => (
            <li
              key={category.title}
              className="skill-row grid gap-3 border-b border-ink/25 py-7 transition-opacity duration-300 md:grid-cols-12 md:gap-8 md:py-9"
            >
              <h3 className="font-sans text-2xl font-semibold tracking-tight md:col-span-4 lg:text-3xl">
                {category.title}
              </h3>

              <ul className="comma-list text-xl leading-snug md:col-span-8 md:pt-1 md:text-2xl">
                {category.skills.map((skill) => (
                  <li key={skill}>
                    <span className="hl">{skill}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
