import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'
import Card2 from './components/Card2'
function App() {
  const [count, setCount] = useState(0)
let myObj={
  name: "Ayush", age:21
}
let newArr=[1,2,3,4,5]
  return (
    <>
   <div className="min-h-screen bg-slate-900 flex flex-col gap-8 items-center pt-20">
      <h1 className="bg-green-400 text-black text-5xl px-4 py-2 rounded">
        Tailwind Test
      </h1>

      <Card />
      <Card channel="Ayush Dubey" details={myObj} arr={newArr} /> 
      
      {/* Gives this--- 
        arr: (5) [1, 2, 3, 4, 5]
        channel: "Ayush Dubey"
        details: {name: 'Ayush', age: 21}
        [[Prototype]]: Object 
        */}
        <Card2 username="Ayush@21" btnText="Click Me"/>
      </div>
    </>
  )
}

export default App
