import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRestaurantes } from "../../api/restaurantes";


export default function Restaurantes() {
  const [restaurantes, setRestaurantes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getRestaurantes();
      setRestaurantes(data);
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Header sempre full width */}
      <header className="bg-[#E42421] w-full p-4 shadow-md">
        <h1 className="text-white text-2xl font-bold text-center">
          Restaurantes
        </h1>
      </header>

      {/* Conteúdo centralizado dentro do app-container */}
      <div className="app-container">
        <ul className="flex flex-col gap-4 mt-4">
          {restaurantes.map((restaurante) => (
            <li key={restaurante.id}>
              <Link
                to={`/restaurante/${restaurante.id}`}
                className="block w-full p-4 bg-white rounded-xl shadow hover:shadow-lg transition hover:bg-[#F27C26] hover:text-white font-semibold text-gray-800"
              >
                {restaurante.nome}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

