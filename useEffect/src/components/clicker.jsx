import { useState, useEffect } from "react"

    
export  function ClickCounter({ name }) {
        const [count, setCount] = useState(0)

        useEffect(()=> {
            console.log(`${count}`)
        })
             
        return (
          <button onClick={() => setCount(count + 1)}>
            {name}: {count}
          </button>
         )
     }