import { Badge } from "@/components/ui/badge";

const skills = [
  { name: "React JS", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Tailwind", category: "frontend" },
  { name: "Node JS", category: "backend" },
  { name: ".NET", category: "backend" },
  { name: "C#", category: "backend" },
  { name: "C++", category: "backend" },
  { name: "Microservices", category: "architecture" },
  { name: "Kafka", category: "architecture" },
  { name: "Docker", category: "devops" },
  { name: "PostgreSQL", category: "database" },
  { name: "MySQL", category: "database" },
];

const categoryColors = {
  frontend: "bg-primary/20 text-primary border-primary/30",
  backend: "bg-accent/20 text-accent border-accent/30",
  architecture: "bg-secondary/80 text-foreground border-border",
  devops: "bg-primary/10 text-primary border-primary/20",
  database: "bg-accent/10 text-accent border-accent/20",
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12 animate-fade-in">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Technical <span className="text-primary">Skills</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Technologies and tools I work with to build scalable applications
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <div 
                key={skill.name}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Badge 
                  variant="outline" 
                  className={`px-6 py-3 text-base font-medium transition-all hover:scale-105 hover:shadow-lg ${
                    categoryColors[skill.category as keyof typeof categoryColors]
                  }`}
                >
                  {skill.name}
                </Badge>
              </div>
            ))}
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="p-6 bg-card rounded-2xl border border-primary/20 hover:border-primary/40 transition-colors">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Performance</h3>
              <p className="text-muted-foreground">
                Optimizing applications for speed and scalability at national scale
              </p>
            </div>
            
            <div className="p-6 bg-card rounded-2xl border border-primary/20 hover:border-primary/40 transition-colors">
              <div className="text-4xl mb-3">🏗️</div>
              <h3 className="text-xl font-semibold mb-2">Architecture</h3>
              <p className="text-muted-foreground">
                Designing robust microservices and event-driven systems
              </p>
            </div>
            
            <div className="p-6 bg-card rounded-2xl border border-primary/20 hover:border-primary/40 transition-colors">
              <div className="text-4xl mb-3">👥</div>
              <h3 className="text-xl font-semibold mb-2">Leadership</h3>
              <p className="text-muted-foreground">
                Leading teams and mentoring developers on complex projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
