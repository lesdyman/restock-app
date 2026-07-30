import ImgSwiper from '@components/ImgSwiper/ImgSwiper'
import LoadingSpinner from '@components/LoadingSpinner/LoadingSpinner'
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
          <div className="product__images">
            <ImgSwiper images={product.images} />
          </div>
          <ProductPriceAmountWidget product={product} />
        </>
      )}
    </section>
  )
}

export default ProductPage
