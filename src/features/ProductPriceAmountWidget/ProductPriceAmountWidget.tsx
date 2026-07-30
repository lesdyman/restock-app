import { useState } from 'react'
import type { Product } from '@app-types/Product'
import StyledButton from '@components/StyledButton/StyledButton'
import AlertTriangle from '@icons/alert-triangle'
import { useDispatch } from 'react-redux'

import { incrementOrderByAmount } from '../../app-state/orderSlice'

import './ProductPriceAmountWidget.scss'

interface Props {
  product: Product
}

const ProductPriceAmountWidget: React.FC<Props> = ({ product }) => {
  const [quantity, setQuantity] = useState(0)
  const dispatch = useDispatch()

  const handleIncrement = () => {
    setQuantity((prevQuantity) => prevQuantity + 1)
  }

  const handleReduce = () => {
    setQuantity((prevQuantity) => (prevQuantity > 0 ? prevQuantity - 1 : 0))
  }

  const handleAddToOrder = () => {
    dispatch(incrementOrderByAmount(quantity))
  }

  return (
    <div className="product-price-widget">
      <h2 className="product-price-widget__title">{product.title}</h2>

      <div className="product-price-widget__details">
        <div className="product-price-widget__detail">
          <span className="product-price-widget__detail-label">SKU</span>
          <span className="product-price-widget__detail-value">{product.sku}</span>
        </div>
        <div className="product-price-widget__details-divider" />
        <div className="product-price-widget__detail">
          <span className="product-price-widget__detail-label">Brand</span>
          <span className="product-price-widget__detail-value">{product.brand}</span>
        </div>
      </div>

      <div className="product-price-widget__price-card">
        <div className="product-price-widget__price-header">
          <span className="product-price-widget__price-value">${product.price}</span>
          <span className="product-price-widget__price-tax">Excl. Tax</span>
        </div>

        <div className="product-price-widget__inventory">
          <span className="product-price-widget__inventory-label">Current Inventory</span>
          <span
            className={`product-price-widget__inventory-value ${product.availabilityStatus === 'Low Stock' ? 'product-price-widget__inventory-value--critical' : ''}`}
          >
            {product.stock} units left
          </span>
        </div>

        {product.availabilityStatus === 'Low Stock' && (
          <p className="product-price-widget__stock-alert">
            <AlertTriangle className="product-price-widget__stock-alert-icon" aria-hidden="true" />
            Stock level is too low. Immediate restock suggested.
          </p>
        )}
      </div>

      <div className="product-price-widget__order">
        <div className="product-price-widget__quantity">
          <StyledButton style="secondary" onClick={handleReduce}>
            -
          </StyledButton>
          <span className="product-price-widget__quantity-value">{quantity}</span>
          <StyledButton style="secondary" onClick={handleIncrement}>
            +
          </StyledButton>
        </div>

        <StyledButton style="primary" onClick={handleAddToOrder}>
          <span className="product-price-widget__button-text">Add to order</span>
        </StyledButton>
      </div>
    </div>
  )
}

export default ProductPriceAmountWidget
