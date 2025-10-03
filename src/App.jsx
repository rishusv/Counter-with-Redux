import { useSelector, useDispatch } from 'react-redux'
import './App.css'
import { increment, decrement, reset,incrementByAmount } from './features/counter/counterSlice'
import { useState } from 'react';

function App() {
  const [amount, setAmount] = useState(0);
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  const incrementHandler = () => {
    dispatch(increment())
  }

  const decrementHandler = () => {
    dispatch(decrement())
  }

  const resetHandler = () => {
    dispatch(reset())
  }

  const incByAmountHandler = () => {
    dispatch(incrementByAmount(amount))
  }

  return (
    <>
      <h1>Counter with redux</h1>
      <button> Count : {count} </button>
      <br />
      <br />
      <div className="button-container" style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={incrementHandler}> +</button>
        <button onClick={resetHandler}> Reset</button>
        <button onClick={decrementHandler}> -</button>
      </div>
      <br />
      <br />
      <input
        type="Number"
        value={amount}
        placeholder='Enter Amount'
        onChange={(e) => setAmount(e.target.value)}
      />
      <br />
      <br />
      <button onClick={incByAmountHandler}>Inc By Amount</button>

    </>
  )
}

export default App
