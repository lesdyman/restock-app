import Header from '@components/Header/Header'
import { Outlet } from 'react-router-dom'

import './Layout.scss'

const Layout = () => {
  return (
    <>
      <Header />
      <main className="layout-main">
        <Outlet />
      </main>
    </>
  )
}

export default Layout
