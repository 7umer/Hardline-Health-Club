import { galleryImages } from '../data/dummyData';

const Gallery = () => {
  return (
    <section id="gallery" className="section-padding bg-gradient-to-b from-gray-900 to-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-8 bg-gradient-to-r from-gold-500 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
            GALLERY
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            State-of-the-art facilities designed for peak performance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {galleryImages.map((img, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-3xl bg-black/50 border border-gray-800 hover:border-gold-500/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 shadow-2xl"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <img 
                src={img} 
                alt={`Gallery ${index + 1}`}
                className="w-full h-80 md:h-96 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <div>
                  <h4 className="text-2xl font-bold mb-2 group-hover:text-gold-500">Facility #{index + 1}</h4>
                  <p className="text-gray-400">World-class equipment</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;