import api from "./index";

export const getCardapiosByRestaurante = async (restauranteId) => {
  try {
    const response = await api.get(`/cardapio/restaurante/${restauranteId}`);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar cardápios:", error);
    return [];
  }
};
