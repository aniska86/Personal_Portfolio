import { Calendar } from "lucide-react";
import { projects } from "@/lib/data";

export default function Portfolio() {
  const getTagColor = (index: number) => {
    const colors = [
      "bg-linkedin-blue text-white",
      "bg-success-green text-white",
      "bg-purple-500 text-white",
      "bg-orange-500 text-white"
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-linkedin-dark mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-linkedin-blue mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="bg-linkedin-light p-8 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              data-testid={`card-project-${project.id}`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="rounded-lg w-full h-48 object-cover mb-6"
                data-testid={`img-project-${project.id}`}
              />
              <h3 className="text-xl font-bold text-linkedin-dark mb-3" data-testid={`text-project-title-${project.id}`}>
                {project.title}
              </h3>
              <p className="text-gray-700 mb-4 leading-relaxed" data-testid={`text-project-description-${project.id}`}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getTagColor(index)}`}
                    data-testid={`tag-project-${project.id}-${tagIndex}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="text-sm text-gray-600">
                <Calendar className="inline mr-2 h-4 w-4" />
                <span data-testid={`text-project-date-${project.id}`}>{project.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
