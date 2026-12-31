import { ClickCounter } from './components/clicker'
import './App.css'
import { Ticker } from './components/ticker'

function App() {

  return (
    <>
      <ClickCounter name={'Ваши клики'}/>
      <Ticker/>
    </>
  )
}

export default App
