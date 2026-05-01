import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md shadow-2xl' : 'bg-black/50'}`}>
      <div className="py-3 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-center">
          <div 
            className="text-xl font-bold bg-gradient-to-r from-gold-500 to-yellow-400 bg-clip-text text-transparent cursor-pointer hover:scale-105 transition-transform"
            onClick={() => scrollToSection('home')}
          >
            HardLine Health Club
          </div>

          <ul className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="text-sm text-white hover:text-gold-500 transition-all duration-300 relative group py-2 font-medium"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-500 group-hover:w-full transition-all duration-300"></span>
                </button>
              </li>
            ))}
            <button className="bg-gold-500 hover:bg-gold-600 text-black px-5 py-2  text-sm rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-xl">
              Join Now
            </button>
          </ul>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden mt-8 pb-8 border-t border-gray-800 pt-8">
            <ul className="space-y-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="w-full text-left py-4 hover:text-gold-500 font-semibold text-lg transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
              <li>
                <button className="w-full bg-gold-500 hover:bg-gold-600 text-black px-8 py-4 rounded-full font-bold text-lg">
                  Join Now
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;