import api from './index';

export const atualizarPedido = async (pedidoId, novosItens) => {
  const res = await api.patch(`/pedidos/${pedidoId}`, { itens: novosItens });
  return res.data;
};
