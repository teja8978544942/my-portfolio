import Image from "next/image";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-20">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="font-headline text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            Tejeswar Nadisetti
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-primary font-medium drop-shadow-[0_0_10px_hsl(var(--primary))]">
            AI/ML Engineer
          </p>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
            Aspiring AI/ML Engineer with a passion for building intelligent systems and solving complex problems.
          </p>
        </div>
        <div className="flex justify-center">
            <Image 
                src="https://i.postimg.cc/qvZJFhgK/123.jpg"
                alt="Tejeswar Nadisetti"
                width={500}
                height={500}
                className="rounded-full shadow-2xl shadow-primary/30 border-4 border-primary/50 object-cover aspect-square"
                data-ai-hint="developer portrait"
            />
        </div>
      </div>
    </section>
  );
};

export default Hero;
