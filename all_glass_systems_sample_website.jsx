export default function AllGlassSystemsSampleWebsite() {
  const services = [
    {
      title: "Custom Glass Installation",
      text: "Professional glass solutions for homes, storefronts, and commercial spaces.",
    },
    {
      title: "Repairs & Replacements",
      text: "Fast help for broken glass, damaged panels, and replacement projects.",
    },
    {
      title: "Storefront & Interior Glass",
      text: "Modern glass entrances, partitions, mirrors, and other custom work.",
    },
  ];

  const projects = [
    "Storefront glass entry",
    "Office glass partition",
    "Custom bathroom glass",
    "Residential window replacement",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">All Glass Systems Inc.</h1>
            <p className="text-sm text-slate-500">Glass Solutions for Homes & Businesses</p>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-slate-600">About</a>
            <a href="#services" className="hover:text-slate-600">Services</a>
            <a href="#projects" className="hover:text-slate-600">Projects</a>
            <a href="#contact" className="hover:text-slate-600">Contact</a>
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="uppercase tracking-[0.2em] text-sm text-slate-500 mb-3">Reliable • Professional • Local</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
            Quality glass work that makes a strong first impression.
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            From storefront glass to custom interior installs and repairs, All Glass Systems Inc.
            helps customers create clean, modern, and functional spaces.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-slate-900 text-white px-6 py-3 rounded-2xl shadow hover:opacity-90">
              Request a Quote
            </a>
            <a href="#services" className="border px-6 py-3 rounded-2xl hover:bg-slate-50">
              View Services
            </a>
          </div>
        </div>

        <div className="bg-slate-100 rounded-3xl p-8 md:p-10 shadow-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm border">
              <p className="text-sm text-slate-500 mb-2">Focused On</p>
              <p className="font-semibold">Residential & Commercial Projects</p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm border">
              <p className="text-sm text-slate-500 mb-2">Known For</p>
              <p className="font-semibold">Clean installs and dependable service</p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm border">
              <p className="text-sm text-slate-500 mb-2">Common Work</p>
              <p className="font-semibold">Storefronts, mirrors, partitions, repairs</p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm border">
              <p className="text-sm text-slate-500 mb-2">Goal</p>
              <p className="font-semibold">Make it easy for customers to reach out fast</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border">
          <h3 className="text-3xl font-bold mb-4">About the Company</h3>
          <p className="text-slate-600 text-lg leading-8">
            This sample site is built to help a local glass company look more professional, show past work,
            and make it easier for new customers to request estimates.
          </p>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-2">Services</p>
          <h3 className="text-3xl font-bold">What They Could Feature</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="border rounded-3xl p-6 shadow-sm hover:shadow-md transition">
              <h4 className="text-xl font-semibold mb-3">{service.title}</h4>
              <p className="text-slate-600 leading-7">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-2">Projects</p>
          <h3 className="text-3xl font-bold">Sample Work Gallery</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <div key={project} className="rounded-3xl overflow-hidden border bg-white shadow-sm">
              <div className="h-44 bg-slate-200" />
              <div className="p-5">
                <p className="font-medium">{project}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-2">Contact</p>
            <h3 className="text-3xl font-bold mb-4">Make it easy to get leads</h3>
            <p className="text-slate-600 leading-7">
              A small local company usually needs one main thing from a site: more calls and quote requests.
              This layout is built around that goal.
            </p>
          </div>
          <div className="border rounded-3xl p-6 shadow-sm bg-white">
            <div className="space-y-4">
              <input className="w-full border rounded-2xl px-4 py-3" placeholder="Name" />
              <input className="w-full border rounded-2xl px-4 py-3" placeholder="Email or Phone" />
              <textarea className="w-full border rounded-2xl px-4 py-3 min-h-32" placeholder="Tell us about your project" />
              <button className="w-full bg-slate-900 text-white py-3 rounded-2xl font-medium hover:opacity-90">
                Send Request
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t mt-10">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-slate-500 flex flex-col md:flex-row justify-between gap-3">
          <p>© 2026 All Glass Systems Inc. Sample website concept.</p>
          <p>Designed as a sales mockup for a local business.</p>
        </div>
      </footer>
    </div>
  );
}
