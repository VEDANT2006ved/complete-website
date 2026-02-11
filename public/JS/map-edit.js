// map-edit.js
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the edit listing page
    const mapElement = document.getElementById('map');
    if (!mapElement) return;
    
    // Global variables
    let map;
    let marker;
    let currentLocationMarker;
    
    // Initialize map with existing data
    initMap();
    
    // If existing coordinates, set marker
    const existingLat = document.getElementById('latitudeInput').value;
    const existingLng = document.getElementById('longitudeInput').value;
    
    if (existingLat && existingLng) {
        const latlng = L.latLng(parseFloat(existingLat), parseFloat(existingLng));
        // Small delay to ensure map is initialized
        setTimeout(() => {
            map.setView(latlng, 13);
            updateMarker(latlng);
        }, 100);
    }
    
    function initMap() {
        // Create map centered on a default location
        map = L.map('map').setView([20.5937, 78.9629], 5);
        
        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);
        
        // Add search control
        var geocoder = L.Control.geocoder({
            defaultMarkGeocode: false,
            placeholder: 'Search location...',
            errorMessage: 'Location not found'
        }).on('markgeocode', function(e) {
            var center = e.geocode.center;
            map.setView(center, 13);
            updateMarker(center);
            updateAddressFields(e.geocode.name, center.lat, center.lng);
            reverseGeocode(center.lat, center.lng);
        }).addTo(map);
        
        // Add click event to map
        map.on('click', function(e) {
            updateMarker(e.latlng);
            reverseGeocode(e.latlng.lat, e.latlng.lng);
        });
    }
    
    function updateMarker(latlng) {
        // Remove existing marker
        if (marker) {
            map.removeLayer(marker);
        }
        
        // Create new marker
        marker = L.marker(latlng, {
            draggable: true,
            autoPan: true
        }).addTo(map);
        
        // Update coordinates when marker is dragged
        marker.on('dragend', function(e) {
            var position = marker.getLatLng();
            reverseGeocode(position.lat, position.lng);
        });
        
        // Update hidden fields
        document.getElementById('latitudeInput').value = latlng.lat;
        document.getElementById('longitudeInput').value = latlng.lng;
        
        // Center map on marker
        map.setView(latlng, 13);
    }
    
    function updateAddressFields(address, lat, lng) {
        // Update location input
        document.getElementById('locationInput').value = address;
        
        // Update hidden coordinates
        document.getElementById('latitudeInput').value = lat;
        document.getElementById('longitudeInput').value = lng;
    }
    
    function reverseGeocode(lat, lng) {
        // Use Nominatim for reverse geocoding
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
            .then(response => response.json())
            .then(data => {
                if (data.address) {
                    // Update city field
                    const city = data.address.city || data.address.town || data.address.village || data.address.county;
                    document.getElementById('cityInput').value = city || '';
                    
                    // Update location field with formatted address
                    const address = data.display_name;
                    document.getElementById('locationInput').value = address;
                }
            })
            .catch(error => {
                console.error('Geocoding error:', error);
            });
    }
    
    function getCurrentLocation() {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }
        
        // Show loading
        const locationBtn = document.querySelector('[onclick="getCurrentLocation()"]');
        const originalText = locationBtn.innerHTML;
        locationBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Getting Location...';
        locationBtn.disabled = true;
        
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const latlng = L.latLng(lat, lng);
                
                // Update map view
                map.setView(latlng, 13);
                
                // Add/update marker
                updateMarker(latlng);
                
                // Reverse geocode to get address
                reverseGeocode(lat, lng);
                
                // Add a special marker for current location
                if (currentLocationMarker) {
                    map.removeLayer(currentLocationMarker);
                }
                currentLocationMarker = L.circleMarker(latlng, {
                    color: 'blue',
                    fillColor: '#4285F4',
                    fillOpacity: 0.5,
                    radius: 8
                }).addTo(map)
                .bindPopup('Your Current Location').openPopup();
                
                // Restore button
                locationBtn.innerHTML = originalText;
                locationBtn.disabled = false;
            },
            function(error) {
                console.error("Geolocation error:", error);
                alert("Unable to get your location. Please allow location access or enter manually.");
                
                // Restore button
                locationBtn.innerHTML = originalText;
                locationBtn.disabled = false;
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    }
    
    // Make functions globally available for onclick attributes
    window.getCurrentLocation = getCurrentLocation;
    window.clearMarker = function() {
        if (marker) {
            map.removeLayer(marker);
            marker = null;
        }
        document.getElementById('locationInput').value = '';
        document.getElementById('latitudeInput').value = '';
        document.getElementById('longitudeInput').value = '';
        document.getElementById('cityInput').value = '';
    };
    
    // Form validation to ensure coordinates are set
    document.querySelector('form').addEventListener('submit', function(e) {
        const lat = document.getElementById('latitudeInput').value;
        const lng = document.getElementById('longitudeInput').value;
        
        if (!lat || !lng) {
            e.preventDefault();
            alert('Please select a location on the map or use "Use My Current Location" button.');
            map.scrollIntoView({ behavior: 'smooth' });
        }
    });
});