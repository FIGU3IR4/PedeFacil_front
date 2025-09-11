import { useEffect, useState } from "react";
import { getCardapios } from "../../api/cardapio";
import { getPratosByCardapio } from "../../api/pratos";
import CardapioItem from "./CardapioItem.jsx";
import { useCarrinho } from "../../context/CarrinhoContext.jsx";

export default function Cardapio() {
  const [cardapios, setCardapios] = useState([]);
  const [pratosPorCardapio, setPratosPorCardapio] = useState({});
  const { adicionarItem } = useCarrinho();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cardapiosData = await getCardapios();
        setCardapios(cardapiosData);

        
        const pratosData = {};
        await Promise.all(
          cardapiosData.map(async (cardapio) => {
            const pratos = await getPratosByCardapio(cardapio.id);
            pratosData[cardapio.id] = pratos;
          })
        );

        setPratosPorCardapio(pratosData);

      } catch (err) {
        console.error("Erro ao carregar cardápio:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Cardápio</h1>
      {cardapios.map((cardapio) => (
        <div key={cardapio.id} className="cardapio-section">
          <h2>{cardapio.nome}</h2>
          <div className="grid">
            {pratosPorCardapio[cardapio.id]?.map((prato) => (
              <CardapioItem
                key={prato.id}
                prato={prato}
                onAdd={() => adicionarItem(prato)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
