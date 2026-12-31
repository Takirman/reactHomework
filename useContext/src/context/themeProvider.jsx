import { useState } from "react"
import { ThemeContext } from "./themeContext"

export function ThemeProvider({children}){
     const [theme, setTheme] = useState('light')

    const toggleTheme = () => {
        setTheme(p => p === 'light' ? 'dark' : 'light')
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}