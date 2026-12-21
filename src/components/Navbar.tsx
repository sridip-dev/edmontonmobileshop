import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, Menu, X, ArrowUpRight } from 'lucide-react';
import { BUSINESS_DATA } from '../data/business';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact-us' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-3 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 shadow-none border border-white/80 bg-[#EBF2FA]/90 backdrop-blur-md ${
          isScrolled ? 'py-2.5 px-4 sm:px-6' : 'py-3.5 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo & Name */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white/80 border border-white/80 shadow-none flex items-center justify-center p-1 overflow-hidden transition-transform group-hover:scale-105">
              <img
                src={BUSINESS_DATA.logo}
                alt={BUSINESS_DATA.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg text-[#064789] tracking-tight leading-none">
                EDMONTON
              </span>
              <span className="text-[10px] font-bold tracking-widest text-[#427AA1] uppercase">
                MOBILE SHOP
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/60 border border-white/80 shadow-none px-3 py-1.5 rounded-full">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 relative ${
                    isActive
                      ? 'text-[#FFFFFF] bg-[#064789] shadow-none'
                      : 'text-[#064789]/80 hover:text-[#064789] hover:bg-white/60'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Desktop CTA Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={BUSINESS_DATA.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-bold neu-btn-secondary flex items-center gap-1.5 shadow-none"
              title="Find us on Google Maps"
            >
              <MapPin className="w-3.5 h-3.5 text-[#679436]" />
              <span className="hidden xl:inline">Get Direction</span>
            </a>

            <a
              href={`tel:${BUSINESS_DATA.phone}`}
              className="px-4 py-2 rounded-xl text-xs font-extrabold neu-btn-primary flex items-center gap-2 shadow-none"
            >
              <Phone className="w-3.5 h-3.5 text-[#A5BE00]" />
              <span>CALL THE SHOP</span>
            </a>
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-white/80 border border-white/80 text-[#064789] hover:text-[#427AA1] transition-colors focus:outline-none shadow-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl p-5 bg-[#EBF2FA]/95 border border-white/80 shadow-none backdrop-blur-md space-y-4"
          >
            <nav className="flex flex-col space-y-1.5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-[#064789] text-white'
                        : 'text-[#064789] hover:bg-white/60'
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </NavLink>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#064789]/10 grid grid-cols-2 gap-2.5">
              <a
                href={BUSINESS_DATA.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-3 rounded-xl text-xs font-bold neu-btn-secondary flex items-center justify-center gap-1.5 shadow-none"
              >
                <MapPin className="w-4 h-4 text-[#679436]" />
                <span>DIRECTIONS</span>
              </a>

              <a
                href={`tel:${BUSINESS_DATA.phone}`}
                className="py-3 px-3 rounded-xl text-xs font-extrabold neu-btn-primary flex items-center justify-center gap-1.5 shadow-none"
              >
                <Phone className="w-4 h-4 text-[#A5BE00]" />
                <span>CALL SHOP</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
