import ImgSwiper from '@components/ImgSwiper/ImgSwiper'
import LoadingSpinner from '@components/LoadingSpinner/LoadingSpinner'
import LogisticsWidget from '@components/LogisticsWidget/LogisticsWidget'
import ProductPriceAmountWidget from '@components/ProductPriceAmoutWidget/ProductPriceAmountWidget'
import { useParams } from 'react-router-dom'

import useProductById from '../../hooks/useProductById/useProductById'

import './ProductPage.scss'

const ProductPage = () => {
  const { id } = useParams<{ id: string }>()
  const { data: product, isLoading } = useProductById(Number(id))

  return (
    <section className="product">
      {isLoading || !product ? (
        <div className="product__loading">
          <LoadingSpinner />
        </div>
      ) : (
        <>
          <div className="product__main">
            <div className="product__images">
              <ImgSwiper images={product.images} />
            </div>
            <div className="product__description">
              <h3 className="product__description-title">Product description</h3>
              <p className="product__description-text">{product.description}</p>
            </div>
          </div>
          <div className="product__sidebar">
            <div className="product__amount">
              <ProductPriceAmountWidget product={product} />
            </div>
            <div className="product__logistics">
              <LogisticsWidget
                dimensions={product.dimensions}
                weight={product.weight}
                shippingInformation={product.shippingInformation}
                returnPolicy={product.returnPolicy}
                warrantyInformation={product.warrantyInformation}
              />
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default ProductPage
