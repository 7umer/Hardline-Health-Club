const TestimonialCard = ({ name, text, rating, delay = 0 }) => {
  return (
    <div className={`p-8 rounded-2xl bg-black/50 border border-gray-800 hover:border-gold-500/50 backdrop-blur-sm transition-all duration-300 hover:bg-black/70 hover:scale-105 ${delay ? `animate-slide-up` : ''}`} style={{animationDelay: `${delay}s`}}>
      <div className="flex mb-4">
        {[...Array(rating)].map((_, i) => (
          <svg key={i} className="w-6 h-6 text-gold-500 fill-current" viewBox="0 0 24 24">
            <path d="M12 .587l3.668 7.568 8.332 1.151-6 5.954 1.416 8.238L12 18.297l-7.416 3.978L6 17.26l-6-5.954 8.332-1.151z"/>
          </svg>
        ))}
      </div>
      <p className="text-gray-300 mb-6 italic leading-relaxed">"{text}"</p>
      <h4 className="font-bold text-white">{name}</h4>
    </div>
  );
};

export default TestimonialCard;