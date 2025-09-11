import { useEffect, useState } from "react";
import { getRestaurantes } from "../../api/restaurantes";
import { Link } from "react-router-dom";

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
    <div>
      <h1>Restaurantes</h1>
      <ul>
        {restaurantes.map((restaurante) => (
          <li key={restaurante.id}>
            <Link to={`/restaurante/${restaurante.id}`}>
              {restaurante.nome}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
