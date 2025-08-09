export const getDataByQueryParams = (data, queryObj) => {
  const { type, location, is_public, status, price_min, price_max } = queryObj

  if (type) {
    data = data.filter(event =>
      event.type.toLowerCase() === type.toLowerCase()
    )
  }

  if (location) {
    data = data.filter(event =>
      event.location.toLowerCase() === location.toLowerCase()
    )
  }

  if (is_public !== undefined) {
    data = data.filter(event =>
      event.is_public === JSON.parse(is_public)
    )
  }

  if (status) {
    data = data.filter(event =>
      event.status.toLowerCase() === status.toLowerCase()
    )
  }

  if (price_min) {
    data = data.filter(event =>
      event.price >= parseInt(price_min)
    )
  }

  if (price_max) {
    data = data.filter(event =>
      event.price <= parseInt(price_max)
    )
  }

  return data
}
