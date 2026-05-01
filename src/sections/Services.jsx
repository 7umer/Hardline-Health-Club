import { services } from '../data/dummyData';
import ServicesCard from '../components/ServicesCard';

const Services = () => {
  return (
    <section id="services" className="section-padding bg-gradient-to-b from-gray-900/50 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black mb-8 bg-gradient-to-r from-white via-gray-200 to-gold-500 bg-clip-text text-transparent">
            PREMIUM SERVICES
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            Tailored programs for every fitness goal with certified experts
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {services.map((service, index) => (
            <ServicesCard 
              key={service.id} 
              {...service} 
              delay={index * 0.15} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;