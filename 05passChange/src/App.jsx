import { useState, useCallback, useEffect, useRef} from 'react'
import './index.css'

function App() {
  const [length, setLength] = useState(8)
  const [numAllow, setNumallow]=useState(false);
  const [charAllow, setCharallow]=useState(false);
  const [password, setPassword]=useState(""); 
  // This is to generate even the default pass when page loaded. 
  const [copied,setCopied]=useState(false)

 
  // useRef hook 

  const passRef= useRef(null)


  const passGenerator= useCallback(()=>{
    let pass =""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";// this is used to store the data from where we create pass

    if(numAllow) str+="0123456789"
    if(charAllow) str+="!@#$%^&*(){}[]~+=-_?/|"

    for (let i = 1; i <=length; i++) {
      let char =Math.floor(Math.random()*str.length +1)
      pass +=str.charAt(char);
      
    }

    setPassword(pass);

  }, [length, numAllow, charAllow, setPassword])

  const copyPassToClip = useCallback(()=>{
    passRef.current?.select()
    passRef.current?.setSelectionRange(0,10);
    window.navigator.clipboard.writeText(password) 
    setCopied(true);
    setTimeout(()=>{setCopied(false)},2000)
  },[password])
// useCallback is to use a functions part repeatedly as much as needed 

useEffect(()=>{
  passGenerator()
},[length, numAllow,charAllow, passGenerator])

  return (
   <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800'>

      <h1 className="text-white text-2xl text-center my-2">
        PASSWORD GENERATOR 
      </h1>

      <div className='flex shadow rounded-lg overflow-hidden mb-4'>

        <input
          type="text"
          value={password}
          className='outline-none w-full py-2 px-3 bg-white'
          placeholder='Password'
          readOnly
          ref ={passRef}
        />
        <button  onClick={copyPassToClip} className={`outline-none text-white bg-blue-500 px-3 py-0.5 shrink-0 ${copied?'bg-green-400' : 'bg-blue-500'}`}
        >{copied?'Copied!' : 'Copy'}</button>

      </div>

      <div className='flex text-sm gap-x-2'>

        <div className='flex items-center gap-x-1'>

          <input type="range" min={6} max={100} value={length} className='cursor-pointer'
          onChange={(e)=>{setLength(e.target.value)}} />
          <label >Length: {length}</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox"defaultChecked={numAllow} id="numInput" onChange={()=>{setNumallow((prev)=>!prev);}} /> 
          <label htmlFor="numInput">Numbers</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox"defaultChecked={charAllow} id="charInput" onChange={()=>{setCharallow((prev)=>!prev);}} /> <label htmlFor="numInput">Numbers</label>
        </div>

      </div>

    </div>
  </>
  )  
}

export default App

// useState, useCallback, useEffect
// useRef is a reference hook, if we want a ref of anything then this hook is used
