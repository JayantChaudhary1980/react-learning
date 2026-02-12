import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] =  useState(5) // 'useState' is a hook ---> responsible for change in state

  // let counter = 6;

  const addValue = () => {
    // counter = counter + 1;
    // setCounter(() => {}) --> setCounter k andar  callback accept karta hai
    setCounter((prevCounter) => prevCounter + 1)
    // Or
    setCounter(counter => counter + 1)
    setCounter(counter + 1) // Wrong 
    setCounter(counter + 1) // Wrong - wont update counter
    // console.log("Value added", Math.random(), counter);
  }
/*
INTERVIEW CONCEPT: useState batching + stale state

❌ Multiple setCounter(counter + 1) in same function
   → counter value is NOT updated immediately
   → React batches updates for performance
   → all updates use the SAME old value
   → result: counter increases only by 1

WHY?
- useState updates are async
- React batches state updates inside an event
- counter is a snapshot, not live-updating

✅ Correct way: Functional updater
setCounter(prevCounter => prevCounter + 1)

WHY THIS WORKS?
- React passes the latest state to the callback
- Each update runs sequentially with updated value
- No stale data, no batching issue

RULE TO REMEMBER (INTERVIEW GOLD):
- If new state depends on old state → ALWAYS use callback form

BAD (stale state):
setCounter(counter + 1)

GOOD (safe):
setCounter(prev => prev + 1)
*/

  const removeValue = () => {
    if(counter > 0){
      setCounter(counter - 1);
    }
  }

  return (
    <>
      <h1>Chai aur react</h1>
      <h2>Counter Value: {counter}</h2>

      <button onClick={addValue}>Add Value {counter}</button> <br />
      <button onClick={removeValue}>Remove Value {counter}</button>
      <footer>Footer: {counter}</footer>
    </>
  )
}

export default App