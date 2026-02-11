// map-show.js
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the listing details page
    const mapElement = document.getElementById('listingMap');
    if (!mapElement) return;
    
    // Get coordinates from data attributes
    const lat = parseFloat(mapElement.dataset.lat);
    const lng = parseFloat(mapElement.dataset.lng);
    const title = mapElement.dataset.title;
    const location = mapElement.dataset.location;
    
    // Check if coordinates are valid
    if (!lat || !lng || isNaN(lat) || isNaN(lng)) {
        console.error('Invalid coordinates for map:', lat, lng);
        mapElement.innerHTML = '<div class="alert alert-warning m-3">Unable to display map. Location data is invalid.</div>';
        return;
    }
    
    try {
        // Initialize map
        const map = L.map('listingMap').setView([lat, lng], 13);
        
        // Add tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);
        
        // Add marker
        L.marker([lat, lng])
            .addTo(map)
            .bindPopup(`<b>${title}</b><br>${location}`)
            .openPopup();
        
        // Add fullscreen button
        const fullscreenBtn = L.control({position: 'topright'});
        fullscreenBtn.onAdd = function() {
            const div = L.DomUtil.create('div', 'leaflet-bar leaflet-control');
            div.innerHTML = '<a href="#" title="View larger map" style="background: white; padding: 6px 10px; border-radius: 4px; display: block; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"><i class="fas fa-expand"></i></a>';
            
            L.DomEvent.on(div, 'click', function(e) {
                L.DomEvent.stopPropagation(e);
                L.DomEvent.preventDefault(e);
                window.open(`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}&zoom=15`, '_blank');
            });
            
            return div;
        };
        fullscreenBtn.addTo(map);
        
    } catch(error) {
        console.error('Error initializing map:', error);
        mapElement.innerHTML = '<div class="alert alert-warning m-3">Failed to load map. Please try refreshing the page.</div>';
    }
});