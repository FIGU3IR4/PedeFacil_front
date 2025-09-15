import { useParams, useNavigate } from "react-router-dom";
import { useCarrinho } from "../../context/CarrinhoContext";
import Footer from "../../ComponentesReuti/Footer.jsx";

// Mock de pratos (pode expandir depois)
const pratosMock = [
  {
    id: "1",
    nome: "Asinha de frango",
    preco: 8.0,
    imagem: "/src/assets/asinha.jpg",
  },
  {
    id: "2",
    nome: "Carne com bacon",
    preco: 10.0,
    imagem: "/src/assets/carneComBacon.jpg",
  },
  {
    id: "3",
    nome: "Batata frita",
    preco: 30.0,
    imagem: "/src/assets/batataFrita.jpg",
  },
];

export default function RestauranteDetalhe() {
  const { id } = useParams();
  const { adicionarAoCarrinho } = useCarrinho();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Conteúdo principal */}
      <main className="flex-1 max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Cardápio do Restaurante {id}
        </h1>

        <div className="grid gap-4">
          {pratosMock.map((prato) => (
            <div
              key={prato.id}
              className="flex gap-4 bg-white p-4 rounded-lg shadow items-center"
            >
              <img
                src={prato.imagem}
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
                className="bg-[#71CA3A] text-white font-bold px-4 py-2 rounded-xl shadow hover:bg-green-600"
                onClick={() => {
                  adicionarAoCarrinho(prato);
                  navigate("/carrinho");
                }}
              >
                Adicionar
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Rodapé fixo */}
      <Footer />
    </div>
  );
}
