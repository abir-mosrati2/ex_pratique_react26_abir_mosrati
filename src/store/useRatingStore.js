import { create } from 'zustand'

const average = (values) => {
  if (!values.length) return 0
  return values.reduce((sum, value) => sum + value, 0) / values.length
}

const useRatingStore = create((set, get) => ({
  ratingsByProperty: {},
  addRating: (propertyId, rating) => {
    const currentRatings = get().ratingsByProperty[propertyId] || []
    const updatedRatings = [...currentRatings, Number(rating)]
    const avg = average(updatedRatings)

    console.log(`Rating: ${rating}`)
    console.log(`Average for property ${propertyId}: ${avg}`)

    if (avg > 4.5) {
      alert('Propriété excellente !')
    }

    set({
      ratingsByProperty: {
        ...get().ratingsByProperty,
        [propertyId]: updatedRatings,
      },
    })
  },
  getAverage: (propertyId) => {
    const ratings = get().ratingsByProperty[propertyId] || []
    return average(ratings)
  },
}))

export default useRatingStore
