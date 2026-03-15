// Map Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the map
    if (document.getElementById('map')) {
        initMap();
    }
    
    // SOS Button
    const sosBtn = document.getElementById('sosBtn');
    if (sosBtn) {
        sosBtn.addEventListener('click', function() {
            document.getElementById('emergencyModal').classList.add('show');
        });
    }
    
    // Close Modal
    const closeModal = document.querySelector('.close');
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            document.getElementById('emergencyModal').classList.remove('show');
        });
    }
    
    // Click outside modal to close
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('emergencyModal');
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
    
    // Share Location Button
    const shareLocationBtn = document.getElementById('shareLocation');
    if (shareLocationBtn) {
        shareLocationBtn.addEventListener('click', function() {
            // In a real app, this would use the Geolocation API
            showToast('Your location has been shared with emergency contacts', 'success');
            document.getElementById('emergencyModal').classList.remove('show');
        });
    }
    
    // Plan Route Button
    const planRouteBtn = document.getElementById('planRoute');
    if (planRouteBtn) {
        planRouteBtn.addEventListener('click', function() {
            const start = document.getElementById('start').value;
            const end = document.getElementById('end').value;
            const time = document.getElementById('time').value;
            
            if (!start || !end) {
                showToast('Please enter both start and destination', 'error');
                return;
            }
            
            calculateSafeRoute(start, end, time);
        });
    }
    
    // Save Route Button
    const saveRouteBtn = document.getElementById('saveRoute');
    if (saveRouteBtn) {
        saveRouteBtn.addEventListener('click', function() {
            showToast('Route saved to your account', 'success');
        });
    }
    
    // Share Route Button
    const shareRouteBtn = document.getElementById('shareRoute');
    if (shareRouteBtn) {
        shareRouteBtn.addEventListener('click', function() {
            showToast('Route sharing link copied to clipboard', 'success');
        });
    }
});

// Initialize Google Map
function initMap() {
    // Default coordinates (San Francisco)
    const defaultLocation = { lat: 37.7749, lng: -122.4194 };
    
    // Create map
    const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 13,
        center: defaultLocation,
        styles: [
            {
                "featureType": "poi",
                "elementType": "labels",
                "stylers": [
                    { "visibility": "off" }
                ]
            }
        ]
    });
    
    // Add dummy crime data markers
    addCrimeMarkers(map);
    
    // Add autocomplete to input fields
    const startInput = document.getElementById('start');
    const endInput = document.getElementById('end');
    
    if (startInput && endInput) {
        const autocompleteStart = new google.maps.places.Autocomplete(startInput);
        const autocompleteEnd = new google.maps.places.Autocomplete(endInput);
        
        // Bias the autocomplete results to current map's viewport
        autocompleteStart.bindTo('bounds', map);
        autocompleteEnd.bindTo('bounds', map);
    }
    
    // Store map object globally for other functions to use
    window.safetyMap = map;
}

// Add dummy crime markers to the map
function addCrimeMarkers(map) {
    // Dummy crime data - in a real app, this would come from an API
    const crimeData = [
        { lat: 37.7749, lng: -122.4194, type: 'theft', risk: 'high', date: '2023-06-15', description: 'Purse snatching' },
        { lat: 37.7755, lng: -122.4183, type: 'harassment', risk: 'moderate', date: '2023-06-14', description: 'Verbal harassment reported' },
        { lat: 37.7739, lng: -122.4111, type: 'assault', risk: 'high', date: '2023-06-10', description: 'Physical assault' },
        { lat: 37.7786, lng: -122.4153, type: 'theft', risk: 'moderate', date: '2023-06-08', description: 'Phone stolen' },
        { lat: 37.7701, lng: -122.4132, type: 'harassment', risk: 'moderate', date: '2023-06-05', description: 'Following incident' },
        { lat: 37.7720, lng: -122.4220, type: 'theft', risk: 'low', date: '2023-05-28', description: 'Attempted pickpocket' },
        { lat: 37.7765, lng: -122.4241, type: 'other', risk: 'low', date: '2023-05-25', description: 'Suspicious behavior' }
    ];
    
    // Define marker icons based on risk level
    const iconBase = {
        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
        `),
        scaledSize: new google.maps.Size(32, 32),
        origin: new google.maps.Point(0, 0),
        anchor: new google.maps.Point(16, 16)
    };
    
    // Add markers to map
    crimeData.forEach(crime => {
        let fillColor;
        switch(crime.risk) {
            case 'high':
                fillColor = '#ff6b6b'; // red
                break;
            case 'moderate':
                fillColor = '#ffd166'; // yellow
                break;
            default:
                fillColor = '#06d6a0'; // green
        }
        
        const marker = new google.maps.Marker({
            position: { lat: crime.lat, lng: crime.lng },
            map: map,
            icon: {
                ...iconBase,
                fillColor: fillColor,
                fillOpacity: 1
            }
        });
        
        // Add info window
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div class="crime-info-window">
                    <h3>${crime.type.charAt(0).toUpperCase() + crime.type.slice(1)}</h3>
                    <p><strong>Risk:</strong> ${crime.risk.charAt(0).toUpperCase() + crime.risk.slice(1)}</p>
                    <p><strong>Date:</strong> ${crime.date}</p>
                    <p>${crime.description}</p>
                </div>
            `
        });
        
        marker.addListener('click', () => {
            infoWindow.open(map, marker);
        });
    });
}

// Calculate and display safest route
function calculateSafeRoute(start, end, time) {
    // Show loading spinner
    document.getElementById('loadingSpinner').style.display = 'flex';
    
    // In a real app, this would call an API to calculate the safest route
    // based on crime data, time of day, etc.
    setTimeout(() => {
        // Hide loading spinner
        document.getElementById('loadingSpinner').style.display = 'none';
        
        // Show route info section
        document.getElementById('routeInfo').style.display = 'block';
        
        // Update route info with dummy data
        document.getElementById('routeDistance').textContent = '2.5 miles';
        document.getElementById('routeDuration').textContent = '15 mins';
        document.getElementById('routeSafety').textContent = 'Safe (Low Risk)';
        
        // Generate dummy route steps
        const routeSteps = document.getElementById('routeSteps');
        routeSteps.innerHTML = '';
        
        const steps = [
            'Head northeast on Market St toward 5th St',
            'Turn right onto 5th St',
            'Continue onto Mission St',
            'Turn left onto 7th St',
            'Arrive at destination on the right'
        ];
        
        steps.forEach((step, index) => {
            const stepElement = document.createElement('div');
            stepElement.className = 'route-step';
            stepElement.innerHTML = `
                <div class="step-number">${index + 1}</div>
                <div class="step-text">${step}</div>
            `;
            routeSteps.appendChild(stepElement);
        });
        
        // In a real app, we would draw the route on the map
        // For now, just show a toast
        showToast('Safest route calculated based on crime data', 'success');
    }, 2000);
}