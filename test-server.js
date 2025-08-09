// Simple test script to verify server functionality
import http from 'node:http'

const testServer = () => {
  const options = {
    hostname: 'localhost',
    port: 8000,
    path: '/api',
    method: 'GET'
  }

  const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`)
    console.log(`Headers: ${JSON.stringify(res.headers)}`)
    
    let data = ''
    res.on('data', (chunk) => {
      data += chunk
    })
    
    res.on('end', () => {
      try {
        const events = JSON.parse(data)
        console.log(`✅ Server is running! Found ${events.length} events`)
        console.log('First event:', events[0]?.name || 'No events found')
      } catch (error) {
        console.log('❌ Error parsing response:', error.message)
      }
    })
  })

  req.on('error', (error) => {
    console.log('❌ Server test failed:', error.message)
    console.log('Make sure the server is running on port 8000')
  })

  req.end()
}

// Run the test
console.log('Testing EventEase server...')
testServer()
