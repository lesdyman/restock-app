import { Link } from 'react-router-dom'
import Cart from '@icons/cart'

import './Header.scss'

const Header = () => {
  return (
    <header className="header">
      <div className="header__nav-block">
        <h1 className="header__title">Restock Console</h1>
        <nav className="header__nav">
          <Link className="header__nav-link header__nav-link--selected" to="/">
            Products
          </Link>
        </nav>
      </div>
      <button className="header__cart-button" aria-label="Cart">
        <div className="header__cart-button-icon">
          <Cart aria-hidden="true" />
        </div>
        <span className="header__cart-button-count">0</span>
      </button>
    </header>
  )
}

export default Header
