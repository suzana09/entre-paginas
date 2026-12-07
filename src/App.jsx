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

      <header className="topo-biblioteca">
        <h1>Entre Páginas</h1>

        <nav>
          <a href="#inicio">Início</a>
          <a href="#historias">Biblioteca</a>
          <a href="#explorar">Explorar</a>
          <a href="#adaptacoes">Adaptações</a>
        </nav>
      </header>

      <main id="inicio">

        <section className="boas-vindas">
          <p className="pequeno-titulo">SUA BIBLIOTECA VIRTUAL</p>

          <h2>Bem-vindo à biblioteca.</h2>

          <p>
            Um lugar para encontrar histórias,
            descobrir novos universos e compartilhar experiências.
          </p>

          <input
            type="text"
            placeholder="O que você gostaria de ler?"
          />
        </section>

        <section className="historias" id="historias">
          <div className="titulo-secao">
            <p>UMA NOVA HISTÓRIA ESPERA POR VOCÊ</p>
            <h2>Histórias que combinam com você</h2>
          </div>

          <div className="livros">

            <div className="livro">
              <img
                src="https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg"
                alt="Capa do livro Orgulho e Preconceito"
              />
              <h3>Orgulho e Preconceito</h3>
              <p>Jane Austen</p>
            </div>

            <div className="livro">
              <img
                src="https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg"
                alt="Capa do livro O Hobbit"
              />
              <h3>O Hobbit</h3>
              <p>J. R. R. Tolkien</p>
            </div>

            <div className="livro">
              <img
                src="https://covers.openlibrary.org/b/isbn/9781508477675-L.jpg"
                alt="Capa de Sherlock Holmes"
              />
              <h3>Sherlock Holmes</h3>
              <p>Arthur Conan Doyle</p>
            </div>

          </div>
        </section>

        <section className="explorar" id="explorar">
          <div className="titulo-secao">
            <p>EXPLORE NOVAS POSSIBILIDADES</p>
            <h2>Explore a biblioteca</h2>
          </div>

          <div className="recursos">

            <div className="recurso">
              <h3>Quiz literário</h3>
              <p>
                Descubra quais livros combinam com sua personalidade.
              </p>
            </div>

            <div className="recurso">
              <h3>Roleta literária</h3>
              <p>
                Deixe a sorte escolher sua próxima leitura.
              </p>
            </div>

            <div className="recurso">
              <h3>Minha estante</h3>
              <p>
                Organize seus livros e registre suas opiniões.
              </p>
            </div>

            <div className="recurso">
              <h3>Clube dos leitores</h3>
              <p>
                Compartilhe leituras e experiências com seus amigos.
              </p>
            </div>

          </div>
        </section>

        <section className="adaptacoes" id="adaptacoes">
          <div className="titulo-secao">
            <p>HISTÓRIAS QUE GANHARAM VIDA</p>
            <h2>Do livro para as telas</h2>
          </div>

          <p>
            Descubra livros que também ganharam adaptações
            para o cinema e para a televisão.
          </p>
        </section>

      </main>

      <footer className="rodape">
        <p>Entre Páginas — Cada livro é uma nova jornada.</p>
      </footer>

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
