import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-indigo-600 text-white p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-lg font-bold">Mi App</div>

        {/* Enlaces (pantallas medianas en adelante) */}
        <div className="hidden md:flex gap-x-6">
          <a href="#" className="hover:underline">Inicio</a>
          <a href="#" className="hover:underline">Servicios</a>
          <a href="#" className="hover:underline">Contacto</a>
        </div>

        {/* Botón hamburguesa (solo móvil) */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir/cerrar menú"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Menú móvil */}
      {isOpen && (
        <div className="md:hidden mt-2 flex flex-col gap-y-2 bg-indigo-700 p-4 rounded-lg shadow-md">
          <a href="#" className="hover:text-gray-200">Inicio</a>
          <a href="#" className="hover:text-gray-200">Servicios</a>
          <a href="#" className="hover:text-gray-200">Contacto</a>
        </div>
      )}
    </nav>
  );
}