import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'

function MyApp() {
  return (
    <h1>Custom App2 !</h1>
  )
}

// const reactElement = {
//     type: 'a',
//     props: { // props is an object
//         href: 'https://google.com',
//         target: '_blank'
//     }, 
//     children: 'Click me to visit google'
// }

const anotherElement = (
  <a href="https://google.com" target='_blank'>Visit Google</a>
)

const anotherUser = "Chai aur User" //---> ye react me kaise injecct hoga?

// Let's make a element according to react
const reactElement = React.createElement(  // ye method by default automatically inject ho jata hai... kon inject karta hai?? Babble (transpiler)
  'a',
  {href: 'https://google.com', target: '_blank'}, 'click me to visit google', anotherUser // <--- Aise (last me.. jab sara dom tree ban jata hai... to saare variables as it is inject ho jaate hai)
)

createRoot(document.getElementById('root')).render(
  
    // <App/>
    // <MyApp/>
    reactElement //---> This won't work
    // anotherElement // ---> This Works ---> ye ek object me convert hoga... jaisa wo reactElement hai. type wagera... aisa nhi.. but jaisa react leta hai.. JUST LIKE NEECHE JO UPDATED reactElement HAI
  
)
