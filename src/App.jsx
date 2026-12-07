
function App() {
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

          <button className="botao-descobrir">
            Descobrir livros
          </button>
        </div>

      </main>

      <footer className="rodape">
        <p>Cada livro é uma nova jornada.</p>
      </footer>

    </div>
  );
}

export default App;

