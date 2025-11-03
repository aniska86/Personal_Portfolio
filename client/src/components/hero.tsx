import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profileData } from "@/lib/data";
import profilePhoto from "@assets/IMG_5211_1756142148976.jpeg";
import resumePdf from "@assets/Aniska_Johnson_Resume_1760897065502.pdf";

export default function Hero() {
  const handleDownloadResume = () => {
    // Trigger resume download
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Aniska_Johnson_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-purple-600 to-purple-800 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Google Certified IT Professional with{" "}
              <span className="text-purple-200">10+ Years Customer Excellence</span>
            </h1>
            <p className="text-xl mb-8 text-purple-100 leading-relaxed">
              {profileData.summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleDownloadResume}
                className="bg-white text-linkedin-blue px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                data-testid="button-download-resume"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
              <Button
                onClick={scrollToContact}
                variant="outline"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-linkedin-blue transition-colors"
                data-testid="button-contact"
              >
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
            </div>
          </div>
          <div className="animate-slide-up">
            <img
              src={profilePhoto}
              alt="Professional headshot"
              className="rounded-full w-80 h-80 object-cover mx-auto shadow-2xl border-8 border-white/20"
              data-testid="img-profile"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
