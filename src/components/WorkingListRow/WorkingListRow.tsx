import type { Product } from '@app-types/Product'
import AlertTriangle from '@icons/alert-triangle'
import { Link } from 'react-router-dom'

import './WorkingListRow.scss'

interface Props {
  product: Product
}

const WorkingListRow: React.FC<Props> = ({ product }) => {
  return (
    <li
      className={`wl-table__row ${product.availabilityStatus === 'Low Stock' ? 'wl-table__row--low-stock' : ''}`}
    >
      <Link
        to={`/product/${product.id}`}
        className="wl-table__row-link"
        aria-label={`View details for ${product.title}`}
      />

      <span className="wl-table__row-item">
        <img className="wl-table__row-item-img" src={product.thumbnail} alt={product.title} />
      </span>
      <span className="wl-table__row-item">
        <span className="wl-table__row-item-name">{product.title}</span>
        <span className="wl-table__row-item-sku">{product.sku}</span>
      </span>
      <span className="wl-table__row-item">{product.brand}</span>
      <div className="wl-table__row-item wl-table__row-item">
        <span className="wl-table__row-item-category">{product.category}</span>
      </div>
      <span className="wl-table__row-item">${product.price.toFixed(2)}</span>
      <span className="wl-table__row-item">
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
