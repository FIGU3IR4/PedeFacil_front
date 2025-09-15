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
    <div className="bg-gray-50 min-h-screen w-full max-w-[375px] mx-auto p-4 overflow-x-hidden">
      {/* Header */}
      <header className="bg-[#E42421] p-4 rounded-xl flex items-center justify-center shadow-md mb-4">
        <h1 className="text-white text-2xl font-bold">Restaurantes</h1>
      </header>

      {/* Lista de Restaurantes */}
      <ul className="flex flex-col gap-4">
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
  );
}

