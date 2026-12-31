import { useContext } from "react"
import { ThemeContext } from "../context/themeProvider.jsx"

export function Header(){
    const{theme} = useContext(ThemeContext)

    return (
        <header style={{
            background: theme === 'dark' ? '#000' : '#eee',
            color: theme === 'dark' ? '#fff' : '#000',
            padding: '20px'
        }}>
            <h1 style={{color: theme === 'dark' ? '#fff' : '#000',}}>
                Заголовок
            </h1>
            <p>Текущая тема:{theme}</p>
        </header>
    )
}

export function MainContent(){
    const{theme} = useContext(ThemeContext)

    return(
        <div style={{
            background: theme === 'dark' ? '#000' : '#fff',
            color: theme === 'dark' ? '#fff' : '#000',
            padding: '20px'
        }}>
            <p>Основной контент</p>
            <button>Обычная кнопка</button>
        </div>
    )
}

export function ThemeToggle(){
    const {toggleTheme} = useContext(ThemeContext)

    return(
            <button onClick={toggleTheme}>
                Сменить тему
            </button>
    )
}

//  Знаю что не хорошая практика так делать, тут чисто для удобства и чтобы не создавать новую папку