import { profileData } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="font-bold text-xl text-linkedin-blue mb-2">{profileData.name}</div>
            <div className="text-gray-400 text-sm">Professional Excellence in Action</div>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
            <div className="text-gray-400 text-sm">© 2024 All rights reserved</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
