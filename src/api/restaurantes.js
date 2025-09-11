import api from "./index";

export const getRestaurantes = async () => {
  try {
    const response = await api.get("/restaurantes");
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar restaurantes:", error);
    return [];
  }
};

// Buscar restaurante específico
export const getRestauranteById = async (id) => {
  try {
    const response = await api.get(`/restaurantes/${id}`);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar restaurante:", error);
    return null;
  }
};
