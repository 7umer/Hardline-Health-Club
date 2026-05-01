const PricingCard = ({ name, price, features, popular, delay = 0 }) => {
  return (
    <div className={`relative p-12 rounded-3xl border-4 transition-all duration-500 group hover:scale-105 hover:-translate-y-4 backdrop-blur-xl ${
      popular 
        ? 'border-gold-500 bg-gradient-to-b from-gold-500/10 via-black/80 to-black shadow-2xl scale-105 ring-4 ring-gold-500/20' 
        : 'border-gray-800 hover:border-gold-500 bg-black/60 hover:bg-black/80 shadow-xl hover:shadow-gold-500/25'
    }`} style={{animationDelay: `${delay}s`}}>
      
      {popular && (
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-gold-500 to-yellow-400 text-black px-8 py-3 rounded-full font-bold text-lg shadow-2xl">
          🔥 MOST POPULAR
        </div>
      )}
      
      <div className="text-center relative z-10">
        <h3 className="text-3xl lg:text-4xl font-black mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-gold-500 group-hover:to-yellow-400 transition-all">
          {name}
        </h3>
        {/* <div className="text-6xl lg:text-7xl font-black mb-12">
          <span className="text-gold-500">Rs:{price}</span>
          <span className="text-2xl font-normal text-gray-500">/mo</span>
        </div> */}
        <div className="flex items-end justify-center gap-2 mb-12 whitespace-nowrap">
          <span className="text-6xl lg:text-6xl font-black text-gold-500">
            Rs:{price}
          </span>
          <span className="text-xl text-gray-400 mb-2">
            /mo
            </span>
        </div>
        
        <ul className="space-y-6 mb-16">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center justify-center text-lg text-gray-300 group-hover:text-white transition-all">
              <svg className="w-8 h-8 text-gold-500 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
        
        <button className={`w-full py-5 px-8 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 ${
          popular 
            ? 'bg-gradient-to-r from-gold-500 to-yellow-400 text-black shadow-2xl hover:shadow-gold-500/50 hover:from-gold-600 hover:to-yellow-500' 
            : 'bg-transparent border-2 border-gold-500 hover:bg-gold-500 hover:text-black text-gold-500'
        }`}>
          {popular ? 'Get Started' : 'Choose Plan'}
        </button>
      </div>
    </div>
  );
};

export default PricingCard;