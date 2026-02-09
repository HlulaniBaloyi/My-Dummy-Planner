import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Routes,BrowserRouter,Route} from 'react-router-dom'
import {Home} from "./pages/home.jsx"
import { Login } from './pages/login.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes>
     <Route path="/" element={<Login/>} />
      <Route path="/home" element={<Home/>} />
    </Routes>
      
      
    </BrowserRouter>
  )
}

export default App
