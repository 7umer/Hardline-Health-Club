const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black mb-8 bg-gradient-to-r from-white via-gray-200 to-gold-500 bg-clip-text text-transparent">
            GET IN TOUCH
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto">
            Ready to start your transformation? Contact us today for a free consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-black/50 backdrop-blur-sm p-10 rounded-3xl border border-gray-800 hover:border-gold-500/50 transition-all">
              <h3 className="text-2xl font-bold mb-8 bg-gradient-to-r from-gold-500 to-yellow-400 bg-clip-text text-transparent">
                Visit Us
              </h3>
              <div className="space-y-6 text-gray-300">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gold-500 text-black rounded-2xl flex items-center justify-center font-bold text-xl mr-6 flex-shrink-0 mt-1">
                    📍
                  </div>
                  <div>
                    <p className="font-semibold">HardLine Health Club</p>
                    <p>Tipu Sultan chowk, Sana Cafe, Gulbarga</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gold-500 text-black rounded-2xl flex items-center justify-center font-bold text-xl mr-6 mt-1 flex-shrink-0">
                    📞
                  </div>
                  <div>
                    <p className="font-semibold">+91 9986317620</p>
                    <p>Mon-Sat 05AM - 11Am</p>
                    <p>Mon-Sat 05PM - 11PM</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gold-500 text-black rounded-2xl flex items-center justify-center font-bold text-xl mr-6 mt-1 flex-shrink-0">
                    ✉️
                  </div>
                  <div>
                    <p className="font-semibold">hardlinehealthclub.com</p>
                    <p>Response within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form className="bg-black/50 backdrop-blur-sm p-10 lg:p-12 rounded-3xl border border-gray-800 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Full Name"
                  className="w-full p-5 bg-black/30 border border-gray-700 rounded-2xl focus:border-gold-500 focus:outline-none transition-all text-white placeholder-gray-500"
                />
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full p-5 bg-black/30 border border-gray-700 rounded-2xl focus:border-gold-500 focus:outline-none transition-all text-white placeholder-gray-500"
                />
              </div>
              <input 
                type="tel" 
                placeholder="Phone Number"
                className="w-full p-5 bg-black/30 border border-gray-700 rounded-2xl focus:border-gold-500 focus:outline-none transition-all text-white placeholder-gray-500"
              />
              <textarea 
                rows="5"
                placeholder="Tell us about your fitness goals..."
                className="w-full p-5 bg-black/30 border border-gray-700 rounded-2xl focus:border-gold-500 focus:outline-none transition-all text-white placeholder-gray-500 resize-none"
              ></textarea>
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-gold-500 to-yellow-400 hover:from-gold-600 hover:to-yellow-500 text-black p-6 rounded-2xl font-bold text-xl shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;