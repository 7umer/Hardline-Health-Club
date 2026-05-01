const ServicesCard = ({ title, desc, icon, delay = 0 }) => {
  const Icon = icon; 

  return (
    <div 
      className="group relative p-10 rounded-3xl bg-black/50 hover:bg-black/80 border border-gray-800 hover:border-gold-500/50 transition-all duration-500 hover:scale-105 hover:-translate-y-4 cursor-pointer backdrop-blur-sm"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
      
      <div className="relative z-10 text-center">
        {/* <div className="text-5xl mb-8 group-hover:scale-125 transition-all duration-500">
          {icon}
        </div> */}
        <div className="mb-8 group-hover:scale-125 transition-all duration-500 flex justify-center">
          <Icon className="w-14 h-14 text-gold-500" />   {/* ✅ ICON HERE */}
        </div>
        <h3 className="text-2xl font-black mb-6 group-hover:text-gold-500 transition-all duration-300">{title}</h3>
        <p className="text-gray-400 leading-relaxed text-lg">{desc}</p>
      </div>
    </div>
  );
};

export default ServicesCard;