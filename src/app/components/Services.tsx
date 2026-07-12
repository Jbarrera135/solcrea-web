import {
  Globe,
  Database,
  BarChart3,
  Bot,
} from "lucide-react";

const servicios = [
  {
    titulo: "Desarrollo Web",
    texto: "Sitios modernos creados con React y Next.js.",
    icono: Globe,
  },
  {
    titulo: "Power BI",
    texto: "Dashboards interactivos para empresas.",
    icono: BarChart3,
  },
  {
    titulo: "Automatización",
    texto: "Python para eliminar tareas repetitivas.",
    icono: Bot,
  },
  {
    titulo: "Bases de Datos",
    texto: "SQL Server, PostgreSQL y MySQL.",
    icono: Database,
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      className="py-28 bg-slate-100"
    >
      <h2 className="text-5xl font-bold text-center mb-20">
        Nuestros Servicios
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-8">

        {servicios.map((servicio) => {

          const Icon = servicio.icono;

          return (

            <div
              key={servicio.titulo}
              className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
            >

              <Icon
                className="text-cyan-600 mb-6"
                size={48}
              />

              <h3 className="text-2xl font-bold mb-4">

                {servicio.titulo}

              </h3>

              <p className="text-gray-600 leading-7">

                {servicio.texto}

              </p>

            </div>

          );

        })}

      </div>

    </section>
  );
}