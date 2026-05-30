import { Outlet, Link, useLocation } from "react-router";
import { Heart, Users, Mail, Calendar, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-emerald-600" fill="currentColor" />
              <div>
                <h1 className="font-bold text-xl text-gray-900">InAmigos Foundation</h1>
                <p className="text-xs text-emerald-600">Making a Difference</p>
              </div>
            </Link>

            <nav className="hidden md:flex gap-8">
              <Link
                to="/"
                className={`transition-colors ${isActive("/") && location.pathname === "/" ? "text-emerald-600 font-semibold" : "text-gray-600 hover:text-emerald-600"}`}
              >
                Home
              </Link>
              <Link
                to="/projects"
                className={`transition-colors ${isActive("/projects") ? "text-emerald-600 font-semibold" : "text-gray-600 hover:text-emerald-600"}`}
              >
                Projects
              </Link>
              <Link
                to="/impact"
                className={`transition-colors ${isActive("/impact") ? "text-emerald-600 font-semibold" : "text-gray-600 hover:text-emerald-600"}`}
              >
                Impact
              </Link>
              <Link
                to="/contact"
                className={`transition-colors ${isActive("/contact") ? "text-emerald-600 font-semibold" : "text-gray-600 hover:text-emerald-600"}`}
              >
                Contact
              </Link>
            </nav>

            <div className="flex gap-3">
              <Link
                to="/donate"
                className="bg-emerald-600 text-white px-6 py-2 rounded-full hover:bg-emerald-700 transition-colors"
              >
                Donate
              </Link>
              <Link
                to="/volunteer"
                className="border-2 border-emerald-600 text-emerald-600 px-6 py-2 rounded-full hover:bg-emerald-50 transition-colors"
              >
                Volunteer
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-6 h-6 text-emerald-500" fill="currentColor" />
                <h3 className="font-bold text-white">InAmigos Foundation</h3>
              </div>
              <p className="text-sm">
                Empowering communities and creating lasting change through sustainable initiatives.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-emerald-500 transition-colors">About</Link></li>
                <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">Contact</Link></li>
                <li><Link to="/projects" className="hover:text-emerald-500 transition-colors">Events</Link></li>
                <li><Link to="/volunteer" className="hover:text-emerald-500 transition-colors">Volunteers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Get Involved</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/donate" className="hover:text-emerald-500 transition-colors">Donate</Link></li>
                <li><Link to="/volunteer" className="hover:text-emerald-500 transition-colors">Become a Volunteer</Link></li>
                <li><Link to="/projects" className="hover:text-emerald-500 transition-colors">Our Projects</Link></li>
                <li><Link to="/impact" className="hover:text-emerald-500 transition-colors">Our Impact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Connect With Us</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 InAmigos Foundation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
