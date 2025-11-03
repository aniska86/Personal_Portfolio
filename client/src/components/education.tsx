import { Calendar } from "lucide-react";
import { education } from "@/lib/data";

export default function Education() {
  const degrees = education.filter(item => item.type === 'degree');
  const certifications = education.filter(item => item.type === 'certification');

  return (
    <section id="education" className="py-20 bg-linkedin-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-linkedin-dark mb-4">Education & Certifications</h2>
          <div className="w-24 h-1 bg-linkedin-blue mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-linkedin-dark">Education</h3>
            {degrees.map((edu, index) => (
              <div 
                key={edu.id} 
                className="bg-white p-6 rounded-xl shadow-lg mb-6 hover:shadow-xl transition-shadow"
                data-testid={`card-education-${edu.id}`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 ${index === 0 ? 'bg-linkedin-blue' : 'bg-success-green'} rounded-lg flex items-center justify-center text-white font-bold text-xl`}>
                    {edu.school.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-linkedin-dark mb-1" data-testid={`text-degree-${edu.id}`}>
                      {edu.degree}
                    </h4>
                    <p className={`${index === 0 ? 'text-linkedin-blue' : 'text-success-green'} font-semibold mb-2`} data-testid={`text-school-${edu.id}`}>
                      {edu.school}
                    </p>
                    <p className="text-gray-600 text-sm mb-2" data-testid={`text-duration-${edu.id}`}>
                      {edu.duration}
                    </p>
                    <p className="text-gray-700 text-sm" data-testid={`text-description-${edu.id}`}>
                      {edu.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-linkedin-dark">Professional Certifications</h3>
            {certifications.map((cert) => (
              <div 
                key={cert.id} 
                className="bg-white p-6 rounded-xl shadow-lg mb-4 hover:shadow-xl transition-shadow"
                data-testid={`card-certification-${cert.id}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-lg text-linkedin-dark" data-testid={`text-cert-name-${cert.id}`}>
                    {cert.degree}
                  </h4>
                  <span className="bg-linkedin-blue text-white px-3 py-1 rounded-full text-xs font-medium">
                    Verified
                  </span>
                </div>
                <p className="text-linkedin-blue font-semibold mb-2" data-testid={`text-cert-issuer-${cert.id}`}>
                  {cert.school}
                </p>
                <div className="flex items-center text-gray-600 text-sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  <span data-testid={`text-cert-date-${cert.id}`}>{cert.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
