import React from 'react';

const About = () => {
  const values = [
    {
      icon: '🌱',
      title: 'Freshness',
      description: 'We harvest vegetables at peak ripeness and deliver them within 24 hours to ensure maximum freshness and nutritional value.'
    },
    {
      icon: '✨',
      title: 'Clean Sorting',
      description: 'Every batch is carefully cleaned, sorted, and inspected by our quality control team before packaging.'
    },
    {
      icon: '⏰',
      title: 'On-Time Delivery',
      description: 'We understand timing is crucial for your business. Our logistics team ensures punctual delivery every single time.'
    },
    {
      icon: '🤝',
      title: 'Consistency',
      description: 'Reliable supply chain and quality standards mean you can count on us for consistent produce year-round.'
    }
  ];

  const timeline = [
    {
      year: '2010',
      title: 'The Beginning',
      description: 'Started with 10 acres of farmland and a vision to supply fresh vegetables to local businesses.'
    },
    {
      year: '2015',
      title: 'Expansion',
      description: 'Expanded operations to 50 acres and began serving major hotels and restaurants in Maharashtra.'
    },
    {
      year: '2020',
      title: 'Technology Integration',
      description: 'Introduced modern farming techniques and digital ordering system for better customer experience.'
    },
    {
      year: '2024',
      title: 'Industry Leader',
      description: 'Now serving 200+ businesses with 100 acres of organic farmland and a dedicated delivery fleet.'
    }
  ];

  const stats = [
    { number: '200+', label: 'Happy Clients' },
    { number: '100', label: 'Acres Farmed' },
    { number: '14+', label: 'Years Experience' },
    { number: '50+', label: 'Vegetable Types' }
  ];

  const teamMembers = [
    {
      icon: '👨‍🌾',
      title: 'Farming Team',
      description: 'Experienced farmers using sustainable practices and modern techniques to grow premium vegetables.'
    },
    {
      icon: '✅',
      title: 'Quality Control',
      description: 'Rigorous inspection at every stage ensuring only the best produce reaches your business.'
    },
    {
      icon: '🚚',
      title: 'Logistics Team',
      description: 'Professional delivery network ensuring timely and safe delivery of fresh vegetables.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-green-700 to-green-800 text-white py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="mb-4">
            <span className="inline-block bg-green-500 bg-opacity-30 text-green-100 px-4 py-2 rounded-full text-sm font-semibold">
              ABOUT GREENBASKET
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Growing Fresh Vegetables</h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Building lasting partnerships with businesses since 2010. Fresh, quality, reliable.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-b from-green-50 to-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg border-2 border-green-100 p-8 text-center hover:shadow-xl hover:border-green-300 transition-all duration-300">
                <div className="text-5xl md:text-6xl font-bold text-green-600 mb-3">{stat.number}</div>
                <p className="text-gray-700 font-semibold text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-4">
                <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  OUR JOURNEY
                </span>
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">From Farm to Your Table</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                GreenBasket Farms was born from a simple observation: businesses deserved better access to fresh, quality vegetables without the hassle of dealing with multiple middlemen.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                What started as a small family farm in Latur has grown into a trusted supplier for hotels, restaurants, and stores across Maharashtra. Our commitment to quality and reliability has remained unchanged.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Today, we cultivate over 100 acres of farmland using sustainable practices, employ modern farming techniques, and operate a fleet of refrigerated vehicles to ensure your vegetables arrive fresh and on time.
              </p>
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Learn More
              </button>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-green-400 rounded-xl blur opacity-25 group-hover:opacity-100 transition duration-300"></div>
              <img
                src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600"
                alt="Farm workers harvesting vegetables"
                className="relative rounded-xl shadow-lg w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="mb-4">
              <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                CORE VALUES
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Drives Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These core principles guide everything we do at GreenBasket Farms
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl p-8 border-t-4 border-green-500 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="mb-4">
              <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                MILESTONE MOMENTS
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800">Our Timeline</h2>
          </div>

          {/* Timeline Items */}
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 items-stretch">
                {/* Left side - Year circle */}
                <div className="flex flex-col items-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center font-bold text-white text-2xl shadow-lg border-4 border-white">
                    {item.year}
                  </div>
                  {index !== timeline.length - 1 && (
                    <div className="w-1 h-16 bg-gradient-to-b from-green-500 to-green-300 mt-4"></div>
                  )}
                </div>

                {/* Right side - Content card */}
                <div className="flex-1 bg-gradient-to-r from-green-50 to-white border-2 border-green-200 rounded-xl shadow-md p-8 hover:shadow-lg hover:border-green-400 transition-all duration-300">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="mb-4">
              <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                MEET OUR TEAM
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">People Behind the Success</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Behind every fresh vegetable is a dedicated team of farmers, quality inspectors, and logistics experts working together to serve you better.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl p-8 text-center transition-all duration-300 hover:-translate-y-2 border-2 border-green-100 hover:border-green-400"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-5xl">{member.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{member.title}</h3>
                <p className="text-gray-600 leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Partner With Us?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Join 200+ businesses that trust GreenBasket Farms for their fresh vegetable supply.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Place Bulk Order
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;