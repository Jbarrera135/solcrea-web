export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">

        <div>

          <p className="uppercase tracking-widest text-blue-300 mb-3">
            Bienvenido a Solcrea
          </p>

          <h1 className="text-6xl font-extrabold leading-tight mb-6">
            Transformamos ideas en
            <span className="text-cyan-400"> soluciones digitales</span>
          </h1>

          <p className="text-xl text-gray-300 leading-8">
            Creamos sitios web profesionales,
            dashboards Power BI,
            automatización con Python
            e inteligencia de negocios.
          </p>

          <div className="mt-10 flex gap-5">

            <button className="bg-cyan-500 hover:bg-cyan-600 transition px-7 py-4 rounded-xl font-semibold">
              Solicitar Cotización
            </button>

            <button className="border border-white px-7 py-4 rounded-xl hover:bg-white hover:text-black transition">
              Ver Proyectos
            </button>

          </div>

        </div>

        <div className="hidden md:flex justify-center">

          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=900"
            alt="Tecnología"
            className="rounded-3xl shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}