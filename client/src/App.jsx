import { useEffect, useState } from 'react'
import Item from './Item.jsx'
import Formulario from './Formulario.jsx'

const API_URL = 'http://localhost:3001/api/jogos'
const PLATAFORMAS = ['PC', 'PlayStation', 'Xbox', 'Switch']

function App() {
  const [jogos, setJogos] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState(null)
  const [erroAcao, setErroAcao] = useState(null)
  const [pesquisa, setPesquisa] = useState('')
  const [plataforma, setPlataforma] = useState('Todas')
  const [ordem, setOrdem] = useState('original')

  useEffect(() => {
    fetch(API_URL)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error('Erro ' + resposta.status)
        }
        return resposta.json()
      })
      .then((dados) => setJogos(dados))
      .catch(() => setErro('Não foi possível carregar os jogos. O servidor está ligado?'))
      .finally(() => setLoading(false))
  }, [])

  async function adicionarJogo(dados) {
    setErroAcao(null)
    const resposta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    })

    if (!resposta.ok) {
      const resultado = await resposta.json().catch(() => ({}))
      throw new Error(resultado.error || 'Não foi possível adicionar o jogo.')
    }

    const jogo = await resposta.json()
    setJogos((atuais) => [...atuais, jogo])
    return jogo
  }

  async function apagarJogo(id) {
    setErroAcao(null)
    try {
      const resposta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!resposta.ok) {
        const resultado = await resposta.json().catch(() => ({}))
        throw new Error(resultado.error || 'Não foi possível apagar o jogo.')
      }
      setJogos((atuais) => atuais.filter((jogo) => jogo.id !== id))
    } catch (erroPedido) {
      setErroAcao(erroPedido.message || 'Não foi possível apagar o jogo.')
    }
  }

  const jogosFiltrados = jogos.filter((jogo) => {
    const correspondeNome = jogo.name.toLocaleLowerCase('pt-PT').includes(pesquisa.trim().toLocaleLowerCase('pt-PT'))
    const correspondePlataforma = plataforma === 'Todas' || jogo.platform === plataforma
    return correspondeNome && correspondePlataforma
  })

  const jogosOrdenados = [...jogosFiltrados].sort((a, b) => {
    if (ordem === 'nome') return a.name.localeCompare(b.name, 'pt-PT')
    if (ordem === 'horas') return b.hours - a.hours
    return a.id - b.id
  })

  return (
    <main>
      <h1>Os nossos videojogos</h1>

      {loading && <p className="aviso">A carregar...</p>}

      {erro && <p className="aviso erro">{erro}</p>}

      {!loading && !erro && (
        <>
          <Formulario onAdicionar={adicionarJogo} />

          <section className="explorar" aria-label="Procurar jogos">
            <label>
              Procurar por nome
              <input
                type="search"
                value={pesquisa}
                onChange={(evento) => setPesquisa(evento.target.value)}
                placeholder="Ex.: Celeste"
              />
            </label>
            <label>
              Plataforma
              <select value={plataforma} onChange={(evento) => setPlataforma(evento.target.value)}>
                <option value="Todas">Todas</option>
                {PLATAFORMAS.map((opcao) => <option key={opcao} value={opcao}>{opcao}</option>)}
              </select>
            </label>
            <label>
              Ordenar por
              <select value={ordem} onChange={(evento) => setOrdem(evento.target.value)}>
                <option value="original">Ordem de entrada</option>
                <option value="nome">Nome (A-Z)</option>
                <option value="horas">Mais horas primeiro</option>
              </select>
            </label>
          </section>

          {erroAcao && <p className="aviso erro" role="alert">{erroAcao}</p>}
          <p className="contagem">A mostrar {jogosFiltrados.length} de {jogos.length}</p>

          {jogosFiltrados.length > 0 ? (
            <ul className="lista">
              {jogosOrdenados.map((jogo) => (
                <Item key={jogo.id} jogo={jogo} onDelete={apagarJogo} />
              ))}
            </ul>
          ) : (
            <p className="aviso">Não foram encontrados jogos.</p>
          )}
        </>
      )}
    </main>
  )
}

export default App
