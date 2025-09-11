import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRestaurantes } from "../../api/restaurantes";
import { getCardapiosByRestaurante } from "../../api/cardapio";
import { getPratosByCardapio } from "../../api/pratos";
import { useCarrinho } from "../../context/CarrinhoContext";

export default function RestauranteDetalhe() {
  const { id } = useParams();
  const { adicionarAoCarrinho, itens, subtotal } = useCarrinho();

  const [restaurante, setRestaurante] = useState(null); // <-- Estado do restaurante
  const [cardapios, setCardapios] = useState([]);
  const [pratos, setPratos] = useState({});
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      // Busca o restaurante pelo ID
      const restaurantesData = await getRestaurantes();
      const restauranteEncontrado = restaurantesData.find(r => r.id === Number(id));
      setRestaurante(restauranteEncontrado);

      // Busca os cardápios do restaurante
      const cardapiosData = await getCardapiosByRestaurante(id);
      setCardapios(cardapiosData);

      if (cardapiosData.length > 0) {
        setCategoriaSelecionada(cardapiosData[0].nome);
      }

      // Busca os pratos de cada cardápio
      const pratosMap = {};
      for (const cardapio of cardapiosData) {
        const pratosData = await getPratosByCardapio(cardapio.id);
        pratosMap[cardapio.id] = pratosData;
      }
      setPratos(pratosMap);
    };

    fetchData();
  }, [id]);

  if (!restaurante) return <div>Carregando...</div>;

  const categorias = cardapios.map(c => c.nome);

  return (
    <div className="bg-gray-50 min-h-screen max-w-sm mx-auto">
      {/* Seção do restaurante */}
      <section className="flex items-center justify-between p-4 bg-white shadow">
        <div className="flex items-center gap-3">
          <div className="bg-gray-200 p-3 rounded-full">
            🍴
          </div>
          <span className="font-semibold text-gray-700">{restaurante.nome}</span>
        </div>
        <span className="bg-[#71CA3A] text-white px-3 py-1 rounded-full text-sm font-medium">
          Aberto
        </span>
      </section>

      {/* Navegação de categorias */}
      <nav className="overflow-x-auto py-4 px-4 flex gap-4 bg-white shadow-sm">
        {categorias.map((cat) => (
          <button
            key={cat}
            className={`whitespace-nowrap px-3 py-1 rounded-full transition ${
              cat === categoriaSelecionada
                ? "bg-[#F27C26] text-white font-bold"
                : "bg-gray-100 text-gray-500"
            }`}
            onClick={() => setCategoriaSelecionada(cat)}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Lista de cardápios e pratos */}
      <main className="p-4 flex flex-col gap-6">
        {cardapios
          .filter((c) => c.nome === categoriaSelecionada)
          .map((cardapio) => (
            <div key={cardapio.id}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold text-gray-900">{cardapio.nome}</h2>
                <span className="text-gray-400 text-xl">↑</span>
              </div>

              <div className="flex flex-col gap-4">
                {pratos[cardapio.id]?.map((prato) => (
                  <div
                    key={prato.id}
                    className="flex gap-4 bg-white p-4 rounded-lg shadow relative"
                  >
                    <img
                      src={prato.imagem || "https://via.placeholder.com/150"}
                      alt={prato.nome}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex flex-col justify-center flex-grow">
                      <h3 className="font-bold text-gray-700">{prato.nome}</h3>
                      <span className="text-gray-500 font-medium">
                        R$ {prato.preco?.toFixed(2)}
                      </span>
                    </div>
                    <button
                      className="bg-[#71CA3A] text-white font-bold px-4 py-2 rounded-xl shadow hover:bg-green-600 transition-transform transform hover:scale-105 absolute right-4 bottom-4"
                      onClick={() => adicionarAoCarrinho(prato)}
                    >
                      Adicionar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </main>

      {/* Resumo do carrinho flutuante */}
      {itens.length > 0 && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white p-4 shadow-lg rounded-xl flex items-center justify-between w-11/12 max-w-sm">
          <span className="text-sm">
            {itens.length} item(s) | Subtotal: R$ {subtotal.toFixed(2)}
          </span>
          <button
            onClick={() => alert("Ir para o carrinho")}
            className="bg-[#F27C26] text-white font-bold px-4 py-2 rounded-xl shadow hover:bg-orange-600 transition"
          >
            Carrinho
          </button>
        </div>
      )}
    </div>
  );
}
