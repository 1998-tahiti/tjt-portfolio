import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const ProjectSlideshow = ({ images, title, delay = 3000 }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, delay);

    return () => clearInterval(interval);
  }, [images, delay]);

  return (
    <div className="relative overflow-hidden h-[300px] md:h-[430px]">
      <img
        src={images[current]}
        alt={title}
        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

      {images.length > 1 && (
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === current
                  ? "w-6 bg-white"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};


const projects = [
  {
    title: "The Monroe Ledger",
    description:
      "A resident portal built with React and Tailwind CSS where residents can manage rent, packages, maintenance requests, events, announcements, and community updates through a clean, responsive dashboard interface optimized for desktop and mobile devices.",
    images: [
      "/projects/monroe/1.png",
      "/projects/monroe/2.png",
      "/projects/monroe/3.png",
      "/projects/monroe/4.png",
      "/projects/monroe/5.png",
    ],
    tags: ["React",
        "Tailwind CSS",
        "Context API",
        "Dashboard",
        "Responsive UI"],
    link: "https://github.com/1998-tahiti/residentPortal",
    github: "#",
  },
  {
    title: "ChatFreely",
    description:
      "A real-time private chat room application built with Spring Boot and WebSocket. Users can create rooms, join with unique codes, and exchange live messages with real-time notifications.",
    images: [
      "/projects/chatfreely/1.png",
      "/projects/chatfreely/2.png",
      "/projects/chatfreely/3.png",
    ],
    tags: [
            "Spring Boot",
            "WebSocket",
            "STOMP",
            "Real-Time Chat",
            "Maven",
          ],
    link: "https://github.com/1998-tahiti/chatfreely",
    github: "#",
  },
  {
    title: "Elegant Events",
    description:
      "An event planning platform built with ASP.NET MVC and .NET Framework where users can register events, manage guest lists, and view upcoming, ongoing, and previous events through a responsive and user-friendly interface.",
    images: [
      "/projects/events/1.png",
      "/projects/events/2.png",
      "/projects/events/3.png",
      "/projects/events/4.png",
    ],
    tags: ["ASP.NET MVC", ".NET Framework", "C#", "Razor", "SQL", "Bootstrap", "CSS"],
    link: "https://github.com/1998-tahiti/eventPlanner",
    github: "#",
  },
  {
    title: "Live Audio Synthesizer",
    description:
      "A real-time audio synthesis and DSP application built with Flask and SocketIO. It supports low-latency audio streaming, Karplus-Strong plucked-string synthesis, vibrato modulation, and interactive web controls.",
    images: [
      "/projects/audio/1.png",
      "/projects/audio/2.png",
    ],
    tags: ["Python", "Flask", "SocketIO", "DSP", "PyAudio","Real-Time Audio"],
    link: "https://github.com/1998-tahiti/LiveAudioSynthesizer",
    github: "#",
  },
];

export const Projects = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-16 py-12 relative overflow-hidden bg-gradient-to-b from-[#EDE2FF] via-[#F8F8FC] via-20% to-[#EAFBFB]"
    >
      <div className="absolute -bottom-32 left-0 right-0 h-64 bg-[#CDEFEF]/50 blur-3xl" />
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="max-w-[1700px] mx-auto px-10 md:px-4 relative z-10">

        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-6">
          <p className="text-sm uppercase tracking-[0.35em] text-[#04D0BA] font-bold mb-3 animate-fade-in">
            Website & Software Projects
          </p>

          <h2 className="text-2xl md:text-5xl font-bold mt-1 mb-3 animate-fade-in animation-delay-100 text-[#7F00FF]">
            Projects that
            <span className="font-serif italic font-normal text-black">
              {" "}
              make an impact.
            </span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-20 w-full">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1 relative mb-5 md:mb-0"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <ProjectSlideshow images={project.images} title={project.title} />

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h3 className="text-2xl font-semibold text-[#04D0BA] group-hover:text-[#35E5D2] transition-colors">
                      {project.title}
                    </h3>
                  </a>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    <ArrowUpRight
                      className="w-5 h-5 text-white hover:text-[#04D0BA] hover:translate-x-1 hover:-translate-y-1 transition-all"
                    />
                  </a>
                </div>

                <p className="text-muted-foreground text-base leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        {/* <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div> */}
      </div>
    </section>
  );
};
