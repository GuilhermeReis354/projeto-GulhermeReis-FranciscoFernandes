import { useState } from 'react'

const PLATAFORMAS = ['PC', 'PlayStation', 'Xbox', 'Switch']

function Formulario({ onAdicionar }) {
  const [name, setName] = useState('')
  const [platform, setPlatform] = useState(PLATAFORMAS[0])
  const [hours, setHours] = useState('0')
  const [erro, setErro] = useState(null)
  const [aAdicionar, setAAdicionar] = useState(false)

  async function submeter(evento) {
    evento.preventDefault()
    setErro(null)
    setAAdicionar(true)

    try {
      await onAdicionar({ name, platform, hours: Number(hours) })
      setName('')
      setHours('0')
    } catch (erroPedido) {
      setErro(erroPedido.message || 'Não foi possível adicionar o jogo.')
    } finally {
      setAAdicionar(false)
    }
  }

  return (
    <form className="formulario" onSubmit={submeter}>
      <h2>Adicionar jogo</h2>
      <label>
        Nome
        <input
          type="text"
          value={name}
          onChange={(evento) => setName(evento.target.value)}
          maxLength={100}
          required
        />
      </label>
      <label>
        Plataforma
        <select value={platform} onChange={(evento) => setPlatform(evento.target.value)}>
          {PLATAFORMAS.map((opcao) => <option key={opcao} value={opcao}>{opcao}</option>)}
        </select>
      </label>
      <label>
        Horas jogadas
        <input
          type="number"
          min="0"
          step="any"
          value={hours}
          onChange={(evento) => setHours(evento.target.value)}
          required
        />
      </label>
      <button type="submit" disabled={aAdicionar}>
        {aAdicionar ? 'A adicionar...' : 'Adicionar jogo'}
      </button>
      {erro && <p className="erro formulario-erro" role="alert">{erro}</p>}
    </form>
  )
}

export default Formulario