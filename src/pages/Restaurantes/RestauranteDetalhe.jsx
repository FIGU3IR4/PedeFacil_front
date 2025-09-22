import { useParams, useNavigate } from "react-router-dom";
import { useCarrinho } from "../../context/CarrinhoContext";
import Footer from "../../ComponentesReuti/Footer.jsx";
import Header from "../../ComponentesReuti/Header.jsx";
import { useState, useEffect } from "react";
import CardapioTabs from "../Cardapio/CardapioTabs.jsx";
import { getPratosByCardapio } from "../../api/pratos";
import Asinha from "./../../assets/asinha.jpg"

export default function RestauranteDetalhe() {
  const { id: restauranteId } = useParams();
  const { adicionarAoCarrinho } = useCarrinho();
  const navigate = useNavigate();

  const [selectedCardapio, setSelectedCardapio] = useState(null);
  const [pratos, setPratos] = useState([]);

  // Sempre que o cardápio selecionado mudar, busca os pratos
  useEffect(() => {
    if (!selectedCardapio) return;

    const fetchPratos = async () => {
      const data = await getPratosByCardapio(selectedCardapio);
      setPratos(data);
    };

    fetchPratos();
  }, [selectedCardapio]);

  return (
    <>
       <h1>Restaurante {restauranteId}</h1>

      <div className="min-h-screen bg-gray-50 flex flex-col">

        {/* Barra de Cardápios ocupa full width */}
        <div className="w-full bg-white shadow">
          <CardapioTabs
            restauranteId={restauranteId}
            onSelect={setSelectedCardapio}
          />
        </div>

        <main className="flex-1 max-w-3xl mx-auto w-full p-4">

          {/* Lista de pratos do cardápio selecionado */}
          <div className="grid gap-4">
            {pratos.map(prato => (
              <div key={prato.id} className="flex gap-4 bg-white p-4 rounded-lg shadow items-center">
                <img
                  src={Asinha}
                  alt={prato.nome}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div className="flex flex-col justify-center flex-grow">
                  <h3 className="font-bold text-gray-700">{prato.nome}</h3>
                  <span className="text-gray-500 font-medium">
                    R$ {prato.preco.toFixed(2)}
                  </span>
                </div>
                <button
                  className="bg-primaryGreen text-white font-bold px-4 py-2 rounded-xl shadow hover:bg-green-600"
                  onClick={() => {
                    adicionarAoCarrinho(prato);
                    navigate("/carrinho");
                  }}
                >
                  Adicionar
                </button>
              </div>
            ))}

            {pratos.length === 0 && (
              <p className="text-gray-500 text-center py-6">
                Nenhum prato disponível neste cardápio.
              </p>
            )}
          </div>

        </main>

        <Footer />
      </div>
    </>
  );
}
