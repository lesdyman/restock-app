import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from '@components/Layout/Layout'
import WorkingList from '@pages/WorkingList/WorkingList'
import ProductPage from '@pages/ProductPage/ProductPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<WorkingList />} />
          <Route path="/product/:id" element={<ProductPage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
