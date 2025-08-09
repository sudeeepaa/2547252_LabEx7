import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJSONResponse } from './utils/sendJSONResponse.js'
import { getDataByPathParams } from './utils/getDataByPathParams.js'
import { getDataByQueryParams } from './utils/getDataByQueryParams.js'

const PORT = 8000
const server = http.createServer(async (req, res) => {
  const events = await getDataFromDB()

  const urlObj = new URL(req.url, `http://${req.headers.host}`)
  const queryObj = Object.fromEntries(urlObj.searchParams)

  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    sendJSONResponse(res, 200, { message: 'CORS preflight successful' })
    return
  }

  // API endpoints
  if (urlObj.pathname === '/api' && req.method === 'GET') {
    let filteredData = getDataByQueryParams(events, queryObj)
    console.log('Query parameters:', queryObj)
    sendJSONResponse(res, 200, filteredData)
  }
  else if (req.url.startsWith('/api/type/') && req.method === 'GET') {
    const type = req.url.split('/').pop()
    const filteredData = getDataByPathParams(events, 'type', type)
    sendJSONResponse(res, 200, filteredData)
  }
  else if (req.url.startsWith('/api/location/') && req.method === 'GET') {
    const location = req.url.split('/').pop()
    const filteredData = getDataByPathParams(events, 'location', location)
    sendJSONResponse(res, 200, filteredData)
  }
  else if (req.url.startsWith('/api/status/') && req.method === 'GET') {
    const status = req.url.split('/').pop()
    const filteredData = getDataByPathParams(events, 'status', status)
    sendJSONResponse(res, 200, filteredData)
  }
  else if (req.url.startsWith('/api/event/') && req.method === 'GET') {
    const eventId = req.url.split('/').pop()
    const event = events.find(e => e.id === eventId)
    if (event) {
      sendJSONResponse(res, 200, event)
    } else {
      sendJSONResponse(res, 404, { error: 'Event not found', message: 'The requested event does not exist' })
    }
  }
  else {
    sendJSONResponse(res, 404, { error: 'Not found', message: 'Requested route does not exist' })
  }
})

server.listen(PORT, () => console.log(`EventEase API Server is running on port: ${PORT}`))
