import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award } from "lucide-react";

const certifications = [
  { name: "GenAI Data Analytics", issuer: "TATA Forage" },
  { name: "Intro to AI", issuer: "Applied Technology" },
  { name: "Foundations of Prompt Engineering", issuer: "AWS Training & Certification" },
  { name: "Data Analysis using Python", issuer: "APSSDC" },
  { name: "AI-ML Virtual Internship", issuer: "AICTE" },
  { name: "AI for Beginners", issuer: "HP LIFE" },
  { name: "AI and Career Empowerment", issuer: "University of Maryland Robert H. Smith School of Business" },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-background/50">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12 font-headline text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]">Certifications</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <Card key={cert.name} className="bg-card/70 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                <Award className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle className="text-base">{cert.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
