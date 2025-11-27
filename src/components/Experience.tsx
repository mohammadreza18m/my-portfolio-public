const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 bg-card/50">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12 animate-fade-in">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Work <span className="text-primary">Experience</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Building impactful systems at scale
            </p>
          </div>
          
          <div className="relative pl-8 border-l-2 border-primary/30">
            {/* Timeline dot */}
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50"></div>
            
            <div className="space-y-6">
              <div className="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Full-Stack Developer</h3>
                  <p className="text-xl text-primary font-semibold">ISIRAN</p>
                </div>
                <span className="px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20">
                  2023 - 2025
                </span>
              </div>
              
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I began my career by applying UI design to web applications for the Ministry of Education 
                  (Amoozesh va Parvaresh), focusing on creating clear, usable interfaces for large numbers of users. 
                  Shortly after, I collaborated in a two-person team to fully develop the "Jazb va Estekhdam (KARA)" 
                  recruitment super application, handling both front-end and back-end development and gaining my first 
                  hands-on experience with production systems at scale.
                </p>
                
                <p>
                  Over time, I contributed to and often led development on a range of impactful, nationwide projects, 
                  including: "Mosharekat-Ha" super application for public participation and donations. In these projects 
                  I worked end-to-end across frontend (React), backend (.NET and Node.js), and databases (PostgreSQL, MS SQL, 
                  Redis, CouchDB), and became deeply involved with event-driven architectures using Kafka, as well as 
                  production infrastructure with Nginx and Docker.
                </p>
                
                <div className="bg-secondary/50 rounded-xl p-6 border border-primary/10 my-6">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Key Projects:</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Ministry of Education web applications serving millions</li>
                    <li>"Jazb va Estekhdam (KARA)" recruitment super application</li>
                    <li>"Mosharekat-Ha" public participation platform</li>
                    <li>Teacher ranking and HR systems</li>
                    <li>Secure Windows-based quarantine application for nationwide exams</li>
                    <li>BPMS-style workflow engine for education-sector processes</li>
                  </ul>
                </div>
                
                <p>
                  In response to company needs and shifting resources, I took on responsibilities beyond pure development — 
                  acting as a product manager, team lead and technical lead across many of these initiatives. I gathered 
                  requirements from stakeholders, prioritised roadmaps, mentored developers, and helped organise the team 
                  using agile practices such as Scrum, keeping morale high and collaboration productive while delivering 
                  large-scale, high-impact systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
