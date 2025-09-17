"use client";

import { Download, Code } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const navLinks = [
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Certifications", href: "#certifications" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 font-bold text-lg text-primary hover:text-primary/80 transition-colors">
          <Code className="h-6 w-6" />
          <span className="font-headline">TN</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
              {link.name}
            </a>
          ))}
        </nav>
        <Button asChild>
          <a href="https://drive.google.com/file/d/1nsLV0Yn_fJVky0nmyqEeOgxHlglexLYi/view?usp=drive_link" download="Tejeswar_Nadisetti_Resume.pdf">
            <Download className="mr-2 h-4 w-4" />
            Download Resume
          </a>
        </Button>
      </div>
    </header>
  );
};

export default Header;
