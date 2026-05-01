import { trainers } from '../data/dummyData';
import TrainerCard from '../components/TrainerCard';

const About = () => {
  return (
    <section id="about" className="section-padding bg-gradient-to-b from-black to-gray-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black mb-8 bg-gradient-to-r from-white via-gray-200 to-gold-500 bg-clip-text text-transparent">
            ABOUT HARDLINE HEALTH CLUB
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Founded in 2014, HardLine Health Club has transformed thousands of lives through 
            premium training programs and world-class facilities. 
            We don't just build bodies, we forge champions.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-12 mb-24 text-center">
          <div className="group">
            <div className="text-5xl md:text-6xl font-black text-gold-500 mb-4 group-hover:scale-110 transition-transform">5K+</div>
            <div className="text-xl font-bold text-white">Members</div>
          </div>
          <div className="group">
            <div className="text-5xl md:text-6xl font-black text-gold-500 mb-4 group-hover:scale-110 transition-transform">10+</div>
            <div className="text-xl font-bold text-white">Trainers</div>
          </div>
          <div className="group">
            <div className="text-5xl md:text-6xl font-black text-gold-500 mb-4 group-hover:scale-110 transition-transform">10K+</div>
            <div className="text-xl font-bold text-white">Transformations</div>
          </div>
          <div className="group">
            <div className="text-5xl md:text-6xl font-black text-gold-500 mb-4 group-hover:scale-110 transition-transform">98%</div>
            <div className="text-xl font-bold text-white">Success Rate</div>
          </div>
        </div>

        {/* Trainers */}
        <div>
          <h3 className="text-3xl md:text-4xl font-black text-center mb-16 bg-gradient-to-r from-gold-500 to-yellow-400 bg-clip-text text-transparent">
            MEET OUR HARDLINE HEALTH CLUB TRAINERS
          </h3>
          <div className="grid md:grid-cols-3 gap-12">
            {trainers.map((trainer, index) => (
              <TrainerCard key={trainer.id} {...trainer} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;