const TrainerCard = ({ name, role, years, img, desc, delay = 0 }) => {
  return (
    <div 
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-gray-900/50 to-black/50 border border-gray-800 hover:border-gold-500 transition-all duration-500 hover:scale-105"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="relative h-[400px]">
        <img 
          src={img} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        <div className="absolute bottom-8 left-8 right-8">
          <div className="bg-gold-500/20 backdrop-blur-sm p-6 rounded-2xl border border-gold-500/30 group-hover:bg-gold-500/30 transition-all duration-300">
            <h3 className="text-2xl font-black mb-2 group-hover:text-gold-500">{name}</h3>
            <p className="text-gold-400 font-semibold mb-1">{role}</p>
            <p className="text-sm text-gray-300 mb-3">{years}+ Years Experience</p>
            <p className="text-gray-400 leading-relaxed">{desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainerCard;