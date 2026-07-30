import StyledButton from '@components/StyledButton/StyledButton'
import Cart from '@icons/cart'
import { useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router-dom'

import type { RootState } from '../../app-state/store'

import './Header.scss'

const Header = () => {
  const location = useLocation()
  const orderQuantity = useSelector((store: RootState) => store.order.count)

  const productsTarget =
    location.pathname === '/'
      ? `${location.pathname}${location.search}`
      : ((location.state as { from?: string } | null)?.from ?? '/')

  return (
    <header className="header">
      <div className="header__nav-block">
        <h1 className="header__title">Restock Console</h1>
        <nav className="header__nav">
          <Link className="header__nav-link header__nav-link--selected" to={productsTarget}>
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
        {orderQuantity > 0 && <span className="header__cart-button-count">{orderQuantity}</span>}
      </div>
    </header>
  )
}

export default Header
