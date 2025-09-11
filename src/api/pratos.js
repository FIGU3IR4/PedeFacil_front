import api from "./index";

export const getPratosByCardapio = async (cardapioId) => {
  try {
    const response = await api.get(`/pratos/cardapio/${cardapioId}`);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar pratos:", error);
    return [];
  }
};
