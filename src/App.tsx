import './App.css'
import { Hola } from './components/hola'
import { ButtonTooltip } from './components/ButtonTooltip/ButtonTooltip'

function App() {
  return (
    <>
    <Hola />
    <ButtonTooltip 
      text='Buscador'
      href='http://google.es'
      title='Vamos a buscar'
      tooltip='Go google'
    />
    </>
  )
}

export default App
