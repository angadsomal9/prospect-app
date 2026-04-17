import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Grader from './pages/Grader'
import Compare from './pages/Compare'
import Profile from './pages/Profile'
import Outreach from './pages/Outreach'
import Nav from './components/Nav'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Nav />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Grader />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/outreach" element={<Outreach />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App