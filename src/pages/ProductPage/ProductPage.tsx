import { useParams } from 'react-router-dom'

import 'swiper/css'
import 'swiper/css/free-mode'
import 'swiper/css/navigation'
import 'swiper/css/thumbs'

import useProductById from '../../hooks/useProductById/useProductById'
import './ProductPage.scss'
import ImgSwiper from '@components/ImgSwiper/ImgSwiper'

const ProductPage = () => {
  const { id } = useParams<{ id: string }>()
  const { data: product } = useProductById(Number(id))

  return (
    <section className="product">
      <div className="product__images">
        <ImgSwiper images={product?.images || []} />
      </div>
    </section>
  )
}

export default ProductPage
