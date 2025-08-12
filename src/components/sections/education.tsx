const education = [
  {
    institution: "Aditya Institute of Technology & Management, Tekkali",
    period: "2021 - Present",
    degree: "Bachelor of Technology in CSE",
  },
  {
    institution: "Sri Chaitanya Junior College, Anakapalli",
    period: "2019 - 2021",
    degree: "Intermediate Education",
  },
  {
    institution: "D.A.V. Public School, Anakapalli",
    period: "2019",
    degree: "High School",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-16 font-headline text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]">Education</h2>
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-0.5 bg-border"></div>
          {education.map((item, index) => (
            <div key={item.institution} className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
              <div className="w-5/12"></div>
              <div className="z-10 flex items-center justify-center w-8 h-8 bg-primary rounded-full ring-4 ring-background">
                <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
              </div>
              <div className={`w-5/12 px-4 py-3 bg-card/70 backdrop-blur-sm border border-border/50 rounded-lg shadow-md ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <p className="font-bold text-foreground">{item.institution}</p>
                <p className="text-sm text-muted-foreground">{item.degree}</p>
                <p className="text-xs text-secondary-foreground mt-1">{item.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
