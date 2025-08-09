export const getDataByPathParams = (data, filterType, filterValue) => {
    return data.filter((event) => {
        return event[filterType].toLowerCase() === filterValue.toLowerCase()
    })
}
