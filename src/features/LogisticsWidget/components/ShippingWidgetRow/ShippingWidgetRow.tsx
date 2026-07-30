import Return from '@icons/return-case'
import Warranty from '@icons/shield-check'
import Truck from '@icons/truck'

import './ShippingWidgetRow.scss'

interface Props {
  information: string
  type?: 'shipping' | 'return' | 'warranty'
}

const ShippingWidgetRow: React.FC<Props> = ({ information, type = 'shipping' }) => {
  return (
    <div className="shipping-row">
      <div className="shipping-row__icon">
        {type === 'shipping' && <Truck />}
        {type === 'return' && <Return />}
        {type === 'warranty' && <Warranty />}
      </div>

      <div className="shipping-row__info">
        <div className="shipping-row__title">
          <span className="shipping-row__label">
            {type === 'shipping' && 'Shipping information'}
            {type === 'return' && 'Return policy'}
            {type === 'warranty' && 'Warranty information'}
          </span>
        </div>
        <span className="shipping-row__description">{information}</span>
      </div>
    </div>
  )
}

export default ShippingWidgetRow
