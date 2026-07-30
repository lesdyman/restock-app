import Star from '@icons/star'

import './RatingStars.scss'

interface Props {
  rating: number
  max?: number
  size?: number
  className?: string
}

const RatingStars: React.FC<Props> = ({ rating, max = 5, size = 16, className }) => {
  const normalizedRating = Math.max(0, Math.min(max, rating))

  return (
    <div
      className={`rating-stars${className ? ` ${className}` : ''}`}
      aria-label={`Rating: ${normalizedRating} out of ${max}`}
    >
      {Array.from({ length: max }, (_, index) => {
        const starFillPercentage = Math.max(0, Math.min(1, normalizedRating - index)) * 100

        return (
          <span
            key={index}
            className="rating-stars__item"
            style={{ width: size, height: size }}
            aria-hidden="true"
          >
            <Star className="rating-stars__star" style={{ width: size, height: size }} />
            <Star
              className="rating-stars__star rating-stars__star--filled"
              style={{
                width: size,
                height: size,
                clipPath: `inset(0 ${100 - starFillPercentage}% 0 0)`,
              }}
            />
          </span>
        )
      })}
    </div>
  )
}

export default RatingStars
