import type { ProductReview } from '@app-types/ProductReview'

type ReviewSortOrder = 'newest' | 'oldest'

export const sortReviewsByDate = (reviews: ProductReview[], sortOrder: ReviewSortOrder) => {
  const reviewsCopy = [...reviews]

  if (sortOrder === 'newest') {
    reviewsCopy.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  } else {
    reviewsCopy.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }

  return reviewsCopy
}
