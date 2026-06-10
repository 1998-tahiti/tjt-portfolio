import { Button } from "@/components/Button";
import { Menu , X} from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#", label: "Home" },
   { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
  
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-5">
      <nav className="container mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-bold tracking-tight text-white hover:text-primary"
        >
          TJT<span className="text-primary">.</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
        {/* Navigation */}
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">

            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                className="
                  px-4
                  py-2
                  text-sm
                  text-white/80
                  hover:text-white
                  rounded-full
                  hover:bg-white/10
                "
              >
                {link.label}
              </a>
            ))}

          </div>
        </div>

        {/* Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-medium text-black hover:bg-gray-100 transition-colors"
          >
            Contact Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground cursor-pointer" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
        {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link, index) => (
            <a
              href={link.href}
              key={index}
              className="text-lg text-muted-foreground hover:text-foreground py-2">
              {link.label}
            </a>
          ))}
            <a href="#contact">
              <Button
                className="bg-white text-black hover:bg-gray-100"
              >
                Contact Me
              </Button>
            </a>
          </div>
        </div>
        )}
    </header>
  );
};