export default function Projects() {
  const projects = [
    {
      title: "Sistem Otomasi Pabrik",
      description: "Integrasi IoT untuk monitoring dan kontrol industri.",
    },
    {
      title: "Aplikasi Mobile Perusahaan",
      description: "Aplikasi React Native untuk manajemen operasional.",
    },
    {
      title: "Website Profil Perusahaan",
      description: "Website modern dengan Next.js dan Tailwind CSS.",
    },
  ];

  return (
    <section id="projects" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Proyek Kami</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 bg-gray-50 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
