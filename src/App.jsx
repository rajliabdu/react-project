import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// import Parent from './components/Parent'
import Home from './pages/Home'
import Counter from './pages/Counter'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Parent/> */}
      <Home/>
       <Counter


       />
    </>
  )
}

export default App
