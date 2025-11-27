import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "mohamadrezadevelop1984@gmail.com",
      href: "mailto:mohamadrezadevelop1984@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+98 933 636 5224",
      href: "tel:+989336365224",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "mohammadreza-abdollahpour-dev1984",
      href: "https://linkedin.com/in/mohammadreza-abdollahpour-dev1984",
    },
  ];

  return (
    <section id="contact" className="py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-12 animate-fade-in text-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Let's <span className="text-primary">Connect</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              I'm always open to discussing new projects and opportunities
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 bg-card rounded-2xl border border-primary/20 hover:border-primary/60 transition-all hover:scale-105 group"
                >
                  <Icon className="h-8 w-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-foreground mb-2">{item.label}</h3>
                  <p className="text-sm text-muted-foreground break-words">{item.value}</p>
                </a>
              );
            })}
          </div>
          
          <div className="pt-8">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              onClick={() => window.location.href = "mailto:mohamadrezadevelop1984@gmail.com"}
            >
              <Mail className="mr-2 h-5 w-5" />
              Send me an email
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
