import type { Product } from '@app-types/Product'
import AlertTriangle from '@icons/alert-triangle'
import { Link, useLocation } from 'react-router-dom'

import './WorkingListRow.scss'

interface Props {
  product: Product
}

const WorkingListRow: React.FC<Props> = ({ product }) => {
  const location = useLocation()

  return (
    <li
      className={`wl-table__row ${product.availabilityStatus === 'Low Stock' ? 'wl-table__row--low-stock' : ''}`}
    >
      <Link
        to={`/product/${product.id}`}
        state={{ from: `${location.pathname}${location.search}` }}
        className="wl-table__row-link"
        aria-label={`View details for ${product.title}`}
      />

      <span className="wl-table__row-item wl-table__row-item--media">
        <img className="wl-table__row-item-img" src={product.thumbnail} alt={product.title} />
      </span>
      <span className="wl-table__row-item wl-table__row-item--media">
        <span className="wl-table__row-item-name">{product.title}</span>
        <span className="wl-table__row-item-sku">{product.sku}</span>
      </span>
      <span className="wl-table__row-item" data-label="Brand">
        {product.brand}
      </span>
      <div className="wl-table__row-item" data-label="Category">
        <span className="wl-table__row-item-category">{product.category}</span>
      </div>
      <span className="wl-table__row-item" data-label="Unit Price">
        ${product.price.toFixed(2)}
      </span>
      <span className="wl-table__row-item" data-label="In Stock">
        <span
          className={`wl-table__row-item-stock ${product.availabilityStatus === 'Low Stock' ? 'wl-table__row-item-stock--alert' : ''}`}
        >
          {product.stock} units
          {product.availabilityStatus === 'Low Stock' && (
            <span className="wl-table__row-item-marker" role="img" aria-label="Low stock">
              <AlertTriangle />
            </span>
          )}
        </span>
      </span>
    </li>
  )
}

export default WorkingListRow
