import { FolderOpen, BookOpen, Trees, Megaphone, Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function Projects() {
  const projects = [
    {
      title: "Learning Centers Initiative",
      category: "Education",
      description: "Building and operating learning centers in underserved communities to provide quality education and resources to children.",
      image: "https://images.unsplash.com/photo-1554721299-e0b8aa7666ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxlZHVjYXRpb24lMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3OTk3OTE2MXww&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Urban & Rural Areas",
      date: "Ongoing",
      volunteers: 250,
      icon: BookOpen,
      color: "emerald",
      status: "Active",
    },
    {
      title: "Green Earth Campaign",
      category: "Environment",
      description: "Large-scale tree planting and environmental conservation initiative aimed at combating climate change and restoring ecosystems.",
      image: "https://images.unsplash.com/photo-1593069567131-53a0614dde1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxlbnZpcm9ubWVudCUyMG5hdHVyZSUyMGNvbnNlcnZhdGlvbnxlbnwxfHx8fDE3ODAxMjIyNjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      location: "National Parks & Reserves",
      date: "Ongoing",
      volunteers: 400,
      icon: Trees,
      color: "green",
      status: "Active",
    },
    {
      title: "Health Awareness Drive",
      category: "Awareness",
      description: "Community health and wellness awareness programs focusing on preventive care, nutrition, and mental health support.",
      image: "https://images.unsplash.com/photo-1542323228-002ac256e7b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxjb21tdW5pdHklMjBlbXBvd2VybWVudCUyMHNvY2lhbCUyMGltcGFjdHxlbnwxfHx8fDE3ODAxMjIyNTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Community Centers",
      date: "June 2026",
      volunteers: 150,
      icon: Megaphone,
      color: "blue",
      status: "Active",
    },
    {
      title: "Digital Literacy Program",
      category: "Education",
      description: "Teaching digital skills and computer literacy to students and adults to prepare them for the modern workforce.",
      image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxlZHVjYXRpb24lMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3OTk3OTE2MXww&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Schools & Libraries",
      date: "July 2026",
      volunteers: 80,
      icon: BookOpen,
      color: "purple",
      status: "Upcoming",
    },
    {
      title: "Clean Water Initiative",
      category: "Environment",
      description: "Installing water purification systems and promoting water conservation practices in communities with limited access.",
      image: "https://images.unsplash.com/photo-1598084414388-85c0a1bb2cae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxlbnZpcm9ubWVudCUyMG5hdHVyZSUyMGNvbnNlcnZhdGlvbnxlbnwxfHx8fDE3ODAxMjIyNjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Rural Villages",
      date: "August 2026",
      volunteers: 120,
      icon: Trees,
      color: "teal",
      status: "Upcoming",
    },
    {
      title: "Women Empowerment Campaign",
      category: "Awareness",
      description: "Supporting women's rights, education, and economic independence through skill development and advocacy programs.",
      image: "https://images.unsplash.com/photo-1707760509904-1507ee621999?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Y29tbXVuaXR5JTIwZW1wb3dlcm1lbnQlMjBzb2NpYWwlMjBpbXBhY3R8ZW58MXx8fHwxNzgwMTIyMjU4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      location: "Multiple Locations",
      date: "September 2026",
      volunteers: 200,
      icon: Megaphone,
      color: "pink",
      status: "Planning",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700";
      case "Upcoming":
        return "bg-blue-100 text-blue-700";
      case "Planning":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-orange-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FolderOpen className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-orange-50 max-w-2xl mx-auto">
            Discover our ongoing campaigns and initiatives working towards sustainable community development and positive social change.
          </p>
        </div>
      </section>

      {/* Purpose Note */}
      <section className="py-6 bg-orange-50 border-b border-orange-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0" />
            <p className="text-gray-700">
              <span className="font-semibold text-orange-700">Feature Purpose:</span> This projects page highlights ongoing campaigns and initiatives, showcasing how we're working towards community development and allowing users to learn about and participate in our various programs.
            </p>
          </div>
        </div>
      </section>

      {/* Filter/Category Section */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            <button className="px-6 py-2 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-colors">
              All Projects
            </button>
            <button className="px-6 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:border-orange-500 transition-colors">
              Education
            </button>
            <button className="px-6 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:border-orange-500 transition-colors">
              Environment
            </button>
            <button className="px-6 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:border-orange-500 transition-colors">
              Awareness
            </button>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow border border-gray-200"
                >
                  <div className="relative h-48">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(project.status)}`}>
                      {project.status}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className={`w-10 h-10 bg-${project.color}-100 rounded-full flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 text-${project.color}-600`} />
                      </div>
                      <span className={`text-sm font-semibold text-${project.color}-600`}>
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="w-4 h-4" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{project.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Users className="w-4 h-4" />
                        <span>{project.volunteers} Volunteers</span>
                      </div>
                    </div>
                    <Link
                      to="/volunteer"
                      className={`w-full bg-${project.color}-600 text-white py-2 rounded-lg font-semibold hover:bg-${project.color}-700 transition-colors flex items-center justify-center gap-2`}
                    >
                      Get Involved <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Have a Project Idea?</h2>
          <p className="text-xl mb-8 text-orange-50 max-w-2xl mx-auto">
            We're always looking for new initiatives to support communities. Share your ideas with us!
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-orange-50 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
