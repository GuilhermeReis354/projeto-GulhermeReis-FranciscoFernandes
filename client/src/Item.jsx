function Item({ jogo, onDelete }) {
  return (
    <li className="item">
      <div className="info-jogo">
        <strong>{jogo.name}</strong>
        <span className="detalhes">
          {jogo.platform} · {jogo.hours} horas
        </span>
      </div>
      <button className="botao-apagar" type="button" onClick={() => onDelete(jogo.id)}>
        Apagar
      </button>
    </li>
  )
}

export default Item
