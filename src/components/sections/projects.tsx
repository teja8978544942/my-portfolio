import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "3D E-commerce Website",
    description: "Modern e-commerce front-end with interactive 3D models to enhance user engagement.",
    url: "https://risk-it-e-3d-website.vercel.app",
    embedUrl: "https://risk-it-e-3d-website.vercel.app",
    githubUrl: null,
  },
  {
    title: "Forecast Analysis of Store",
    description: "Data-driven sales forecasting app built with Python and Streamlit, embedded for an interactive demo.",
    url: "https://teja8978544942-store-site-app-kumlnu.streamlit.app/?embed=true",
    embedUrl: "https://teja8978544942-store-site-app-kumlnu.streamlit.app/?embed=true",
    githubUrl: null,
  },
  {
    title: "Loan Default Prediction",
    description: "A machine learning model to predict loan default risk based on historical data.",
    url: null,
    embedUrl: null,
    githubUrl: "https://github.com/teja8978544942/loan-default-prediction",
    imageUrl: "https://picsum.photos/seed/loan/600/400",
    imageHint: "finance banking",
  },
  {
    title: "Telco Customer Churn Analysis",
    description: "In-depth analysis and predictive modeling of customer churn for a telecommunications company.",
    url: null,
    embedUrl: null,
    githubUrl: "https://github.com/teja8978544942/telco-customer-churn-analysis",
    imageUrl: "https://picsum.photos/seed/churn/600/400",
    imageHint: "data analysis",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-background/50">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12 font-headline text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card key={project.title} className="flex flex-col bg-card/70 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="aspect-video w-full bg-muted rounded-md overflow-hidden border">
                  {project.embedUrl ? (
                    <iframe
                      src={project.embedUrl}
                      className="w-full h-full"
                      title={project.title}
                      loading="lazy"
                      allowFullScreen
                    />
                  ) : project.imageUrl ? (
                    <Image 
                      src={project.imageUrl}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                      data-ai-hint={project.imageHint}
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                      No preview available
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter className="gap-4">
                {project.url && (
                  <Button asChild variant="outline">
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      View Live Site <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
                {project.githubUrl && (
                  <Button asChild variant={project.url ? "secondary" : "outline"}>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                       <Github className="mr-2 h-4 w-4" />
                      View on GitHub
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;