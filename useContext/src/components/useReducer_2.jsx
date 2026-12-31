import { useReducer } from "react";
import { themeReducer } from "../reducers/themeReducer";

export function ThemeToggleReducer(){
  const[theme,dispatch] = useReducer(themeReducer,'light')
  return(
    <div style={{
      padding: '20px',
      background:theme === 'dark'? '#000':'#fff',
      color:theme ==='dark'? '#fff':'#000'
    }}>
      <button onClick={()=> dispatch({type:'SET_THEME',payload:'light'})}>Светлая</button>
      <button onClick={()=> dispatch({type:'SET_THEME',payload:'dark'})}>Темная</button>
      <p>Текущая тема: {theme}</p>
    </div>
  )
  }
