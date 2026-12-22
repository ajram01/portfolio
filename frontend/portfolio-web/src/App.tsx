import './App.css'
import { Link, Routes, Route } from 'react-router'
import { Health } from './Health'

function App() {

  return (
    <>
    <nav>
      <Link to="/">Home</Link> | <Link to="/api/health">Health</Link>
    </nav>
    <Routes>
      <Route path="/api/health" element={<Health />}/>
    </Routes>
    </>
  )
}

export default App
