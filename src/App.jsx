l
import { Routes, Route, Link } from 'react-router-dom';

function PaginaInicial() {
  return (
    <div className="pagina-inicial">

      <header className="cabecalho">
        <h1>Entre Páginas</h1>
        <p>Um universo de histórias espera por você.</p>
      </header>

      <main className="apresentacao">
        <div className="conteudo">
          <h2>Descubra seu próximo personagem</h2>

          <p>
            Encontre livros, explore novos mundos,
            conecte-se com seus amigos e descubra
            histórias que combinam com você.
          </p>

          <Link to="/biblioteca" className="botao-descobrir">
            Descobrir livros
          </Link>
        </div>
      </main>

      <footer className="rodape">
        <p>Cada livro é uma nova jornada.</p>
      </footer>

    </div>
  );
}

function Biblioteca() {
  return (
    <div className="pagina-biblioteca">
      <header className="cabecalho">
        <h1>Entre Páginas</h1>
        <p>Bem-vindo à biblioteca virtual.</p>
      </header>

      <main className="conteudo-biblioteca">
        <h2>Um lugar para encontrar histórias</h2>
        <p>
          Explore novos universos, descubra livros
          e compartilhe experiências.
        </p>
      </main>

      <Link to="/" className="botao-descobrir">
        Voltar ao início
      </Link>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PaginaInicial />} />
      <Route path="/biblioteca" element={<Biblioteca />} />
    </Routes>
  );
}

export default App;
