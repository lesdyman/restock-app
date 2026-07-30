import type { ProductReview } from '@app-types/ProductReview'

export const getAverageRating = (reviews: ProductReview[]) => {
  if (reviews.length === 0) return 0

  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0)
  return totalRating / reviews.length
}
