import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Board from "./components"
import LeaderBoard from './components/LeaderBoard'
import { Route, Routes } from "react-router-dom"
import { ToastContainer } from 'react-toastify'
import { useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)
  
  return (
    <>
      <Routes>
        <Route path='/' element={<Board />}></Route>
        <Route path='/Board' element={<LeaderBoard />}></Route>
      </Routes>
      <ToastContainer />

    </>
  )
}

export default App
