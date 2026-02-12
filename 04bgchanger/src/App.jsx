import { useState } from "react"

function App() {
  const [color, setColor] = useState("olive")

  return (
    <div className="w-full h-screen duration-200" style={{ backgroundColor: color }}>
      <div className="fixed bottom-12 inset-x-0 flex justify-center px-2">
        <div className="flex gap-3 shadow-lg bg-white px-4 py-2 rounded">
          <button
          onClick={() => setColor("red")}
          // onClick={setColor()} ---> Wrong
          className="outline-none px-4 py-1 rounded-full" style={{backgroundColor : "red"}}>Red</button>
          <button onClick={() => setColor("green")} className="outline-none px-4 py-1 rounded-full" style={{backgroundColor : "green"}}>green</button>
          <button onClick={() => setColor("blue")} className="outline-none px-4 py-1 rounded-full" style={{backgroundColor : "blue"}}>blue</button>
          <button className="outline-none px-4 py-1 rounded-full" style={{backgroundColor : "yellow"}}>yellow</button>
          <button className="outline-none px-4 py-1 rounded-full" style={{backgroundColor : "gray"}}>gray</button>
          <button className="outline-none px-4 py-1 rounded-full"   style={{backgroundColor : "orange"}}>orange</button>
        </div>
      </div>
    </div>
  )
}

/*
onClick expects a function reference, not the result of a function
onClick={setColor("red")} is wrong because setColor("red") runs immediately during render
the return value of setColor is passed to onClick instead of a function

onClick={setColor} works only when no parameters are needed

when parameters are required, wrap the call in a callback function
this passes a function to onClick, not an executed result
example:
 onClick={() => setColor("red")}

this is not a React issue
this is basic JavaScript: function reference vs function execution

setColor itself is already a function
onClick wants the function, not what the function returns

arrow function creates a new function
React calls it only when the click happens

on page refresh, state resets to initial value
useState("olive") runs again because the component re-mounts
React state does not persist after refresh

adding more colors is just repeating the same pattern
copy button and change the value passed to setColor
*/

export default App
