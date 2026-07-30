import ShippingWidgetRow from './components/ShippingWidgetRow/ShippingWidgetRow'

import './LogisticsWidget.scss'

interface Props {
  dimensions: {
    height: number
    width: number
    depth: number
  }
  weight: number
  shippingInformation: string
  returnPolicy: string
  warrantyInformation: string
}

const LogisticsWidget: React.FC<Props> = ({
  dimensions,
  weight,
  shippingInformation,
  returnPolicy,
  warrantyInformation,
}) => {
  return (
    <div className="logistics">
      <h3 className="logistics__title">Logistics & Shipping</h3>
      <div className="logistics__dimensions">
        <div className="logistics__dimensions-block">
          <span className="logistics__dimensions-label">Weight</span>
          <span className="logistics__dimensions-value">{weight} kg</span>
        </div>

        <div className="logistics__dimensions-block">
          <span className="logistics__dimensions-label">Dimensions</span>
          <span className="logistics__dimensions-value">
            {dimensions.height} x {dimensions.width} x {dimensions.depth} cm
          </span>
        </div>
      </div>
      <div className="logistics__shipping">
        <ShippingWidgetRow information={shippingInformation} type="shipping" />
        <ShippingWidgetRow information={returnPolicy} type="return" />
        <ShippingWidgetRow information={warrantyInformation} type="warranty" />
      </div>
    </div>
  )
}

export default LogisticsWidget
