import { useMemo, useState } from 'react'
import ImgSwiper from '@components/ImgSwiper/ImgSwiper'
import LoadingSpinner from '@components/LoadingSpinner/LoadingSpinner'
import LogisticsWidget from '@components/LogisticsWidget/LogisticsWidget'
import ProductPriceAmountWidget from '@components/ProductPriceAmoutWidget/ProductPriceAmountWidget'
import RatingStars from '@components/RatingStars/RatingStars'
import ReviewCard from '@components/ReviewCard/ReviewCard'
import Toggle, { type ToggleOption } from '@components/Toggle/Toggle'
import { useParams } from 'react-router-dom'

import useProductById from '../../hooks/useProductById/useProductById'

import './ProductPage.scss'

type ReviewSortOrder = 'newest' | 'oldest'

const reviewSortOptions: ToggleOption<ReviewSortOrder>[] = [
  { label: 'Newest first', value: 'newest' },
  { label: 'Oldest first', value: 'oldest' },
]

const ProductPage = () => {
  const { id } = useParams<{ id: string }>()
  const { data: product, isLoading } = useProductById(Number(id))
  const [reviewSortOrder, setReviewSortOrder] = useState<ReviewSortOrder>('newest')

  const rating = useMemo(() => {
    if (!product || product.reviews.length === 0) return 0

    const totalRating = product.reviews.reduce((sum, review) => sum + review.rating, 0)
    return totalRating / product.reviews.length
  }, [product])

  const sortedReviews = useMemo(() => {
    if (!product) return []
    const reviewsCopy = [...product.reviews]
    if (reviewSortOrder === 'newest') {
      reviewsCopy.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    } else {
      reviewsCopy.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    }
    return reviewsCopy
  }, [product, reviewSortOrder])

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

            <div className="product__review">
              <div className="product__review-header">
                <div className="product__review-heading">
                  <h3 className="product__review-title">Customer Reviews</h3>
                  <Toggle
                    options={reviewSortOptions}
                    value={reviewSortOrder}
                    onChange={setReviewSortOrder}
                    ariaLabel="Sort reviews by date"
                  />
                </div>

                <div className="product__review-marks">
                  <RatingStars size={22} rating={rating} className="product__review-stars" />
                  {rating > 0 && (
                    <span className="product__review-rating">{`${rating.toFixed(1)} / 5 (${product.reviews.length} reviews)`}</span>
                  )}
                </div>
              </div>
              <div className="product__review-posts">
                {sortedReviews.length > 0 ? (
                  sortedReviews.map((review) => <ReviewCard key={review.date} review={review} />)
                ) : (
                  <p>No reviews yet.</p>
                )}
              </div>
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
