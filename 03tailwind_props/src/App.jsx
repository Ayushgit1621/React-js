import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'
import Card from './components/Card'
function App() {
  const [count, setCount] = useState(0)
  let myObj ={
    name:"Ayush", age:21
  }
  let newarr =[1,2,3,4,4]

  return (
    <>
      <div className="min-h-screen bg-slate-900 flex flex-col items-center pt-20">
      {/* Heading */}
      <h1 className="bg-green-400 text-black text-5xl px-4 py-2 rounded">
        Tailwind Test
      </h1>

      {/* Card */}
      <Card channel="Ayush Dubey" details={myObj} arr={newarr} />
      <Card />
      //If we want to add more cards but with diff content or some changes in the content , we use props to pass content. This is to make the components dynamic and reusable.
    </div>
    
    </> 

  )
}

export default App
