import { useNavigate } from "react-router-dom";
import asinha from "../../assets/asinha.jpg";
import carne from "../../assets/carneComBacon.jpg";
import batata from "../../assets/batataFrita.jpg";

const produtos = [
  { id: "1", nome: "ASINHA", preco: 8.0, imagem: asinha },
  { id: "2", nome: "CARNE COM BACON", preco: 10.0, imagem: carne },
  { id: "3", nome: "BATATA FRITA", preco: 12.0, imagem: batata },
];

export default function Cardapio() {
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">CARDÁPIO</h2>
      <div className="space-y-4">
        {produtos.map((produto) => (
          <div
            key={produto.id}
            className="flex items-center justify-between border p-3 rounded-lg shadow-sm"
          >
            {/* Imagem + Nome + Preço */}
            <div className="flex items-center gap-3">
              <img
                src={produto.imagem}
                alt={produto.nome}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-semibold">{produto.nome}</h3>
                <p>R$ {produto.preco.toFixed(2)}</p>
              </div>
            </div>

            {/* Botão Adicionar */}
            <button
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
              onClick={() => navigate(`/carrinho/${produto.id}`)}
            >
              Adicionar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
