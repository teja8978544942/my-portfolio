import { Badge } from "@/components/ui/badge";
import { BrainCircuit, BarChart3, Cpu, Terminal, Database } from "lucide-react";

const PythonIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
        <title>Python</title>
        <path d="M12.23.2c-2.3.06-4.53.6-6.62 1.63-3.9 1.92-6.2 5.2-6.6 9.33-.35 3.63.74 7.23 3.14 9.93 2.5 2.8 6.05 4.3 9.85 4.3 2.3.06 4.53-.6 6.62-1.63 3.9-1.92 6.2-5.2 6.6-9.33.35-3.63-.74-7.23-3.14-9.93-2.5-2.8-6.05-4.3-9.85-4.3zm5.32 6.13c1.7.02 2.92 1.03 2.92 2.4v.08c0 1.1-.6 1.98-1.53 2.3l1.53 2.29v.15H18.4l-1.45-2.2zM9.75 6.32c1.7.02 2.92 1.03 2.92 2.4v.08c0 1.1-.6 1.98-1.53 2.3l1.53 2.29v.15H10.6l-1.45-2.2zM8.12 9.05c0-.9.7-.98 1.48-.98h.22c.98 0 1.5.48 1.5 1.22 0 .85-.52 1.25-1.5 1.25h-.2c-.82 0-1.5-.1-1.5-.5zm8.12 0c0-.9.7-.98 1.48-.98h.22c.98 0 1.5.48 1.5 1.22 0 .85-.52 1.25-1.5 1.25h-.2c-.82 0-1.5-.1-1.5-.5zm-7.75 4.5h4.88v1.3H9.27v1.22h3.9v1.3H9.27v1.5h-1.6v-6.9zM16.4 13.55h1.6v6.9h-1.6v-6.9z"/>
    </svg>
)

const skills = [
  { name: "Natural Language Processing", icon: <BrainCircuit className="h-5 w-5" /> },
  { name: "Data Visualization", icon: <BarChart3 className="h-5 w-5" /> },
  { name: "Machine Learning", icon: <Cpu className="h-5 w-5" /> },
  { name: "Python", icon: <PythonIcon className="h-5 w-5 fill-current" /> },
  { name: "Prompt Engineering", icon: <Terminal className="h-5 w-5" /> },
  { name: "Data Analysis", icon: <Database className="h-5 w-5" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12 font-headline text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <Badge key={skill.name} variant="outline" className="text-lg py-2 px-4 border-primary/30 bg-primary/10 text-primary flex items-center gap-2 hover:bg-primary/20 transition-all cursor-default">
              {skill.icon}
              <span>{skill.name}</span>
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
