import image5 from "../assets/gallery/image5.jpg";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black to-black/90" />
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: `url(${image5})`
        }}
      /> */}
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />
      {/* Background image */}
      <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 blur-sm"
      style={{
        backgroundImage: `url(${image5})`
        }}
        />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in">
        {/* <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 bg-gradient-to-r from-white via-gray-200 to-gold-500 bg-clip-text text-transparent leading-tight"> */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 text-white leading-tight drop-shadow-[0_5px_20px_rgba(0,0,0,0.8)]">
          UNLEASH YOUR
          {/* <span className="block bg-gradient-to-r from-gold-500 via-yellow-400 to-orange-500 bg-clip-text text-transparent"> */}
          <span className="block text-gold-500">
            POTENTIAL
          </span>
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Join HardLine Health Club. Transform your body and mind with world-class training 
          and premium facilities designed for champions.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button 
            onClick={scrollToContact}
            className="bg-gold-500 hover:bg-gold-600 text-black px-12 py-5 lg:py-6 rounded-full font-bold text-xl shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Start Your Journey
          </button>
          <button className="border-2 border-gold-500 hover:bg-gold-500 hover:text-black px-12 py-5 lg:py-6 rounded-full font-bold text-xl transition-all duration-300 hover:scale-105">
            Watch Tour
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <svg className="w-10 h-10 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;