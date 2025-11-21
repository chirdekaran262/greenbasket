import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/bulk-order', label: 'Bulk Order' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }

        .nav-link {
          position: relative;
          transition: all 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -6px;
          left: 0;
          width: 0;
          height: 2px;
          background: #2E7D32;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-link.active::after {
          width: 100%;
          background: #2E7D32;
        }

        .logo-bounce:hover {
          animation: logoBounce 0.5s ease;
        }

        @keyframes logoBounce {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.1) rotate(5deg); }
        }

        .order-btn {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .order-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s ease;
        }

        .order-btn:hover::before {
          left: 100%;
        }

        .order-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(46, 125, 50, 0.4);
        }

        .mobile-menu-item {
          animation: fadeIn 0.3s ease-out forwards;
          opacity: 0;
        }

        .mobile-menu-item:nth-child(1) { animation-delay: 0.05s; }
        .mobile-menu-item:nth-child(2) { animation-delay: 0.1s; }
        .mobile-menu-item:nth-child(3) { animation-delay: 0.15s; }
        .mobile-menu-item:nth-child(4) { animation-delay: 0.2s; }
        .mobile-menu-item:nth-child(5) { animation-delay: 0.25s; }
        .mobile-menu-item:nth-child(6) { animation-delay: 0.3s; }
      `}</style>

      <nav className={`fixed top-0 w-full z-50 transition-all duration-300
        ${isScrolled ? "bg-white shadow-md py-3" : "bg-white/90 backdrop-blur py-4"}
      `}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center h-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 logo-bounce flex-shrink-0">
            <div className="bg-green-900 w-9 h-9 flex items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:shadow-xl ">
              <span className="text-white text-xl ">🌿</span>
            </div>
            <span className="text-xl font-bold text-[#1A1A1A] transition-colors duration-300 hover:text-[#2E7D32]">
              GreenBasket Farms
            </span>
          </Link>
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link font-medium transition-colors pb-1 ${location.pathname === link.path
                  ? "text-[#2E7D32] active"
                  : "text-gray-700 hover:text-[#2E7D32]"
                  }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/bulk-order"
              className="order-btn bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white px-4 py-2 font-semibold rounded-2xl hover:bg-[#E8F5E9] transition-all text-sm shadow-md min-w-[96px] text-center"
            >
              <span className="relative z-10">Order Now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-700 hover:bg-[#E8F5E9] rounded-lg transition-all duration-300"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden px-4 pb-6 animate-fade-in">
            <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
              {navLinks.map((link, index) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`mobile-menu-item block py-3 px-4 font-medium rounded-xl transition-all duration-300 ${location.pathname === link.path
                    ? "text-[#2E7D32] bg-[#E8F5E9]"
                    : "text-gray-700 hover:bg-[#E8F5E9] hover:text-[#2E7D32]"
                    }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                to="/bulk-order"
                className="mobile-menu-item block text-center mt-3 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white px-4 py-2 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm"
                onClick={() => setMobileOpen(false)}
              >
                Order
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;