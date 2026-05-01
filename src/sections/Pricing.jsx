import { pricing } from '../data/dummyData';
import PricingCard from '../components/PricingCard';

const Pricing = () => {
  return (
    <section id="pricing" className="section-padding bg-gradient-to-b from-black to-gray-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black mb-8 bg-gradient-to-r from-white via-gray-200 to-gold-500 bg-clip-text text-transparent">
            SIMPLE PRICING
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            Choose the perfect plan for your fitness journey. No contracts, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 lg:gap-12 max-w-6xl mx-auto">
          {pricing.map((plan, index) => (
            <PricingCard 
              key={plan.id} 
              {...plan} 
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;