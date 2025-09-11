export default function CardapioItem({ prato, onAdd }) {
  return (
    <div className="card">
      <h3>{prato.nome}</h3>
      <p>{prato.descricao}</p>
      <p>R$ {prato.preco.toFixed(2)}</p>
      <button onClick={onAdd}>Adicionar</button>
    </div>
  );
}
