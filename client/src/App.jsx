import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import JoinHandler from './components/JoinHandler'
import ChatLayout from './components/ChatLayout'
import ChatWindow from './components/ChatWindow'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path="/" element={<JoinHandler />} />
      <Route path="/chat" element={<ChatLayout />}>
        <Route path=":userId" element={<ChatWindow />} />
      </Route>
    </Routes>
  )
}

export default App
