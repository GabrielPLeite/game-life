import Cofre from "./componentes/Cofre";

export default function App() {
  return (
    <main className="pagina">
      <h1>Cofre</h1>
      <Cofre />
      <footer className="rodape">versão {__VERSAO__}</footer>
    </main>
  );
}
