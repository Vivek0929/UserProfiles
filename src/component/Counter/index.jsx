import "./index.css"
import { useState } from "react"
const Counter = () => { 
  const [count, setCount] = useState(0)

  const onIncrement = () => {
    // setCount(count + 1)
    setCount(prevCount => prevCount + 1)
    // console.log("Increment Button clicked")
  }

  const onDecrement = () => {
    // setCount(count - 1)
    setCount(prevCount => prevCount - 1)
    // console.log("Decrement Button clicked")
  }

  return (
    <div className="container">
      <h1 className="heading">Counter</h1>
      <p className="count">{count}</p>
      <div>
        <button type="button" className="button" typeof="submit" onClick={onIncrement}>Increment</button>
        <button type="button" className="button" typeof="submit" onClick={onDecrement}>Decrement</button>
      </div>
    </div>
  )
}

export default Counter 