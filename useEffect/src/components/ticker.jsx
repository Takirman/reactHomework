import { useState,useEffect } from "react"

export  function Ticker() {
    const [tick, setTick] = useState(0)
    
    useEffect(() => {
        const interval = setInterval(() => {
      setTick(prev => prev + 1)
      console.log('sec')
    }, 1000)

    return ()=> {clearInterval(interval)}

}, [])


    return <div>прошло секунд: {tick}</div>
  }