import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: '🌱',
      title: 'Farm Fresh',
      description: 'Vegetables picked fresh from our farms daily'
    },
    {
      icon: '✨',
      title: 'Clean & Sorted',
      description: 'Properly cleaned and sorted for your convenience'
    },
    {
      icon: '🚚',
      title: 'On-Time Delivery',
      description: 'Reliable delivery schedules you can count on'
    },
    {
      icon: '💰',
      title: 'Competitive Prices',
      description: 'Best bulk rates directly from the farm'
    }
  ];

  const vegetables = [
    { name: 'Tomato', emoji: '🍅' },
    { name: 'Onion', emoji: '🧅' },
    { name: 'Potato', emoji: '🥔' },
    { name: 'Brinjal', emoji: '🍆' },
    { name: 'Cabbage', emoji: '🥬' },
    { name: 'Cauliflower', emoji: '🥦' },
    { name: 'Green Chili', emoji: '🌶️' },
    { name: 'Ladyfinger', emoji: '🫛' },
    { name: 'Beans', emoji: '🫘' }
  ];

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }

        .animate-scale-in {
          animation: scaleIn 0.6s ease-out;
        }

        .hero-content > * {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .hero-content > *:nth-child(1) { animation-delay: 0.2s; }
        .hero-content > *:nth-child(2) { animation-delay: 0.4s; }
        .hero-content > *:nth-child(3) { animation-delay: 0.6s; }

        .feature-card {
          transition: all 0.4s ease;
        }

        .feature-card:hover {
          transform: translateY(-10px) scale(1.02);
        }

        .feature-card .icon {
          transition: transform 0.4s ease;
        }

        .feature-card:hover .icon {
          animation: float 2s ease-in-out infinite;
        }

        .veg-card {
          transition: all 0.3s ease;
        }

        .veg-card:hover {
          transform: translateY(-8px) rotate(2deg);
        }

        .veg-card .emoji {
          transition: transform 0.3s ease;
        }

        .veg-card:hover .emoji {
          transform: scale(1.2);
        }

        .cta-button {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .cta-button::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s ease, height 0.6s ease;
        }

        .cta-button:hover::before {
          width: 300px;
          height: 300px;
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(46, 125, 50, 0.4);
        }

        .cta-button-outline {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .cta-button-outline:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(255, 255, 255, 0.3);
        }

        .story-image {
          transition: transform 0.5s ease, box-shadow 0.5s ease;
        }

        .story-image:hover {
          transform: scale(1.05) rotate(1deg);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
        }

        .gradient-overlay {
          background: linear-gradient(135deg, rgba(46, 125, 50, 0.5) 0%, rgba(27, 94, 32, 0.6) 100%);
        }
      `}</style>

      <div className="min-h-screen ">
        {/* Hero Section */}
        <div className="relative h-screen flex items-center justify-center overflow-hidden ">
          <div
            className="absolute inset-0 bg-cover bg-center animate-fade-in"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1920)',
            }}
          >
            <div className="absolute inset-0 gradient-overlay"></div>
          </div>

          <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-6 hero-content">

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
              Fresh From Farm to<br />
              <span className="text-[#E8F5E9]">Your Business</span>
            </h1>

            <p className="text-xl md:text-2xl mb-20 opacity-95 font-light max-w-3xl mx-auto">
              Premium quality vegetables in bulk for hotels, restaurants, and stores
            </p>

            <Link
              to="/bulk-order"
              className="mt-10 inline-block bg-gradient-to-r from-[#f5f6f5] to-[#c9dac9]
               text-green-900 px-16 py-4 rounded-2xl font-semibold
               hover:shadow-2xl transition-all text-lg shadow-xl min-w-[320px] text-center"
              aria-label="Place Bulk Order"
            >
              Place Bulk Order →
            </Link>

          </div>

        </div>

        {/* Our Story */}
        {/* ABOUT SECTION – fixed spacing & responsive alignment */}
        <div className="py-24 bg-green-10 px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <div className="space-y-6 text-center lg:text-left">
                <span className="inline-block text-[#2E7D32] font-semibold text-sm uppercase tracking-wide bg-[#c2f7c6] px-5 py-2 rounded-full shadow-sm min-w-[120px]">
                  About Us
                </span>

                <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight">
                  Our Story
                </h2>

                <div className="space-y-3 text-gray-600">
                  <p className="text-lg leading-relaxed">
                    GreenBasket Farms started with a mission to deliver fresh, premium-quality vegetables
                    directly from our farms to businesses across Maharashtra.
                  </p>

                  <p className="text-lg leading-relaxed">
                    With years of traditional and modern farming experience, we ensure consistent quality
                    and timely delivery.
                  </p>

                  <p className="text-lg leading-relaxed">
                    Today, we proudly supply hotels, restaurants, markets, and stores—delivering the
                    freshest produce at competitive bulk pricing.
                  </p>
                </div>

                <div>
                  <Link
                    to="/about"
                    className="inline-flex items-center font-semibold text-lg text-[#2E7D32] hover:gap-3 gap-2 transition-all"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>

              {/* IMAGE */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative w-full max-w-md">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] opacity-20 blur-[80px] rounded-3xl -z-10"></div>
                  <img
                    src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200"
                    alt="Farm"
                    className="rounded-3xl shadow-2xl w-full aspect-[16/11] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What We Grow */}
        {/* WHAT WE GROW – tightened spacing, centered header */}
        <div className="py-20 bg-gradient-to-b from-[#E8F5E9] to-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-10">
              <span className="inline-block text-[#2E7D32] font-bold text-sm uppercase tracking-wider bg-white px-4 py-2 rounded-full shadow-md min-w-[120px]">
                Our Products
              </span>

              <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mt-6">What We Grow</h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mt-3">
                We cultivate a wide variety of fresh vegetables to meet all your business needs
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
              {vegetables.map((veg, index) => (
                <div
                  key={index}
                  className="veg-card flex flex-col items-center justify-center text-center bg-white rounded-2xl shadow p-6 hover:shadow-2xl transform transition duration-300 hover:-translate-y-2 cursor-pointer"
                  style={{ animationDelay: `${index * 0.06}s` }}
                  role="button"
                  aria-label={`View ${veg.name}`}
                >
                  <div className="emoji text-5xl md:text-6xl mb-4">{veg.emoji}</div>
                  <h3 className="font-semibold text-[#1A1A1A] text-lg">{veg.name}</h3>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                to="/products"
                className="inline-block bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white px-8 md:px-10 py-3 md:py-4 rounded-2xl font-bold hover:shadow-2xl transition-all"
              >
                View All Products →
              </Link>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-block mb-4">
              <span className="text-[#2E7D32] font-bold text-sm uppercase tracking-wider bg-[#E8F5E9] px-4 py-2 rounded-full">
                Our Promise
              </span>
            </div>
            <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-600 mb-16 max-w-2xl mx-auto">
              We're committed to providing the best service and quality to our business partners
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="feature-card bg-gradient-to-br from-white to-[#E8F5E9] rounded-2xl shadow-lg p-10 hover:shadow-2xl cursor-pointer border border-[#E8F5E9]"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="icon text-6xl mb-6">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-24 bg-gradient-to-br from-[#2E7D32] via-[#1B5E20] to-[#2E7D32] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Ready to Order Fresh Vegetables?
            </h2>
            <p className="text-xl md:text-2xl mb-12 opacity-95 font-light">
              Contact us today and experience the difference of farm-fresh quality
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/bulk-order"
                className="cta-button bg-white text-[#2E7D32] px-10 py-5 rounded-2xl font-bold hover:bg-[#E8F5E9] transition-all text-lg shadow-2xl"
              >
                <span className="relative z-10">Place Order →</span>
              </Link>
              <Link
                to="/contact"
                className="cta-button-outline border-3 border-white text-white px-10 py-5 rounded-2xl font-bold hover:bg-white hover:text-[#2E7D32] transition-all text-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;