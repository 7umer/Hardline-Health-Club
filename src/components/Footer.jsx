const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-black to-gray-900/50 border-t border-gray-800 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
        
        {/* Logo & Description */}
        <div className="md:col-span-2">
          <div className="text-3xl font-black bg-gradient-to-r from-gold-500 to-yellow-400 bg-clip-text text-transparent mb-6">
            HardLine Health Club
          </div>
          <p className="text-gray-400 mb-8 leading-relaxed max-w-md">
            Premium fitness facility for serious athletes. Transform your body and mind with world-class training.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="w-12 h-12 bg-black/50 hover:bg-gold-500 hover:text-black rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <i className="fab fa-instagram text-xl"></i>
            </a>
            <a href="#" className="w-12 h-12 bg-black/50 hover:bg-gold-500 hover:text-black rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <i className="fab fa-facebook text-xl"></i>
            </a>
            <a href="#" className="w-12 h-12 bg-black/50 hover:bg-gold-500 hover:text-black rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <i className="fab fa-youtube text-xl"></i>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Quick Links
          </h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#home" className="hover:text-gold-500 transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-gold-500 transition-colors">About</a></li>
            <li><a href="#services" className="hover:text-gold-500 transition-colors">Services</a></li>
            <li><a href="#pricing" className="hover:text-gold-500 transition-colors">Pricing</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Contact Info
          </h4>
          <div className="space-y-4 text-gray-400">
            <p><i className="fas fa-map-marker-alt mr-3 text-gold-500"></i>HardLine Health Club, Gulbarga</p>
            <p><i className="fas fa-phone mr-3 text-gold-500"></i>+91 9986317620</p>
            <p><i className="fas fa-envelope mr-3 text-gold-500"></i>hardlinehealthclub.com</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-16 pt-12 text-center text-gray-500 text-sm">
        <p>&copy; 2026 HardLine Health Club. All rights reserved. | Designed for champions.</p>
      </div>
    </footer>
  );
};

export default Footer;