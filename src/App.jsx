
import { useState } from 'react'
import { Routes, Route, Link, useParams } from 'react-router-dom'

// LISTA DE LIVROS
const livros = [
  {
    id: 1,
    titulo: 'Harry Potter e a Pedra Filosofal',
    autor: 'J. K. Rowling',
    genero: 'Fantasia',
    descricao: 'Um garoto descobre que pertence a um mundo mágico e começa uma jornada cheia de descobertas.',
    capa: 'https://covers.openlibrary.org/b/id/7984916-L.jpg'
  },
  {
    id: 2,
    titulo: 'Percy Jackson e o Ladrão de Raios',
    autor: 'Rick Riordan',
    genero: 'Fantasia',
    descricao: 'Percy descobre que os deuses da mitologia grega são reais e que sua vida está prestes a mudar.',
    capa: 'https://covers.openlibrary.org/b/id/8231856-L.jpg'
  },
  {
    id: 3,
    titulo: '1984',
    autor: 'George Orwell',
    genero: 'Ficção',
    descricao: 'Em uma sociedade controlada, Winston começa a questionar o mundo em que vive.',
    capa: 'https://covers.openlibrary.org/b/id/7222246-L.jpg'
  },
  {
    id: 4,
    titulo: 'O Hobbit',
    autor: 'J. R. R. Tolkien',
    genero: 'Fantasia',
    descricao: 'Bilbo Bolseiro embarca em uma aventura inesperada por terras desconhecidas.',
    capa: 'https://covers.openlibrary.org/b/id/6979861-L.jpg'
  },
  {
    id: 5,
    titulo: 'Orgulho e Preconceito',
    autor: 'Jane Austen',
    genero: 'Romance',
    descricao: 'Uma história sobre relacionamentos, diferenças sociais e descobertas.',
    capa: 'https://covers.openlibrary.org/b/id/8231857-L.jpg'
  },
  {
    id: 6,
    titulo: 'Sherlock Holmes',
    autor: 'Arthur Conan Doyle',
    genero: 'Mistério',
    descricao: 'Acompanhe as investigações de um dos detetives mais conhecidos da literatura.',
    capa: 'https://covers.openlibrary.org/b/id/8231991-L.jpg'
  }
]

// CABEÇALHO
function Cabecalho() {
  return (
    <header className="cabecalho">
      <Link to="/" className="logo">Entre Páginas</Link>

      <nav>
        <Link to="/biblioteca">Início</Link>
        <Link to="/livros">Livros</Link>
        <Link to="/quiz">Quiz</Link>
        <Link to="/roleta">Roleta</Link>
        <Link to="/minha-estante">Minha estante</Link>
        <Link to="/clubes">Clube de leitura</Link>
      </nav>
    </header>
  )
}

// RODAPÉ
function Rodape() {
  return (
    <footer className="rodape">
      <p>Entre Páginas — Um universo de histórias espera por você.</p>
    </footer>
  )
}

// CARTÃO DE LIVRO
function LivroCard({ livro }) {
  return (
    <div className="livro-card">
      <img src={livro.capa} alt={livro.titulo} />
      <h3>{livro.titulo}</h3>
      <p>{livro.autor}</p>

      <Link to={`/livro/${livro.id}`}>
        Conhecer livro
      </Link>
    </div>
  )
}

// PÁGINA INICIAL
function Inicio() {
  return (
    <>
      <section className="inicio">
        <p>Bem-vindo à sua biblioteca virtual</p>

        <h1>Descubra seu próximo personagem</h1>

        <p>
          Encontre livros, explore novos mundos,
          conecte-se com seus amigos e descubra
          histórias que combinam com você.
        </p>

        <Link to="/biblioteca" className="botao">
          Descobrir livros
        </Link>
      </section>

      <section className="conteudo">
        <h2>Um mundo de histórias</h2>
        <p>Explore nossa biblioteca e encontre sua próxima leitura.</p>

        <div className="grade-livros">
          {livros.slice(0, 3).map(livro => (
            <LivroCard key={livro.id} livro={livro} />
          ))}
        </div>
      </section>
    </>
  )
}

