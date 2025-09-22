import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CarrinhoProvider } from "./context/CarrinhoContext";
import Restaurantes from "./pages/Restaurantes/Restaurantes";
import RestauranteDetalhe from "./pages/Restaurantes/RestauranteDetalhe";
import Carrinho from "./pages/Carrinho/Carrinho";
import Header from "./ComponentesReuti/Header"

function App() {
  return (
    
    <CarrinhoProvider>
      <Header></Header>
      <div className="app-container">
        <Router>
          <Routes>
            <Route path="/" element={<Restaurantes />} />
            <Route path="/restaurante/:id" element={<RestauranteDetalhe />} />
            <Route path="/carrinho" element={<Carrinho />} />
          </Routes>
        </Router>
      </div>
    </CarrinhoProvider>
  );
}


export default App;
