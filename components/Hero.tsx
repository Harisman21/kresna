export default function Hero() {
  return (
    <section className="min-h-screen flex items-center" >
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center gap-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg animate-fade-in-up">
            PT. KRESNA KARYA TEKNOLOGI
          </h1>
          <p className="text-gray-200 max-w-xl animate-fade-in-up" style={{animationDelay: '120ms'}}>
            Technology Integrator — Integrating knowledge and innovative technology responsibly for efficient world creation.
          </p>
          <div className="flex gap-4">
            <a href="#contact" className="px-6 py-3 bg-indigo-500 rounded-lg text-white hover:bg-indigo-600 transition">Get Quote</a>
            <a href="#services" className="px-6 py-3 border border-white/20 text-white rounded-lg hover:bg-white/5 transition">Our Services</a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-md rounded-xl overflow-hidden shadow-2xl animate-float">
            <img src="/images/hero-sample.jpg" alt="hero" className="w-full object-cover h-72 md:h-96"/>
          </div>
        </div>
      </div>
    </section>
  );
}
