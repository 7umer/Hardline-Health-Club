import { services } from '../data/dummyData';
import ServicesCard from '../components/ServicesCard';
import { testimonials } from '../data/dummyData';
import TestimonialCard from '../components/TestimonialCard';

const Home = () => {
  return (
    <>
      {/* Highlights */}
      <section id="highlights" className="section-padding bg-gradient-to-b from-black to-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-white to-gold-500 bg-clip-text text-transparent">
              WHY CHOOSE HARDLINE HEALTH CLUB ?
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              World-class facilities, expert trainers, and proven results
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {services.slice(0, 2).map((service, index) => (
                <ServicesCard key={service.id} {...service} delay={index * 0.2} />
              ))}
            </div>
            
            <div className="space-y-8">
              <div className="text-center">
                <div className="text-6xl mb-6">🏆</div>
                <h3 className="text-3xl font-black mb-4 bg-gradient-to-r from-gold-500 to-yellow-400 bg-clip-text text-transparent">
                  #1 Gym in City
                </h3>
                <p className="text-xl text-gray-400">10 Years Running</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {testimonials.slice(0, 2).map((testimonial) => (
                  <TestimonialCard key={testimonial.id} {...testimonial} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-gold-500/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-white to-gold-500 bg-clip-text text-transparent">
            Ready to Transform?
          </h2>
          <p className="text-xl mb-12 text-gray-300 max-w-2xl mx-auto">
            Join thousands who have achieved their fitness goals with us
          </p>
          <button className="bg-gradient-to-r from-gold-500 to-yellow-400 hover:from-gold-600 hover:to-yellow-500 text-black px-12 py-6 rounded-full font-black text-xl shadow-2xl hover:scale-105 transition-all duration-300">
            Get Started Today
          </button>
        </div>
      </section>
    </>
  );
};

export default Home;