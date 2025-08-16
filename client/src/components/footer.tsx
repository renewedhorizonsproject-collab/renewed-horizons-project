import { Link } from "wouter";
import { Home, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <Home className="text-primary text-2xl mr-3" />
              <span className="font-bold text-xl">Colorado Tiny Homes Initiative</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Building hope and creating homes for those experiencing homelessness. Every donation builds a brighter future for our community.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition duration-200">
                <i className="fab fa-facebook text-2xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition duration-200">
                <i className="fab fa-twitter text-2xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition duration-200">
                <i className="fab fa-instagram text-2xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition duration-200">
                <i className="fab fa-linkedin text-2xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-300 hover:text-primary transition duration-200">Home</Link></li>
              <li><Link href="/mission" className="text-gray-300 hover:text-primary transition duration-200">Our Mission</Link></li>
              <li><Link href="/donate" className="text-gray-300 hover:text-primary transition duration-200">Donate</Link></li>
              <li><Link href="/updates" className="text-gray-300 hover:text-primary transition duration-200">Progress Updates</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-primary transition duration-200">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Information</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-primary transition duration-200">Financial Reports</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition duration-200">Volunteer</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition duration-200">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition duration-200">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="md:flex justify-between items-center">
            <div className="text-gray-300 mb-4 md:mb-0">
              <p>&copy; 2024 Colorado Tiny Homes Initiative. All rights reserved.</p>
              <p className="text-sm">EIN: [Tax ID Number] | 501(c)(3) Nonprofit Organization</p>
            </div>
            <div className="flex items-center">
              <Shield className="text-primary mr-2" />
              <span className="text-sm text-gray-300">Secure donations processed by trusted partners</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
