// API Configuration
const API_BASE_URL = 'http://localhost:8000/api';

// DOM Elements
const typeFilter = document.getElementById('typeFilter');
const locationFilter = document.getElementById('locationFilter');
const publicFilter = document.getElementById('publicFilter');
const statusFilter = document.getElementById('statusFilter');
const priceMin = document.getElementById('priceMin');
const priceMax = document.getElementById('priceMax');
const applyFiltersBtn = document.getElementById('applyFilters');
const clearFiltersBtn = document.getElementById('clearFilters');
const refreshDataBtn = document.getElementById('refreshData');
const eventsGrid = document.getElementById('eventsGrid');
const eventCount = document.getElementById('eventCount');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const noEvents = document.getElementById('noEvents');

// Event Listeners
applyFiltersBtn.addEventListener('click', fetchEvents);
clearFiltersBtn.addEventListener('click', clearFilters);
refreshDataBtn.addEventListener('click', fetchEvents);

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    fetchEvents();
});

// Fetch events from API
async function fetchEvents() {
    showLoading(true);
    hideError();
    
    try {
        const queryParams = buildQueryParams();
        const url = `${API_BASE_URL}${queryParams}`;
        
        console.log('Fetching from:', url);
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const events = await response.json();
        displayEvents(events);
        
    } catch (err) {
        console.error('Error fetching events:', err);
        showError('Failed to fetch events. Please check if the server is running on port 8000.');
    } finally {
        showLoading(false);
    }
}

// Build query parameters from form inputs
function buildQueryParams() {
    const params = new URLSearchParams();
    
    if (typeFilter.value) params.append('type', typeFilter.value);
    if (locationFilter.value) params.append('location', locationFilter.value);
    if (publicFilter.value !== '') params.append('is_public', publicFilter.value);
    if (statusFilter.value) params.append('status', statusFilter.value);
    if (priceMin.value) params.append('price_min', priceMin.value);
    if (priceMax.value) params.append('price_max', priceMax.value);
    
    const queryString = params.toString();
    return queryString ? `?${queryString}` : '';
}

// Display events in the grid
function displayEvents(events) {
    eventsGrid.innerHTML = '';
    
    if (events.length === 0) {
        showNoEvents();
        return;
    }
    
    hideNoEvents();
    
    events.forEach(event => {
        const eventCard = createEventCard(event);
        eventsGrid.appendChild(eventCard);
    });
    
    eventCount.textContent = `${events.length} event${events.length === 1 ? '' : 's'} found`;
}

// Create an event card element
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'bg-gray-800 rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-600/30 hover:border-teal-500/50 transform hover:-translate-y-1';
    
    const statusColor = event.status === 'upcoming' ? 'bg-blue-900/50 text-blue-300 border border-blue-500/30' : 'bg-green-900/50 text-green-300 border border-green-500/30';
    const publicBadge = event.is_public ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-500/30' : 'bg-gray-700 text-gray-300 border border-gray-500/30';
    
    card.innerHTML = `
        <div class="p-7">
            <div class="flex items-start justify-between mb-4">
                <div class="flex-1">
                    <h3 class="text-xl font-bold text-white mb-2">${event.name}</h3>
                    <p class="text-sm text-teal-300 font-medium">${event.organizer}</p>
                </div>
                <div class="flex flex-col items-end space-y-2">
                    <span class="px-3 py-1 text-xs font-semibold rounded-lg ${statusColor}">
                        ${event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                    </span>
                    <span class="px-3 py-1 text-xs font-semibold rounded-lg ${publicBadge}">
                        ${event.is_public ? 'Public' : 'Private'}
                    </span>
                </div>
            </div>
            
            <div class="space-y-3 mb-5">
                <div class="flex items-center text-sm text-gray-300">
                    <div class="w-8 h-8 bg-teal-900/50 rounded-lg flex items-center justify-center mr-3">
                        <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                    <span class="font-medium">${formatDate(event.date)} at ${event.time}</span>
                </div>
                <div class="flex items-center text-sm text-gray-300">
                    <div class="w-8 h-8 bg-teal-900/50 rounded-lg flex items-center justify-center mr-3">
                        <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                    </div>
                    <span class="font-medium">${event.venue}, ${event.location}</span>
                </div>
                <div class="flex items-center text-sm text-gray-300">
                    <div class="w-8 h-8 bg-teal-900/50 rounded-lg flex items-center justify-center mr-3">
                        <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                        </svg>
                    </div>
                    <span class="font-medium">Capacity: ${event.capacity} people</span>
                </div>
            </div>
            
            <p class="text-sm text-gray-400 mb-5 line-clamp-2 leading-relaxed">${event.description}</p>
            
            ${event.details && event.details.length > 0 ? `
                <div class="mb-5">
                    ${event.details.map(detail => `
                        ${detail.highlight ? `<div class="flex items-center space-x-2 mb-2"><div class="w-1 h-1 bg-teal-400 rounded-full"></div><p class="text-sm font-medium text-teal-300">✨ ${detail.highlight}</p></div>` : ''}
                        ${detail.description ? `<p class="text-xs text-gray-500 ml-3">${detail.description}</p>` : ''}
                    `).join('')}
                </div>
            ` : ''}
            
            <div class="flex items-center justify-between pt-4 border-t border-gray-700">
                <div class="flex items-center space-x-3">
                    <span class="px-4 py-2 bg-gradient-to-r from-teal-600 to-teal-500 text-white text-xs font-semibold rounded-lg shadow-md">
                        ${event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </span>
                </div>
                <div class="text-right">
                    ${event.price > 0 ? `
                        <p class="text-2xl font-bold text-white">₹${event.price.toLocaleString()}</p>
                        <p class="text-xs text-gray-400">per ticket</p>
                    ` : `
                        <p class="text-lg font-bold text-emerald-400">Free Entry</p>
                    `}
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Clear all filters
function clearFilters() {
    typeFilter.value = '';
    locationFilter.value = '';
    publicFilter.value = '';
    statusFilter.value = '';
    priceMin.value = '';
    priceMax.value = '';
    fetchEvents();
}

// Show/hide loading spinner
function showLoading(show) {
    if (show) {
        loading.classList.remove('hidden');
        eventsGrid.classList.add('hidden');
    } else {
        loading.classList.add('hidden');
        eventsGrid.classList.remove('hidden');
    }
}

// Show/hide error message
function showError(message) {
    errorMessage.textContent = message;
    error.classList.remove('hidden');
}

function hideError() {
    error.classList.add('hidden');
}

// Show/hide no events message
function showNoEvents() {
    noEvents.classList.remove('hidden');
    eventsGrid.classList.add('hidden');
}

function hideNoEvents() {
    noEvents.classList.add('hidden');
    eventsGrid.classList.remove('hidden');
}
