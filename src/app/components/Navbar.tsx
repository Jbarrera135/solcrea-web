export default function Navbar() {

  return (

    <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-md z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-3xl font-bold text-cyan-400">
          Solcrea
        </h1>

        <div className="hidden md:flex gap-8 text-white">

          <a href="#inicio" className="hover:text-cyan-400">
            Inicio
          </a>

          <a href="#servicios" className="hover:text-cyan-400">
            Servicios
          </a>

          <a href="#contacto" className="hover:text-cyan-400">
            Contacto
          </a>

        </div>

      </div>

    </nav>

  );

}