import { createContext, useContext, useState } from "react";

const CarrinhoContext = createContext();

export const CarrinhoProvider = ({ children }) => {
  const [itens, setItens] = useState([]);

  const adicionarAoCarrinho = (produto) => {
    setItens((prev) => [...prev, produto]);
  };

  const subtotal = itens.reduce((acc, item) => acc + (item.preco || 0), 0);

  return (
    <CarrinhoContext.Provider value={{ itens, adicionarAoCarrinho, subtotal }}>
      {children}
    </CarrinhoContext.Provider>
  );
};

export const useCarrinho = () => useContext(CarrinhoContext);
