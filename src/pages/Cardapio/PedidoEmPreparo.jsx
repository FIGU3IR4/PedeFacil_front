import { useCarrinho } from '../../context/CarrinhoContext.jsx';
import { atualizarPedido } from '../../api/pedidos';

export default function PedidoEmPreparo({ pedidoId }) {
  const { itens, total, limparCarrinho } = useCarrinho();

  const adicionarNovosItens = async () => {
    try {
      const atualizado = await atualizarPedido(pedidoId, itens);
      alert(`Pedido atualizado! Novo total: R$ ${atualizado.total}`);
      limparCarrinho();
    } catch (err) {
      console.error(err);
      alert('Erro ao atualizar pedido');
    }
  };

  return (
    <div>
      <h1>Pedido em Preparo</h1>
      <ul>
        {itens.map(i => <li key={i.id}>{i.nome} - R$ {i.preco}</li>)}
      </ul>
      <p>Total: R$ {total}</p>
      <button onClick={adicionarNovosItens}>Atualizar Pedido</button>
    </div>
  );
}
