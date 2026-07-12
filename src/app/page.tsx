import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Footer from "./components/Footer";

export default function Home() {
   return (
    <>
      <Navbar />
      <Contact />
      <Hero />
      <Services />
      <Footer />
    
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-10">
      <section className="max-w-3xl text-center bg-white rounded-2xl shadow-lg p-10">
        
        <h1 className="text-5xl font-bold text-blue-600 mb-4">
          Solcrea
        </h1>

        <h2 className="text-2xl font-semibold mb-6">
          Soluciones digitales para empresas
        </h2>

        <p className="text-gray-600 text-lg">
          Desarrollo web, automatización de procesos,
          inteligencia de negocios y análisis de datos.
        </p>

        <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Contáctanos
        </button>
    
      </section>
    </main>
    </>
  );
}