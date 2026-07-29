import { Link } from 'react-router-dom'
import Cart from '@icons/cart'

import './Header.scss'
import StyledButton from '@components/StyledButton/StyledButton'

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
      <div className="header__cart-button">
        <StyledButton
          style="primary"
          className="header__cart-button-action"
          onClick={() => console.log('Add Item Clicked')}
        >
          <div className="header__cart-button-icon">
            <Cart aria-hidden="true" />
          </div>
        </StyledButton>
        <span className="header__cart-button-count">0</span>
      </div>
    </header>
  )
}

export default Header
