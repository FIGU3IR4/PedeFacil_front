import { useCarrinho } from "../../context/CarrinhoContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Carrinho() {
  const {
    itens,
    removerDoCarrinho,
    atualizarQuantidade,
    subtotal,
    limparCarrinho,
  } = useCarrinho();
  const navigate = useNavigate();
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);

  const confirmarPedido = () => {
    setPedidoConfirmado(true);
    limparCarrinho();

    // Redireciona para cardápio depois de 2 segundos
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  if (pedidoConfirmado) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
        <h2 className="text-2xl font-bold text-green-600 mb-4">
          ✅ Pedido realizado com sucesso!
        </h2>
        <p className="text-gray-600">Você será redirecionado ao cardápio...</p>
      </div>
    );
  }

  if (itens.length === 0) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-lg font-bold text-gray-700">Carrinho vazio 🛒</h2>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen max-w-sm mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Carrinho</h1>

      {itens.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 bg-white p-4 mb-3 rounded-lg shadow"
        >
          <img
            src={item.imagem}
            alt={item.nome}
            className="w-28 h-28 object-cover rounded-lg"
          />
          <div className="flex flex-col flex-grow">
            <span className="font-semibold text-gray-700">{item.nome}</span>
            <span className="text-gray-500">
              R$ {item.preco.toFixed(2)} x {item.quantidade}
            </span>

            <div className="flex items-center gap-2 mt-2">
              <button
                className="px-2 py-1 bg-gray-200 rounded"
                onClick={() =>
                  atualizarQuantidade(item.id, item.quantidade - 1)
                }
              >
                -
              </button>
              <span>{item.quantidade}</span>
              <button
                className="px-2 py-1 bg-gray-200 rounded"
                onClick={() =>
                  atualizarQuantidade(item.id, item.quantidade + 1)
                }
              >
                +
              </button>
            </div>
          </div>
          <button
            className="text-red-500 font-bold"
            onClick={() => removerDoCarrinho(item.id)}
          >
            🗑️
          </button>
        </div>
      ))}

      <div className="mt-6 flex flex-col gap-3">
        <span className="text-lg font-semibold">
          Total: R$ {subtotal.toFixed(2)}
        </span>
        <button
          className="bg-[#F27C26] text-white font-bold py-3 rounded-lg hover:bg-orange-600"
          onClick={confirmarPedido}
        >
          Confirmar Pedido
        </button>
      </div>
    </div>
  );
}
