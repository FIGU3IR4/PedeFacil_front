import React from "react";

export default function Header({ titulo = "Pede Fácil" }) {
  return (
    <header className="w-full bg-[#E42421] shadow-md">
      <div className="max-w-3xl mx-auto flex items-center justify-between p-4 relative">
        {/* Ícone de menu à esquerda */}
        <span className="text-white text-2xl cursor-pointer">☰</span>

        {/* Título centralizado */}
        <h1 className="text-white text-xl font-bold absolute left-1/2 transform -translate-x-1/2">
          {titulo}
        </h1>
      </div>
    </header>
  );
}
