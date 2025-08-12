const services = [
  { title: 'Industrial Automation', desc: 'Increase productivity & efficiency' },
  { title: 'Building Automation', desc: 'Comfort, safety, and energy efficiency' },
  { title: 'Energy Optimization', desc: 'Power assist & sequencing control' },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={s.title} className="p-6 bg-black/50 rounded-xl border border-white/5 hover:scale-105 transform transition" style={{animationDelay: `${i*80}ms`}}>
              <h3 className="text-xl font-semibold text-white">{s.title}</h3>
              <p className="text-gray-300 mt-3">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
