import { useCarrinho } from "../../context/CarrinhoContext";
import "./Carrinho.css";

export default function Carrinho() {
  const { carrinho, removerDoCarrinho } = useCarrinho();

  const total = carrinho.reduce((acc, item) => acc + item.preco, 0);

  return (
    <div className="carrinho-container">
      <h1 className="carrinho-title">Meu Carrinho</h1>

      {carrinho.length === 0 ? (
        <p className="carrinho-vazio">Seu carrinho está vazio 😔</p>
      ) : (
        <div className="carrinho-lista">
          {carrinho.map((item, index) => (
            <div key={index} className="carrinho-item">
              <div>
                <h3>{item.nome}</h3>
                <p className="item-preco">R$ {item.preco.toFixed(2)}</p>
              </div>
              <button
                className="btn-remover"
                onClick={() => removerDoCarrinho(item.id)}
              >
                Remover
              </button>
            </div>
          ))}
        </div>
      )}

      {carrinho.length > 0 && (
        <div className="carrinho-footer">
          <div className="carrinho-total">
            <span>Total:</span>
            <strong>R$ {total.toFixed(2)}</strong>
          </div>
          <button className="btn-finalizar">Finalizar Pedido</button>
        </div>
      )}
    </div>
  );
}
