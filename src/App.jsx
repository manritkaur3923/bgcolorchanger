import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("pink")
  return (
    <div className='w-full h-screen duration-200' 
    style={{backgroundColor: color}}
    >
      <div className='bg-white px-4 py-4 flex flex-wrap justify-center'>

    <button onClick={()=>{setColor("red")}}>Red</button>
      </div>
    </div>
  )
}

export default App
