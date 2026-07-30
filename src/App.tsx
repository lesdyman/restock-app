import Layout from '@components/Layout/Layout'
import ProductPage from '@pages/ProductPage/ProductPage'
import WorkingList from '@pages/WorkingList/WorkingList'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

import './App.css'

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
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
