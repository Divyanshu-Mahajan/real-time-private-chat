import './App.css'
import { Route, Routes } from 'react-router-dom'
import JoinHandler from './components/JoinHandler'
import ChatLayout from './components/ChatLayout'
import ChatWindow from './components/ChatWindow'

function App() {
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
