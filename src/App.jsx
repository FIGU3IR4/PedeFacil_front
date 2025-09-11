import { CarrinhoProvider } from "./context/CarrinhoContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Restaurantes from "./pages/Restaurantes/Restaurantes";
import RestauranteDetalhe from "./pages/Restaurantes/RestauranteDetalhe";
import Header from "./ComponentesReuti/Header";

export default function App() {
  return (
    <CarrinhoProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          {/* Cabeçalho fixo */}
          <Header/>

          {/* Rotas */}
          <main className="pt-16"> {/* espaço para o header */}
            <Routes>
              <Route path="/" element={<Restaurantes />} />
              <Route path="/restaurante/:id" element={<RestauranteDetalhe />} />
            </Routes>
          </main>
        </div>
      </Router>
    </CarrinhoProvider>
  );
}
