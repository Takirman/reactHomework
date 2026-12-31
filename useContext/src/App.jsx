import './App.css'
import { Header, MainContent, ThemeToggle } from './components/useContext'
import { Counter } from './components/useReducer_1'
import { ThemeToggleReducer } from './components/useReducer_2'
import { ThemeProvider } from './context/themeProvider'

function App() {

  return (
    <>
      <ThemeToggleReducer/>
       <Counter/>

       <ThemeProvider>
        <div style={{padding: '20px'}}>
          <Header/>
          <MainContent/>
          <ThemeToggle/>
        </div>
       </ThemeProvider>
    </>
  )
}

export default App
