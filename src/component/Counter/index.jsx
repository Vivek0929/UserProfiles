import "./index.css"
const Counter = () => { 
  const onIncrement = () => {
    console.log("Increment Button clicked")
  }

  const onDecrement = () => {
    console.log("Decrement Button clicked")
  }

  return (
    <div className="container">
      <h1 className="heading">Counter</h1>
      <p className="count">0</p>
      <div>
        <button type="button" className="button" type="submit" onClick={onIncrement}>Increment</button>
        <button type="button" className="button" type="submit" onClick={onDecrement}>Decrement</button>
      </div>
    </div>
  )
}

export default Counter 