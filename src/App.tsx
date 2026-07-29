import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import WorkingList from './pages/WorkingList/WorkingList'
import ProductPage from './pages/ProductPage/ProductPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WorkingList />} />
        <Route path="/product/:id" element={<ProductPage />} />
      </Routes>
    </Router>
  )
}

export default App
