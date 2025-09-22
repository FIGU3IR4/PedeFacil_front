import { useEffect, useState } from "react";
import { getCardapiosByRestaurante } from "../../api/cardapio";

export default function CardapioTabs({ restauranteId, onSelect }) {
  const [cardapios, setCardapios] = useState([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const fetchCardapios = async () => {
      const data = await getCardapiosByRestaurante(restauranteId);
      setCardapios(data);
      if (data.length > 0) setActive(data[0].id);
    };
    fetchCardapios();
  }, [restauranteId]);

  const handleClick = (id) => {
    setActive(id);
    if (onSelect) onSelect(id);
  };

  return (
    <div className="overflow-x-auto whitespace-nowrap py-2 px-4 bg-white shadow rounded-lg mb-4">
      {cardapios.map((c) => (
        <button
          key={c.id}
          className={`inline-block px-4 py-2 mr-2 rounded-full font-semibold transition ${
            active === c.id
              ? "bg-primaryRed text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
          onClick={() => handleClick(c.id)}
        >
          {c.nome}
        </button>
      ))}
    </div>
  );
}
