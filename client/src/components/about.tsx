import { CheckCircle } from "lucide-react";
import { profileData } from "@/lib/data";

export default function About() {
  const coreValues = [
    "Excellence in Execution",
    "Continuous Learning",
    "Team Collaboration",
    "Innovation Focus"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-linkedin-dark mb-4">About Me</h2>
          <div className="w-24 h-1 bg-linkedin-blue mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-2xl font-semibold mb-6 text-linkedin-dark">Professional Summary</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                With over {profileData.yearsExperience} years of experience in product management and digital strategy, 
                I have developed a comprehensive skill set that spans strategic planning, team leadership, and innovative 
                problem-solving. My career has been defined by a commitment to excellence and a passion for driving meaningful results.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                I specialize in digital transformation and product strategy, having successfully led numerous projects 
                that have delivered significant value to organizations. My approach combines analytical thinking with 
                creative solutions to tackle complex challenges.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-linkedin-blue mb-2" data-testid="text-years-experience">
                    {profileData.yearsExperience}+
                  </div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-linkedin-blue mb-2" data-testid="text-projects-completed">
                    {profileData.projectsCompleted}+
                  </div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-linkedin-light p-6 rounded-xl">
              <h4 className="font-semibold text-linkedin-dark mb-4">Core Values</h4>
              <ul className="space-y-3">
                {coreValues.map((value, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="h-5 w-5 text-success-green mr-3" />
                    {value}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h4 className="font-semibold text-linkedin-dark mb-4">Quick Facts</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium" data-testid="text-location">{profileData.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Languages:</span>
                  <span className="font-medium" data-testid="text-languages">
                    {profileData.languages.join(", ")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Availability:</span>
                  <span className="font-medium text-success-green">Open to Work</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
