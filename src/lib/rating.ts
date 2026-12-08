export const average = (reviews: { rating: number }[]) => reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1)
