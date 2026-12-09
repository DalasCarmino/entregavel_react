import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Card from './components/Card/Card'
import Lista from './components/Lista/Lista'

function App() {
  const tecnologias = ['React', 'Vite', 'JSX', 'Componentes', 'Props']

  return (
    <>
      <Header titulo="Minha Primeira Aplicação React" />

      <main className="conteudo">
        <Card
          titulo="Componentização"
          descricao="Dividir a interface em pedaços pequenos e reutilizáveis."
        />
        <Card
          titulo="Props"
          descricao="Forma de passar dados de um componente pai para um filho."
        />

        <h2>Tecnologias estudadas</h2>
        <Lista itens={tecnologias} />
      </main>

      <Footer texto="© 2026 - Carmino Costa - Todos os direitos reservados" />
    </>
  )
}

export default App
