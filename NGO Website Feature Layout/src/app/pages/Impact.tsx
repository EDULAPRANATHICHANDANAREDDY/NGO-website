import { TrendingUp, BookOpen, Trees, Megaphone, Users, Heart, Globe } from "lucide-react";

export function Impact() {
  const impactStats = [
    {
      number: "15,000+",
      label: "Children Educated",
      icon: BookOpen,
      color: "emerald",
    },
    {
      number: "50,000+",
      label: "Trees Planted",
      icon: Trees,
      color: "green",
    },
    {
      number: "200+",
      label: "Awareness Campaigns",
      icon: Megaphone,
      color: "blue",
    },
    {
      number: "5,000+",
      label: "Active Volunteers",
      icon: Users,
      color: "purple",
    },
  ];

  const impactAreas = [
    {
      title: "Education",
      description: "Providing quality education and learning resources to underprivileged children",
      image: "https://images.unsplash.com/photo-1560785496-3c9d27877182?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc3OTk3OTE2MXww&ixlib=rb-4.1.0&q=80&w=1080",
      stats: ["12 Schools Supported", "15,000+ Students Enrolled", "500+ Teachers Trained"],
      icon: BookOpen,
      color: "bg-emerald-600",
    },
    {
      title: "Environment",
      description: "Conservation initiatives and sustainable environmental practices",
      image: "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudCUyMG5hdHVyZSUyMGNvbnNlcnZhdGlvbnxlbnwxfHx8fDE3ODAxMjIyNjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stats: ["50,000 Trees Planted", "25 Parks Restored", "100+ Cleanup Drives"],
      icon: Trees,
      color: "bg-green-600",
    },
    {
      title: "Awareness",
      description: "Community outreach programs for health, education, and social issues",
      image: "https://images.unsplash.com/photo-1778864874888-a23ff77b51d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxhd2FyZW5lc3MlMjBjYW1wYWlnbiUyMGNvbW11bml0eXxlbnwxfHx8fDE3ODAxMjIyNjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      stats: ["200+ Campaigns Run", "100,000+ People Reached", "50 Communities Served"],
      icon: Megaphone,
      color: "bg-blue-600",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <TrendingUp className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-6">Our Impact</h1>
          <p className="text-xl text-purple-50 max-w-2xl mx-auto">
            Transparency builds trust. See the real impact of our work and how your support transforms lives across communities.
          </p>
        </div>
      </section>

      {/* Purpose Note */}
      <section className="py-6 bg-purple-50 border-b border-purple-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
            <p className="text-gray-700">
              <span className="font-semibold text-purple-700">Feature Purpose:</span> This impact showcase displays our achievements and builds trust through transparency in our education, environment, and awareness initiatives, demonstrating measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Impact by Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow"
                >
                  <div className={`w-16 h-16 bg-${stat.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`w-8 h-8 text-${stat.color}-600`} />
                  </div>
                  <div className={`text-4xl font-bold text-${stat.color}-600 mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Our Key Impact Areas
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We focus on three core pillars to create sustainable and lasting change in communities
          </p>

          <div className="space-y-12">
            {impactAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div
                  key={index}
                  className={`bg-white rounded-2xl shadow-xl overflow-hidden ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } flex flex-col md:flex`}
                >
                  <div className="md:w-1/2">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className={`w-14 h-14 ${area.color} rounded-full flex items-center justify-center mb-6`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{area.title}</h3>
                    <p className="text-gray-600 mb-6 text-lg">{area.description}</p>
                    <div className="space-y-3">
                      {area.stats.map((stat, statIndex) => (
                        <div key={statIndex} className="flex items-center gap-3">
                          <div className={`w-2 h-2 ${area.color} rounded-full`} />
                          <span className="text-gray-700 font-medium">{stat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Globe className="w-16 h-16 mx-auto mb-6 text-emerald-600" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Global Reach</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Working across multiple regions to create positive change
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">15</div>
              <div className="text-gray-600">Countries</div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">120</div>
              <div className="text-gray-600">Cities</div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">500+</div>
              <div className="text-gray-600">Communities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-purple-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">What People Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold">Sarah Johnson</div>
                  <div className="text-purple-200 text-sm">Parent, Education Program</div>
                </div>
              </div>
              <p className="text-purple-50">
                "InAmigos Foundation changed my children's lives. They now have access to quality education and a brighter future. Thank you!"
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold">Michael Chen</div>
                  <div className="text-purple-200 text-sm">Volunteer Coordinator</div>
                </div>
              </div>
              <p className="text-purple-50">
                "Volunteering with InAmigos has been incredibly rewarding. Seeing the direct impact of our environmental work is amazing."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
