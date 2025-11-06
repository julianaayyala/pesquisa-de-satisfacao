import './App.css'
import listaPesquisa from './componentes/listaPesquisa'
import Pesquisa from './componentes/Pesquisa-de-satisfacao'

function App() {

  return (
    <>
      <Pesquisa listaPesquisa={listaPesquisa} />
    </>
  )
}

export default App
