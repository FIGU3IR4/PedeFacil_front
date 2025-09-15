import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CarrinhoProvider } from "./context/CarrinhoContext";
import Restaurantes from "./pages/Restaurantes/Restaurantes";
import RestauranteDetalhe from "./pages/Restaurantes/RestauranteDetalhe";
import Carrinho from "./pages/Carrinho/Carrinho";

function App() {
  return (
    <CarrinhoProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Restaurantes />} />
          <Route path="/restaurante/:id" element={<RestauranteDetalhe />} />
          <Route path="/carrinho" element={<Carrinho />} />
        </Routes>
      </Router>
    </CarrinhoProvider>
  );
}

export default App;
