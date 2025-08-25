import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-4xl font-bold mt-6 text-center">Bienvenido a Mi App</h1>
        <p className="mt-2 text-gray-700 text-center">
          Aquí inicia tu contenido principal.
        </p>
      </main>
    </>
  );
}