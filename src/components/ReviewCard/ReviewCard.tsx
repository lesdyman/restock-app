import type { ProductReview } from '@app-types/ProductReview'
import RatingStars from '@components/RatingStars/RatingStars'

import './ReviewCard.scss'

interface Props {
  review: ProductReview
}

const ReviewCard: React.FC<Props> = ({ review }) => {
  const dateFormater = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="review-card">
      <div className="review-card__header">
        <div className="review-card__header-reviewer">
          <span className="review-card__header-reviewer-name">{review.reviewerName}</span>
          <span className="review-card__header-reviewer-email">{review.reviewerEmail}</span>
          <RatingStars size={12} rating={review.rating} className="product__review-stars" />
        </div>
        <span className="review-card__date">{dateFormater(review.date)}</span>
      </div>
      <div className="review-card__comment">
        <p className="review-card__comment-text">{review.comment}</p>
      </div>
    </div>
  )
}

export default ReviewCard
