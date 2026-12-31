import { useReducer } from "react"
import { counterReducer } from "../reducers/counterReducer"

export function Counter(){
    const initialState = {count: 0}
    const[state, dispatch] = useReducer(counterReducer, initialState)
    return(
        <div>
            <h1>Счетчик: {state.count}</h1>
            <button onClick={()=> dispatch({type:'INCREMENT'})}>+</button>
            <button onClick={()=> dispatch({type:'DECREMENT'})}>-</button>
            <button onClick={()=> dispatch({type:'MULTI', value: 2})}>*</button>
            <button onClick={()=> dispatch({type:'RESET'})}>Сбросить</button>
        </div>
    )
}