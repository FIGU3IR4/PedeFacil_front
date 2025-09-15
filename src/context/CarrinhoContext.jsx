import { createContext, useContext, useState } from "react";

const CarrinhoContext = createContext();

export const CarrinhoProvider = ({ children }) => {
  const [itens, setItens] = useState([]);

  const adicionarAoCarrinho = (prato) => {
    setItens((prev) => {
      const existente = prev.find((item) => item.id === prato.id);
      if (existente) {
        return prev.map((item) =>
          item.id === prato.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...prev, { ...prato, quantidade: 1 }];
    });
  };

  const removerDoCarrinho = (id) => {
    setItens((prev) => prev.filter((item) => item.id !== id));
  };

  const atualizarQuantidade = (id, quantidade) => {
    setItens((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantidade: Math.max(1, quantidade) } : item
      )
    );
  };

  const subtotal = itens.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  const limparCarrinho = () => setItens([]);

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        adicionarAoCarrinho,
        removerDoCarrinho,
        atualizarQuantidade,
        subtotal,
        limparCarrinho,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
};

export const useCarrinho = () => useContext(CarrinhoContext);