// PÁGINA DA BIBLIOTECA
function Biblioteca() {
  return (
    <main className="conteudo">
      <h1>Bem-vindo à biblioteca!</h1>
      <p>Que história você vai descobrir hoje?</p>

      <h2>Histórias que combinam com você</h2>

      <div className="grade-livros">
        {livros.slice(0, 3).map(livro => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>

      <h2>Explore a biblioteca</h2>

      <div className="grade-livros">
        {livros.slice(3).map(livro => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
    </main>
  )
}

// CATÁLOGO
function Catalogo() {
  const [busca, setBusca] = useState('')
  const [genero, setGenero] = useState('Todos')

  const filtrados = livros.filter(livro => {
    const combinaBusca = livro.titulo
      .toLowerCase()
      .includes(busca.toLowerCase())

    const combinaGenero =
      genero === 'Todos' || livro.genero === genero

    return combinaBusca && combinaGenero
  })

  return (
    <main className="conteudo">
      <h1>Explore os livros</h1>

      <input
        type="text"
        placeholder="Buscar livro..."
        value={busca}
        onChange={e => setBusca(e.target.value)}
      />

      <select
        value={genero}
        onChange={e => setGenero(e.target.value)}
      >
        <option>Todos</option>
        <option>Fantasia</option>
        <option>Romance</option>
        <option>Mistério</option>
        <option>Ficção</option>
      </select>

      <div className="grade-livros">
        {filtrados.map(livro => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>

      {filtrados.length === 0 && (
        <p>Nenhum livro encontrado.</p>
      )}
    </main>
  )
}

// DETALHES DO LIVRO
function DetalhesLivro() {
  const { id } = useParams()
  const livro = livros.find(item => item.id === Number(id))

  if (!livro) {
    return (
      <main className="conteudo">
        <h1>Livro não encontrado.</h1>
      </main>
    )
  }

  return (
    <main className="conteudo detalhes">
      <img src={livro.capa} alt={livro.titulo} />

      <div>
        <h1>{livro.titulo}</h1>
        <p>Autor: {livro.autor}</p>
        <p>Gênero: {livro.genero}</p>
        <p>{livro.descricao}</p>

        <Link to="/livros">Voltar para os livros</Link>
      </div>
    </main>
  )
}

// QUIZ LITERÁRIO
function Quiz() {
  const perguntas = [
    {
      pergunta: 'Qual aventura combina mais com você?',
      opcoes: [
        'Um mundo mágico',
        'Uma grande investigação',
        'Uma história emocionante'
      ]
    },
    {
      pergunta: 'Qual cenário você escolheria?',
      opcoes: [
        'Um castelo encantado',
        'Uma cidade misteriosa',
        'Um mundo diferente'
      ]
    },
    {
      pergunta: 'O que você mais procura em um livro?',
      opcoes: [
        'Fantasia',
        'Mistério',
        'Reflexão'
      ]
    }
  ]

  const [numero, setNumero] = useState(0)
  const [resultado, setResultado] = useState(false)

  function responder() {
    if (numero < perguntas.length - 1) {
      setNumero(numero + 1)
    } else {
      setResultado(true)
    }
  }

  function reiniciar() {
    setNumero(0)
    setResultado(false)
  }

  return (
    <main className="conteudo">
      <h1>Quiz literário</h1>

      {!resultado ? (
        <>
          <p>Pergunta {numero + 1} de {perguntas.length}</p>

          <h2>{perguntas[numero].pergunta}</h2>

          {perguntas[numero].opcoes.map(opcao => (
            <button key={opcao} onClick={responder}>
              {opcao}
            </button>
          ))}
        </>
      ) : (
        <>
          <h2>Suas próximas leituras!</h2>
          <p>Estas histórias podem combinar com você.</p>

          <div className="grade-livros">
            {livros.slice(0, 3).map(livro => (
              <LivroCard key={livro.id} livro={livro} />
            ))}
          </div>

          <button onClick={reiniciar}>
            Fazer novamente
          </button>
        </>
      )}
    </main>
  )
}

// ROLETA LITERÁRIA
function Roleta() {
  const [genero, setGenero] = useState('Todos')
  const [sorteado, setSorteado] = useState(null)

  function girar() {
    const opcoes = genero === 'Todos'
      ? livros
      : livros.filter(livro => livro.genero === genero)

    const indice = Math.floor(Math.random() * opcoes.length)

    setSorteado(opcoes[indice])
  }

  return (
    <main className="conteudo">
      <h1>Roleta literária</h1>
      <p>Deixe a sorte escolher sua próxima leitura!</p>

      <select
        value={genero}
        onChange={e => setGenero(e.target.value)}
      >
        <option>Todos</option>
        <option>Fantasia</option>
        <option>Romance</option>
        <option>Mistério</option>
        <option>Ficção</option>
      </select>

      <button onClick={girar}>Girar roleta</button>

      {sorteado && (
        <div className="resultado-roleta">
          <h2>Sua leitura sorteada foi:</h2>
          <LivroCard livro={sorteado} />
        </div>
      )}
    </main>
  )
}

// MINHA ESTANTE
function MinhaEstante() {
  const [estante, setEstante] = useState([])
  const [status, setStatus] = useState('Quero ler')

  function adicionar(livro) {
    const jaExiste = estante.some(item => item.id === livro.id)

    if (!jaExiste) {
      setEstante([
        ...estante,
        { ...livro, status, nota: 0 }
      ])
    }
  }

  function mudarStatus(id, novoStatus) {
    setEstante(estante.map(livro =>
      livro.id === id
        ? { ...livro, status: novoStatus }
        : livro
    ))
  }

  function avaliar(id, nota) {
    setEstante(estante.map(livro =>
      livro.id === id
        ? { ...livro, nota }
        : livro
    ))
  }

  return (
    <main className="conteudo">
      <h1>Minha estante</h1>
      <p>Organize suas leituras e acompanhe sua jornada literária.</p>

      <select
        value={status}
        onChange={e => setStatus(e.target.value)}
      >
        <option>Quero ler</option>
        <option>Estou lendo</option>
        <option>Já li</option>
        <option>Favoritos</option>
      </select>

      <h2>Adicionar livros</h2>

      <div className="grade-livros">
        {livros.map(livro => (
          <div className="livro-card" key={livro.id}>
            <img src={livro.capa} alt={livro.titulo} />
            <h3>{livro.titulo}</h3>

            <button onClick={() => adicionar(livro)}>
              Adicionar à estante
            </button>
          </div>
        ))}
      </div>

      <h2>Meus livros</h2>

      {estante.length === 0 && (
        <p>Sua estante ainda está vazia.</p>
      )}

      <div className="grade-livros">
        {estante.map(livro => (
          <div className="livro-card" key={livro.id}>
            <img src={livro.capa} alt={livro.titulo} />
            <h3>{livro.titulo}</h3>

            <select
              value={livro.status}
              onChange={e =>
                mudarStatus(livro.id, e.target.value)
              }
            >
              <option>Quero ler</option>
              <option>Estou lendo</option>
              <option>Já li</option>
              <option>Favoritos</option>
            </select>

            <p>Sua avaliação: {livro.nota || 'Sem avaliação'}</p>

            {[1, 2, 3, 4, 5].map(nota => (
              <button
                key={nota}
                onClick={() => avaliar(livro.id, nota)}
              >
                {nota} ★
              </button>
            ))}
          </div>
        ))}
      </div>
    </main>
  )
}

// CLUBE DE LEITURA
function Clubes() {
  const [nome, setNome] = useState('')
  const [livro, setLivro] = useState('')
  const [participantes, setParticipantes] = useState(4)
  const [criado, setCriado] = useState(false)

  function criarClube(e) {
    e.preventDefault()

    if (nome.trim() && livro.trim()) {
      setCriado(true)
    }
  }

  return (
    <main className="conteudo">
      <h1>Clube dos leitores</h1>
      <p>Compartilhe uma leitura e acompanhe o progresso do grupo.</p>

      <form onSubmit={criarClube}>
        <input
          placeholder="Nome do clube"
          value={nome}
          onChange={e => setNome(e.target.value)}
        />

        <input
          placeholder="Livro escolhido"
          value={livro}
          onChange={e => setLivro(e.target.value)}
        />

        <label>Quantidade de participantes</label>

        <input
          type="number"
          min="1"
          max="20"
          value={participantes}
          onChange={e => setParticipantes(e.target.value)}
        />

        <button type="submit">Criar clube</button>
      </form>

      {criado && (
        <div className="resultado-clube">
          <h2>{nome}</h2>
          <p>Livro: {livro}</p>
          <p>Participantes: {participantes}</p>
          <p>Meta de leitura: 15 dias</p>
          <p>Progresso: 0%</p>
        </div>
      )}
    </main>
  )
}

// ROTAS DO SITE
export default function App() {
  return (
    <>
      <Cabecalho />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/biblioteca" element={<Biblioteca />} />
        <Route path="/livros" element={<Catalogo />} />
        <Route path="/livro/:id" element={<DetalhesLivro />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/roleta" element={<Roleta />} />
        <Route path="/minha-estante" element={<MinhaEstante />} />
        <Route path="/clubes" element={<Clubes />} />
      </Routes>

      <Rodape />
    </>
  )
}
