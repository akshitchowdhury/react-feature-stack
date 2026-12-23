import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ColorCarousel from './Components/ColorCarousel'
import Otp from './Components/Otp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <ColorCarousel/> */}
    <Otp/>
    </>
  )
}

export default App
