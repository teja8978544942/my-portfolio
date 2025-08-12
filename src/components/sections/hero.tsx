import Image from "next/image";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-20">
      <div className="container text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
          Tejeswar Nadisetti
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-primary font-medium drop-shadow-[0_0_10px_hsl(var(--primary))]">
          AI/ML Engineer
        </p>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          Aspiring AI/ML Engineer with a passion for building intelligent systems and solving complex problems.
        </p>
      </div>
    </section>
  );
};

export default Hero;
