# EventEase - Event Management Platform

A complete REST API and client-side application for event management, built with pure Node.js (no Express) and modern web technologies.

## 🚀 Features

### Server Side (REST API)
- **Pure Node.js** implementation using built-in `http` module
- **CORS support** for cross-origin requests
- **Query parameter filtering** for events
- **Path parameter endpoints** for specific filtering
- **Multiple endpoints** for different use cases

### Client Side (Web Interface)
- **Modern UI** with Tailwind CSS
- **Responsive design** for all devices
- **Real-time filtering** with multiple criteria
- **Interactive event cards** with detailed information
- **Loading states** and error handling

## 📁 Project Structure

```
labex7/
├── server/
│   ├── data.js                 # Event data
│   ├── server.js               # Main server file
│   ├── package.json            # Server dependencies
│   ├── database/
│   │   └── db.js              # Database abstraction
│   └── utils/
│       ├── sendJSONResponse.js # Response utility
│       ├── getDataByPathParams.js # Path parameter filtering
│       └── getDataByQueryParams.js # Query parameter filtering
└── client/
    ├── index.html              # Main HTML file
    └── script.js               # Client-side JavaScript
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- Modern web browser

### Server Setup
1. Navigate to the server directory:
   ```bash
   cd labex7/server
   ```

2. Start the server:
   ```bash
   node server.js
   ```

3. The server will start on `http://localhost:8000`

### Client Setup
1. Open the client directory:
   ```bash
   cd labex7/client
   ```

2. Open `index.html` in your web browser
   - You can use a local server like Live Server (VS Code extension)
   - Or simply double-click the file to open it

## 🔌 API Endpoints

### Base URL: `http://localhost:8000`

| Endpoint | Method | Description | Example |
|----------|--------|-------------|---------|
| `/api` | GET | Get all events | `GET /api` |
| `/api?type=conference` | GET | Filter by event type | `GET /api?type=conference` |
| `/api?location=Mumbai` | GET | Filter by location | `GET /api?location=Mumbai` |
| `/api?is_public=true` | GET | Filter by public/private | `GET /api?is_public=true` |
| `/api?price_min=1000&price_max=3000` | GET | Filter by price range | `GET /api?price_min=1000&price_max=3000` |
| `/api/type/conference` | GET | Get events by type | `GET /api/type/conference` |
| `/api/location/Mumbai` | GET | Get events by location | `GET /api/location/Mumbai` |
| `/api/status/upcoming` | GET | Get events by status | `GET /api/status/upcoming` |
| `/api/event/evt-001` | GET | Get specific event | `GET /api/event/evt-001` |

### Query Parameters
- `type`: Filter by event type (conference, wedding, etc.)
- `location`: Filter by city/location
- `is_public`: Filter by public/private events (true/false)
- `status`: Filter by event status (upcoming/confirmed)
- `price_min`: Minimum price filter
- `price_max`: Maximum price filter

## 🎨 Client Features

### Filtering Options
- **Event Type**: Conference, Wedding, Competition, Corporate, etc.
- **Location**: Mumbai, Delhi, Bangalore, Chennai, etc.
- **Access**: Public or Private events
- **Status**: Upcoming or Confirmed events
- **Price Range**: Min and Max price filters

### Event Display
- **Event Cards**: Beautiful cards with all event details
- **Status Badges**: Visual indicators for event status
- **Price Information**: Clear pricing display
- **Event Details**: Comprehensive event information
- **Responsive Layout**: Works on all screen sizes

## 📊 Sample Data

The application includes 10 sample events with various types:
- Tech Conference 2024 (Mumbai)
- Sarah & Raj Wedding (Delhi)
- Startup Pitch Competition (Bangalore)
- Corporate Annual Dinner (Chennai)
- Music Festival 2024 (Goa)
- Product Launch Event (Hyderabad)
- Birthday Celebration (Pune)
- Art Exhibition (Kolkata)
- Sports Tournament (Ahmedabad)
- Charity Fundraiser (Jaipur)

## 🔧 Technical Details

### Server Technologies
- **Node.js**: Runtime environment
- **HTTP Module**: Built-in Node.js HTTP server
- **ES6 Modules**: Modern JavaScript module system
- **CORS**: Cross-Origin Resource Sharing support

### Client Technologies
- **HTML5**: Semantic markup
- **Vanilla JavaScript**: No frameworks, pure JS
- **Tailwind CSS**: Utility-first CSS framework
- **Fetch API**: Modern HTTP client
- **ES6+ Features**: Async/await, arrow functions, etc.

## 🚀 Usage Examples

### Filtering Events
1. Select "Conference" from Event Type dropdown
2. Choose "Mumbai" from Location dropdown
3. Click "Apply Filters"
4. View filtered results

### Price Range Filtering
1. Enter "1000" in Min Price field
2. Enter "3000" in Max Price field
3. Click "Apply Filters"
4. View events within price range

### Clearing Filters
- Click "Clear All Filters" to reset all filters
- Click "Refresh" to reload all events

## 🐛 Troubleshooting

### Common Issues

1. **Server not starting**
   - Ensure Node.js is installed
   - Check if port 8000 is available
   - Verify all files are in correct locations

2. **CORS errors**
   - Server includes CORS headers
   - Ensure server is running on localhost:8000

3. **No events displayed**
   - Check browser console for errors
   - Verify server is running
   - Check network tab for API calls

### Error Messages
- **"Failed to fetch events"**: Server not running or network issue
- **"No events found"**: No events match current filters
- **"Event not found"**: Invalid event ID in URL

## 📝 API Response Format

### Success Response
```json
[
  {
    "id": "evt-001",
    "name": "Tech Conference 2024",
    "type": "conference",
    "date": "2024-12-15",
    "time": "09:00",
    "location": "Mumbai",
    "venue": "Taj Lands End",
    "capacity": 500,
    "is_public": true,
    "price": 2500,
    "organizer": "TechCorp India",
    "status": "upcoming",
    "description": "Annual technology conference...",
    "details": [...]
  }
]
```

### Error Response
```json
{
  "error": "Not found",
  "message": "Requested route does not exist"
}
```

## 🎯 Learning Objectives Met

✅ **Server Side (Pure Node.js)**
- REST API with built-in http module
- Query parameter support
- Path parameter endpoints
- CORS headers implementation

✅ **Client Side (HTML + Vanilla JS + Tailwind CSS)**
- Modern, responsive UI
- Fetch API integration
- Dynamic filtering
- Real-time data display

✅ **Additional Features**
- Error handling
- Loading states
- Comprehensive documentation
- Sample data with variety

## 📞 Support

For any issues or questions:
1. Check the troubleshooting section
2. Verify all files are in correct locations
3. Ensure Node.js version compatibility
4. Check browser console for errors

---

**Happy Event Management! 🎉**
