import { useEffect, useRef, useState } from "react";
import { Lightbulb, MessageCircle, Puzzle, Handshake } from "lucide-react";
import { tools } from "@/lib/data";

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5, rootMargin: '0px 0px -50px 0px' }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const softSkillIcons = [
    { icon: Lightbulb, name: "Leadership" },
    { icon: MessageCircle, name: "Communication" },
    { icon: Puzzle, name: "Problem Solving" },
    { icon: Handshake, name: "Negotiation" }
  ];

  return (
    <section id="skills" className="py-20 bg-white" ref={skillsRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-linkedin-dark mb-4">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-linkedin-blue mx-auto"></div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold mb-12 text-linkedin-dark text-center">Core Competencies</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {softSkillIcons.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.name}
                  className="bg-linkedin-light p-8 rounded-lg text-center hover:bg-blue-50 transition-colors cursor-pointer"
                  data-testid={`competency-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="text-linkedin-blue text-4xl mb-4 mx-auto" />
                  <div className="font-medium text-linkedin-dark text-lg">{item.name}</div>
                </div>
              );
            })}
          </div>

          <h4 className="text-2xl font-semibold mb-8 text-linkedin-dark text-center">Tools & Technologies</h4>
          <div className="flex flex-wrap gap-4 justify-center">
            {tools.map((tool, index) => (
              <span
                key={tool}
                className="bg-white border-2 border-linkedin-light px-6 py-3 rounded-full text-base font-medium text-linkedin-dark hover:border-linkedin-blue transition-colors cursor-pointer"
                data-testid={`tool-${tool.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
