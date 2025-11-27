const About = () => {
  return (
    <section id="about" className="py-24 px-4 bg-card/50">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-6 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-8">
            About <span className="text-primary">Me</span>
          </h2>
          
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              My journey into computer programming began with a strong interest in technology and a desire to build. 
              I started by learning the fundamentals of coding through C++, which marked my first hands-on experience 
              in the field. Soon after, I moved into web development, beginning with WordPress and focusing on front-end 
              technologies such as HTML, CSS, JavaScript, and React — which has become one of my core strengths.
            </p>
            
            <p>
              Over time, through personal projects and professional roles, I strengthened my coding skills, embraced 
              industry standards, and honed my ability to communicate effectively within a team. This process helped 
              me develop a mindset for creative problem-solving and writing maintainable, production-ready code.
            </p>
            
            <p>
              Having built a strong frontend foundation, I later transitioned into full-stack and back-end development, 
              contributing to company .NET projects and deepening my knowledge of microservices architecture and Docker. 
              Since then, I have worked extensively with React, .NET, Node.js, PostgreSQL, MS SQL, Redis, CouchDB, Kafka, 
              and Nginx to design and operate large-scale, event-driven systems.
            </p>
            
            <p className="text-foreground font-medium">
              Most of my recent work has been on national-level platforms and workflow/BPMS-style applications serving 
              millions of users, where I have been responsible end-to-end across frontend, backend, databases, and DevOps.
            </p>
          </div>
          
          <div className="mt-12 p-8 bg-secondary/50 rounded-2xl border border-primary/10">
            <h3 className="text-xl font-semibold mb-4 text-primary">Education</h3>
            <div className="space-y-1">
              <p className="text-lg font-medium text-foreground">Bachelor of Physics</p>
              <p className="text-muted-foreground">University of Tehran</p>
              <p className="text-sm text-muted-foreground">2023</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
