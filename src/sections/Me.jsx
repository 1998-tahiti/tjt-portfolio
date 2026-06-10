import { Button } from "@/components/Button";
import {
  Download,
  Github,
  Linkedin,
  Facebook,
  ChevronDown,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";


const skills = [
  "Spring Boot",
  "ASP.NET",
  "Django",
  "Flask",
  "React",
  "Next.js",
  "TypeScript",
  "Oracle",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Figma",
  "Git",
  "GitHub Actions",
];

export const Me = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            className="absolute w-1.5 h-1.5 rounded-full opacity-80"
            style={{
              backgroundColor: "#E8FBFB",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-20 md:pt-32 pb-14 md:pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-4 md:gap-12 items-center">
          {/* left column */}
          <div className="space-y-5 md:space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" ></span>
                  Software Engineer
                
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Engineering 
                <span style={{ color: "#7F00FF" }} className="glow-text"> reliable</span>
                <br />
               software  with
                <br />
                <span className="font-serif italic font-normal text-white">
                  precision.
                </span>
              </h1>
              <p
                className="font-mono text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200"
                style={{
                  color: "#000000",
                }}
              >
                Hello! I'm Tasnia Jasim Tahiti, a Software Engineer specializing in
                Python, Spring Boot, ASP.NET, Django, React, Tailwind CSS, and TypeScript.
              </p>
            </div>

            {/* CTAS */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <a
                href="#contact"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  px-6
                  py-3
                  font-medium
                  bg-[#F8F8FC]
                  text-black
                  hover:bg-white
                  transition-all
                "
              >
                Contact Me
              </a>
              <a
                href="/resume/Tasnia_Jasim_Tahiti_Resume.pdf"
                download
              >
                <AnimatedBorderButton>
                  <Download className="w-5 h-5" />
                  Download CV
                </AnimatedBorderButton>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-md text-muted-foreground">Follow me: </span>
              {[
                {icon: Github, href: "https://github.com/1998-tahiti/"},
                {icon: Linkedin, href: "https://www.linkedin.com/in/tasnia-jasim-tahiti-3b030b217/"},
                {icon: Facebook, href: "https://www.facebook.com/tasnia.tahiti"},
                ].map((social, idx) => (
                <a key={idx}
                  href={social.href}
                  className="p-2 rounded-full bg-white/90 text-black backdrop-blur-sm hover:bg-white hover:text-primary transition-all duration-300">
                  {<social.icon/>}
                </a>
                ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relative w-full max-w-md mx-auto mt-2 md:mt-8 lg:mt-0">
          <div className="absolute -inset-8 rounded-[2.5rem] bg-white/10 blur-3xl" />
          <div className="p-[6px] rounded-[2.5rem] bg-gradient-to-br
                          from-white/50
                          via-slate-200/20
                          to-purple-200/20">
            <div className="glass rounded-[calc(2.5rem-6px)] overflow-hidden">
              <img
                src="/hero2.png"
                alt="Profile"
                className="w-full aspect-[4/5] object-cover"
              />

              {/* Stats Badge */}
              <div className="absolute top-2 left-2 z-20 rounded-2xl px-4 py-3
                              bg-white/20 backdrop-blur-xl
                              border border-white/30">
                <div className="text-3xl font-bold text-[#ffffff]">3</div>
                <div className="text-sm font-medium text-slate-700">
                  Years Exp.
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-5 right-5 z-20 rounded-2xl px-5 py-3
                              bg-white/25 backdrop-blur-xl
                              border border-white/35
                              shadow-[0_8px_30px_rgba(255,255,255,0.12)]">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-sm font-semibold text-slate-700">
                    Available for work
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
        {/* Skills Section */}
        <div className="mt-16 w-full animate-fade-in animation-delay-600">
          <p className="text-sm text-black/70 mb-4 text-center font-medium">
            Technologies I work with
          </p>

          <div className="relative overflow-hidden w-full">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#a8dadc] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#a8dadc] to-transparent z-10" />

            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-7 py-3">
                  <span className="text-lg font-bold text-black/80 hover:text-black transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        </div>

        <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        {/* <a
          href="#experience"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a> */}
      </div>
    </section>
  )
};