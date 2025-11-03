import { experiences } from "@/lib/data";

export default function Experience() {
  const getSkillColor = (index: number) => {
    const colors = [
      "bg-blue-100 text-blue-800",
      "bg-green-100 text-green-800", 
      "bg-purple-100 text-purple-800"
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="experience" className="py-20 bg-linkedin-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-linkedin-dark mb-4">Professional Experience</h2>
          <div className="w-24 h-1 bg-linkedin-blue mx-auto"></div>
        </div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-linkedin-blue hidden md:block"></div>
          
          {experiences.map((experience, index) => (
            <div key={experience.id} className="relative flex items-start mb-12 md:ml-16">
              <div className="absolute -left-20 top-2 w-4 h-4 bg-linkedin-blue rounded-full border-4 border-white shadow-lg hidden md:block"></div>
              <div className="bg-white p-8 rounded-xl shadow-lg w-full hover:shadow-xl transition-shadow" data-testid={`card-experience-${experience.id}`}>
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-linkedin-dark mb-2" data-testid={`text-title-${experience.id}`}>
                      {experience.title}
                    </h3>
                    <h4 className="text-lg font-semibold text-linkedin-blue mb-2" data-testid={`text-company-${experience.id}`}>
                      {experience.company}
                    </h4>
                    <p className="text-gray-600" data-testid={`text-location-${experience.id}`}>
                      {experience.location}
                    </p>
                  </div>
                  <div className="bg-linkedin-light px-4 py-2 rounded-lg mt-4 lg:mt-0">
                    <span className="text-sm font-medium text-linkedin-dark" data-testid={`text-duration-${experience.id}`}>
                      {experience.duration}
                    </span>
                  </div>
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed" data-testid={`text-description-${experience.id}`}>
                  {experience.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {experience.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getSkillColor(index)}`}
                      data-testid={`tag-skill-${experience.id}-${skillIndex}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
