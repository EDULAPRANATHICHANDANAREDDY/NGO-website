import { Link } from "react-router";
import { Heart, Users, TrendingUp, FolderOpen, Mail, ArrowRight } from "lucide-react";

export function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-emerald-900 to-emerald-700 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBlbXBvd2VybWVudCUyMHNvY2lhbCUyMGltcGFjdHxlbnwxfHx8fDE3ODAxMjIyNTh8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Empowering Communities
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-50">
              Join us in making a difference through sustainable initiatives and community-driven change
            </p>
            <div className="flex gap-4">
              <Link
                to="/donate"
                className="bg-white text-emerald-600 px-8 py-3 rounded-full font-semibold hover:bg-emerald-50 transition-colors flex items-center gap-2"
              >
                Donate Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/volunteer"
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-emerald-600 transition-colors"
              >
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Overview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How We Make a Difference
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore the ways you can connect with InAmigos Foundation and contribute to meaningful change
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1: Donate */}
            <Link
              to="/donate"
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-transparent hover:border-emerald-500"
            >
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-emerald-600" fill="currentColor" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Donate Us</h3>
              <p className="text-gray-600 mb-6">
                Allows users to contribute funds easily and support NGO activities through secure and transparent donation channels.
              </p>
              <div className="bg-emerald-600 text-white px-6 py-3 rounded-full text-center font-semibold hover:bg-emerald-700 transition-colors">
                Donate Now
              </div>
            </Link>

            {/* Feature 2: Volunteer */}
            <Link
              to="/volunteer"
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-transparent hover:border-emerald-500"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Become a Volunteer</h3>
              <p className="text-gray-600 mb-6">
                Enables users to register and participate in NGO activities, making a hands-on difference in communities.
              </p>
              <div className="bg-blue-600 text-white px-6 py-3 rounded-full text-center font-semibold hover:bg-blue-700 transition-colors">
                Join Now
              </div>
            </Link>

            {/* Feature 3: Impact */}
            <Link
              to="/impact"
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-transparent hover:border-emerald-500"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Impact</h3>
              <p className="text-gray-600 mb-6">
                Displays the impact and builds trust through transparency in our education, environment, and awareness initiatives.
              </p>
              <div className="bg-purple-600 text-white px-6 py-3 rounded-full text-center font-semibold hover:bg-purple-700 transition-colors">
                See Our Impact
              </div>
            </Link>

            {/* Feature 4: Projects */}
            <Link
              to="/projects"
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-transparent hover:border-emerald-500"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <FolderOpen className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Projects</h3>
              <p className="text-gray-600 mb-6">
                Highlights ongoing campaigns and initiatives, showcasing how we're working towards community development.
              </p>
              <div className="bg-orange-600 text-white px-6 py-3 rounded-full text-center font-semibold hover:bg-orange-700 transition-colors">
                View Projects
              </div>
            </Link>

            {/* Feature 5: Contact */}
            <Link
              to="/contact"
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-transparent hover:border-emerald-500"
            >
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-6">
                <Mail className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Contact Us</h3>
              <p className="text-gray-600 mb-6">
                Allows users to communicate and connect with the NGO for inquiries, partnerships, and support.
              </p>
              <div className="bg-teal-600 text-white px-6 py-3 rounded-full text-center font-semibold hover:bg-teal-700 transition-colors">
                Get in Touch
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Make a Change?</h2>
          <p className="text-xl mb-8 text-emerald-50 max-w-2xl mx-auto">
            Your contribution can transform lives. Join us today and be part of something bigger.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/donate"
              className="bg-white text-emerald-600 px-8 py-3 rounded-full font-semibold hover:bg-emerald-50 transition-colors"
            >
              Donate Now
            </Link>
            <Link
              to="/volunteer"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-emerald-600 transition-colors"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
