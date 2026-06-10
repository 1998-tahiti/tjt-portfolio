import { useState } from "react";
import { ChevronDown } from "lucide-react";

const experiences = [
  {
    period: "Sep 2025 — Dec 2025",
    role: "Course Assistant / Grader",
    company: "New York University",
    description:
      "Evaluated graduate-level DSP lab work for 40+ students, including real-time audio I/O, buffering, FFT/STFT analysis, filtering, and NumPy-based signal processing workflows.",
    technologies: ["Python", "NumPy", "PyAudio", "FFT/STFT", "DSP"],
    current: false,
  },
  {
    period: "Mar 2024 — Aug 2024",
    role: "IS Auditor / Software Developer",
    company: "United Commercial Bank PLC",
    description:
      "Digitized banking IT audit workflows by building an ASP.NET MVC system for standardized audit reports, real-time dashboards, and improved coordination for 100+ auditors.",
    technologies: ["ASP.NET MVC", "C#", "Oracle", "Dashboards", "Automation"],
    current: false,
  },
  {
    period: "Sep 2023 — Jan 2024",
    role: "Java Developer",
    company: "Orbund LLC",
    description:
      "Developed backend services for a production student information system, working with Spring Boot, QuickFIX, API integration, Agile workflows, and code reviews.",
    technologies: ["Java", "Spring Boot", "QuickFIX", "REST APIs", "Agile"],
    current: false,
  },
  {
    period: "Dec 2022 — Aug 2023",
    role: "Adjunct Faculty, CSE",
    company: "BRAC University",
    description:
      "Taught undergraduate courses in Microprocessors, Digital Logic Design, and Systems Analysis and Design across 3 semesters, instructing approximately 450+ students.",
    technologies: ["Teaching", "Microprocessors", "Digital Logic", "CSE"],
    current: false,
  },
  {
    period: "Jun 2022 — Nov 2022",
    role: "Software Development Intern",
    company: "MIR Info Systems Ltd.",
    description:
      "Developed Django applications and backend ERP modules using Python, Odoo ORM, and PostgreSQL, while integrating frontend views with HTML, CSS, Bootstrap, XML, JavaScript, and TypeScript.",
    technologies: ["Python", "Odoo", "PostgreSQL", "Django", "Bootstrap"],
    current: false,
  },
];

export const Experience = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-28 bg-gradient-to-b from-background via-[#EAFBFB] via-40% to-[#EDE2FF]"
    >
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-sm font-medium tracking-wider uppercase text-teal-600">
            Career Journey
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-slate-900">
            Experience that{" "}
            <span className="font-serif italic font-normal text-[#7F00FF]">
              speaks volumes.
            </span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-7xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-teal-400 via-teal-200 to-transparent md:-translate-x-1/2" />

          <div>
            {experiences.map((exp, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className="relative grid md:grid-cols-2 gap-4 items-start mb-5 md:mb-0"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-1/2 top-2 w-4 h-4 rounded-full bg-teal-500 -translate-x-1/2 ring-8 ring-[#EAFBFB] z-10">
                    {exp.current && (
                      <span className="absolute inset-0 rounded-full bg-teal-500 animate-ping opacity-70" />
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className={`pl-16 md:pl-0 ${
                      idx % 2 === 0
                        ? "md:pr-6"
                        : "md:col-start-2 md:pl-6"
                    }`}
                  >
                    <div
                      onClick={() =>
                        setOpenIndex(isOpen ? null : idx)
                      }
                      className="
                        cursor-pointer
                        rounded-3xl
                        bg-[#34545A]/80
                        border border-teal-300/20
                        backdrop-blur-xl
                        p-5
                        transition-all
                        duration-500
                        hover:-translate-y-1
                        hover:border-teal-300/40
                        hover:shadow-[0_20px_50px_rgba(20,184,166,0.15)]
                      "
                    >
                      <div className="flex justify-between items-start gap-6">
                        <div>
                          <span className="text-sm font-medium text-teal-400">
                            {exp.period}
                          </span>

                          <h3 className="text-2xl font-semibold mt-1 text-white">
                            {exp.role}
                          </h3>

                          <p className="text-white/70 mt-1">
                            {exp.company}
                          </p>
                        </div>

                        <ChevronDown
                          className={`text-white/70 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </div>

                      {/* Expand */}
                      {/* Tags - always visible */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        {exp.technologies.map((tech, techIdx) => (
                          <span
                            key={techIdx}
                            className="
                              px-3 py-1
                              rounded-full
                              text-xs
                              bg-[#1B3035]
                              text-white/90
                              border border-white/10
                            "
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Expand - description only */}
                      <div
                        className={`grid transition-all duration-500 ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100 mt-5"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-white/85 leading-relaxed text-sm">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Empty side for zigzag */}
                  <div
                    className={`hidden md:block ${
                      idx % 2 === 0 ? "" : "md:col-start-1 md:row-start-1"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};