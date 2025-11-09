// Configuration
const CONFIG = {
    mapCenter: [41.8719, 12.5674], // Centro de Italia
    mapZoom: 6,
    jsonUrl: 'locations.json',
    webhookUrl: 'https://webhook.nimboxtalk.chat/webhook/create-lead2',
    darkTileLayer: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
};

// Global variables
let map;
let markerClusterGroup;
let allLocations = [];
let activeFilters = new Set();
let selectedLocations = [];
let coverageCircles = []; // Array para almacenar los círculos de cobertura
let showCoverageCircles = false; // Toggle para mostrar/ocultar círculos
let municipalityCache = {}; // Cache para búsquedas de municipios
let userLocationMarker = null; // Marcador de la ubicación buscada por el usuario

// Color mapping for categories - Grurent color scheme
const categoryColors = {
    'autogrù': '#FFA726',
    'piattaforme-aeree': '#FF9800',
    'sollevatori-telescopici': '#FB8C00',
    'escavatori': '#F57C00',
    'pale': '#EF6C00',
    'terne-articolati': '#E65100',
    'ponteggi': '#FFB74D',
    'prefabbricati': '#FFCC80',
    'gruppi-elettrogeni': '#FFE0B2',
    'carrelli-elevatori': '#FF6F00',
    'piu-macchinari': '#FF8F00'
};

// Mapping of cities and regions to province codes
const cityToProvince = {
    // Lombardia
    'milano': 'MI', 'bergamo': 'BG', 'brescia': 'BS', 'como': 'CO', 'cremona': 'CR',
    'lecco': 'LC', 'lodi': 'LO', 'mantova': 'MN', 'monza': 'MB', 'pavia': 'PV',
    'sondrio': 'SO', 'varese': 'VA',
    // Lazio
    'roma': 'RM', 'frosinone': 'FR', 'latina': 'LT', 'rieti': 'RI', 'viterbo': 'VT',
    // Piemonte
    'torino': 'TO', 'alessandria': 'AL', 'asti': 'AT', 'biella': 'BI', 'cuneo': 'CN',
    'novara': 'NO', 'verbania': 'VB', 'vercelli': 'VC',
    // Campania
    'napoli': 'NA', 'avellino': 'AV', 'benevento': 'BN', 'caserta': 'CE', 'salerno': 'SA',
    // Toscana
    'firenze': 'FI', 'arezzo': 'AR', 'grosseto': 'GR', 'livorno': 'LI', 'lucca': 'LU',
    'massa': 'MS', 'pisa': 'PI', 'pistoia': 'PO', 'prato': 'PT', 'siena': 'SI',
    // Emilia-Romagna
    'bologna': 'BO', 'ferrara': 'FE', 'forli': 'FC', 'modena': 'MO', 'parma': 'PR',
    'piacenza': 'PC', 'ravenna': 'RA', 'reggio emilia': 'RE', 'rimini': 'RN',
    // Veneto
    'venezia': 'VE', 'belluno': 'BL', 'padova': 'PD', 'rovigo': 'RO', 'treviso': 'TV',
    'verona': 'VR', 'vicenza': 'VI',
    // Liguria
    'genova': 'GE', 'imperia': 'IM', 'la spezia': 'SP', 'savona': 'SV',
    // Sicilia
    'palermo': 'PA', 'agrigento': 'AG', 'caltanissetta': 'CL', 'catania': 'CT',
    'enna': 'EN', 'messina': 'ME', 'ragusa': 'RG', 'siracusa': 'SR', 'trapani': 'TP',
    // Puglia
    'bari': 'BA', 'barletta': 'BT', 'brindisi': 'BR', 'foggia': 'FG', 'lecce': 'LE', 'taranto': 'TA',
    // Marche
    'ancona': 'AN', 'ascoli piceno': 'AP', 'fermo': 'FM', 'macerata': 'MC', 'pesaro': 'PU',
    // Otras
    'aosta': 'AO', 'trento': 'TN', 'bolzano': 'BZ', 'trieste': 'TS', 'udine': 'UD',
    'gorizia': 'GO', 'pordenone': 'PN', 'perugia': 'PG', 'terni': 'TR', 'l\'aquila': 'AQ',
    'chieti': 'CH', 'pescara': 'PE', 'teramo': 'TE', 'campobasso': 'CB', 'isernia': 'IS',
    'matera': 'MT', 'potenza': 'PZ', 'catanzaro': 'CZ', 'cosenza': 'CS', 'crotone': 'KR',
    'reggio calabria': 'RC', 'vibo valentia': 'VV', 'cagliari': 'CA', 'carbonia': 'CI',
    'nuoro': 'NU', 'oristano': 'OR', 'sassari': 'SS', 'olbia': 'OT'
};

// Get province code from city or region name
function getProvinceCode(searchTerm) {
    const normalized = searchTerm.toLowerCase().trim();
    return cityToProvince[normalized] || null;
}

// Search municipality in comuni-ita API
async function searchMunicipalityProvince(municipalityName) {
    const normalized = municipalityName.toLowerCase().trim();
    
    // Check cache first
    if (municipalityCache[normalized]) {
        return municipalityCache[normalized];
    }
    
    try {
        const response = await fetch(`https://axqvoqvbfjpaamphztgd.functions.supabase.co/comuni?nome=${encodeURIComponent(municipalityName)}`);
        if (response.ok) {
            const data = await response.json();
            if (data && data.length > 0) {
                const result = {
                    provinceCode: data[0].provincia?.sigla || null,
                    coordinates: {
                        lat: data[0].coordinate?.lat || null,
                        lng: data[0].coordinate?.lng || null
                    },
                    name: data[0].nome || municipalityName
                };
                // Cache the result
                municipalityCache[normalized] = result;
                return result;
            }
        }
    } catch (error) {
        console.log('Error searching municipality:', error);
    }
    
    // Cache null result to avoid repeated failed requests
    municipalityCache[normalized] = null;
    return null;
}

// Enhanced search with API fallback
async function getProvinceCodeWithAPI(searchTerm) {
    // First try local mapping
    let provinceCode = getProvinceCode(searchTerm);
    
    // If found in local mapping, return just the code
    if (provinceCode) {
        return { provinceCode, coordinates: null };
    }
    
    // If not found and search term is not a 2-letter code, try API
    if (!/^[A-Z]{2}$/i.test(searchTerm)) {
        const apiResult = await searchMunicipalityProvince(searchTerm);
        if (apiResult) {
            return apiResult;
        }
    }
    
    return null;
}

// Initialize map
function initMap() {
    map = L.map('map', {
        center: CONFIG.mapCenter,
        zoom: CONFIG.mapZoom,
        zoomControl: false,
        attributionControl: false
    });

    L.tileLayer(CONFIG.darkTileLayer, {
        attribution: '',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);

    // Initialize marker cluster group
    markerClusterGroup = L.markerClusterGroup({
        maxClusterRadius: 80,
        spiderfyOnMaxZoom: false,
        showCoverageOnHover: false,
        zoomToBoundsOnClick: false,
        iconCreateFunction: function(cluster) {
            const count = cluster.getChildCount();
            let size = 'small';
            if (count > 10) size = 'large';
            else if (count > 5) size = 'medium';
            
            return L.divIcon({
                html: `<div><span>${count}</span></div>`,
                className: `marker-cluster marker-cluster-${size}`,
                iconSize: L.point(40, 40)
            });
        }
    });

    // Handle cluster click
    markerClusterGroup.on('clusterclick', function(e) {
        const cluster = e.layer;
        const childMarkers = cluster.getAllChildMarkers();
        
        // Get locations from markers
        selectedLocations = childMarkers.map(marker => marker.options.locationData);
        
        // Open modal with locations
        openContactModal(selectedLocations);
    });

    map.addLayer(markerClusterGroup);
}

// Create custom marker icon
function createMarkerIcon(color) {
    const iconHtml = `
        <div style="
            background-color: ${color};
            width: 30px;
            height: 30px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 3px solid #fff;
            box-shadow: 0 2px 8px rgba(0,0,0,0.4);
        ">
            <div style="
                transform: rotate(45deg);
                color: white;
                font-size: 16px;
                font-weight: bold;
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100%;
            ">📍</div>
        </div>
    `;

    return L.divIcon({
        html: iconHtml,
        className: 'custom-marker',
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30]
    });
}

// Create user location marker icon (different style)
function createUserLocationIcon() {
    const iconHtml = `
        <div style="
            background-color: #4CAF50; 
            width: 40px; 
            height: 40px; 
            border-radius: 50%; 
            border: 4px solid #ffffff; 
            box-shadow: 0 4px 15px rgba(76, 175, 80, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
        ">
            <i class="fas fa-search" style="color: white; font-size: 18px;"></i>
        </div>
    `;
    
    return L.divIcon({
        html: iconHtml,
        className: 'user-location-marker',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -20]
    });
}

// Add or update user location marker
function setUserLocationMarker(lat, lng, locationName, nearbyLocations = []) {
    // Remove existing marker if any
    if (userLocationMarker) {
        map.removeLayer(userLocationMarker);
    }
    
    // Create new marker
    userLocationMarker = L.marker([lat, lng], {
        icon: createUserLocationIcon(),
        zIndexOffset: 1000 // Make sure it's on top
    });
    
    // Add popup with option to request quote from all nearby locations
    const popupContent = `
        <div style="text-align: center; padding: 10px; min-width: 200px;">
            <strong style="color: #4CAF50; font-size: 16px;">🔍 La tua ricerca</strong><br>
            <span style="color: #666; font-size: 14px;">${locationName}</span>
            ${nearbyLocations.length > 0 ? `
                <div style="margin-top: 15px; padding-top: 10px; border-top: 1px solid #e0e0e0;">
                    <p style="margin: 5px 0; color: #666; font-size: 13px;">
                        <strong>${nearbyLocations.length}</strong> sedi trovate in questa zona
                    </p>
                    <button onclick="window.requestQuote([${nearbyLocations.map(loc => loc.id).join(',')}])" 
                        style="
                            width: 100%;
                            margin-top: 10px;
                            padding: 10px;
                            background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
                            color: #ffffff;
                            border: none;
                            border-radius: 6px;
                            font-weight: 600;
                            cursor: pointer;
                            font-size: 13px;
                            transition: all 0.3s;
                        "
                        onmouseover="this.style.background='linear-gradient(135deg, #45a049 0%, #3d8b40 100%)'"
                        onmouseout="this.style.background='linear-gradient(135deg, #4CAF50 0%, #45a049 100%)'">
                        📧 Richiedi Preventivo a Tutte
                    </button>
                </div>
            ` : ''}
        </div>
    `;
    
    userLocationMarker.bindPopup(popupContent);
    
    // Add to map
    userLocationMarker.addTo(map);
}

// Remove user location marker
function removeUserLocationMarker() {
    if (userLocationMarker) {
        map.removeLayer(userLocationMarker);
        userLocationMarker = null;
    }
}

// Load locations from JSON
async function loadLocations(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        allLocations = await response.json();
        displayMarkers(allLocations);
    } catch (error) {
        console.error('Error loading locations:', error);
        alert('Error al cargar las ubicaciones. Por favor, verifica que el archivo JSON esté disponible.');
    }
}

// Display markers on map
function displayMarkers(locations, skipServiceFilter = false) {
    // Clear existing markers
    markerClusterGroup.clearLayers();

    // Filter locations only if a filter is active and we're not skipping the filter
    let filteredLocations = locations;
    if (activeFilters.size > 0 && !skipServiceFilter) {
        filteredLocations = locations.filter(location => {
            const hasService = location.services && location.services.some(service => activeFilters.has(service));
            return hasService;
        });
    }

    // Create coverage circles for filtered locations
    createCoverageCircles(filteredLocations);

    filteredLocations.forEach(location => {
        const primaryService = location.services[0];
        const color = categoryColors[primaryService] || '#666666';

        // Create marker
        const marker = L.marker([location.lat, location.lng], {
            icon: createMarkerIcon(color),
            locationData: location
        });

        // Create popup content
        const servicesHtml = location.services.map(service => {
            const serviceColor = categoryColors[service] || '#666666';
            return `
                <div style="display: flex; align-items: center; margin: 5px 0;">
                    <span style="
                        width: 10px;
                        height: 10px;
                        background-color: ${serviceColor};
                        border-radius: 50%;
                        margin-right: 8px;
                    "></span>
                    <span>${formatServiceName(service)}</span>
                </div>
            `;
        }).join('');

        const popupContent = `
            <div style="min-width: 200px;">
                <h3 style="margin-bottom: 10px; font-size: 16px;">${location.name}</h3>
                <p style="margin: 5px 0; color: #a0aec0;">
                    <i class="fas fa-map-marker-alt"></i> ${location.address}
                </p>
                ${location.phone ? `
                    <p style="margin: 5px 0; color: #a0aec0;">
                        <i class="fas fa-phone"></i> ${location.phone}
                    </p>
                ` : ''}
                ${location.website ? `
                    <p style="margin: 5px 0;">
                        <a href="${location.website}" target="_blank" style="color: #FFA726; text-decoration: none;">
                            <i class="fas fa-globe"></i> Visita il sito
                        </a>
                    </p>
                ` : ''}
                ${location.zona_km ? `
                    <p style="margin: 5px 0; color: #a0aec0; font-size: 12px;">
                        <i class="fas fa-circle-dot"></i> Zona di copertura: ${location.zona_km} km
                    </p>
                ` : ''}
                ${location.provincias_colindantes && location.provincias_colindantes.length > 0 ? `
                    <p style="margin: 5px 0; color: #a0aec0; font-size: 12px;">
                        <i class="fas fa-map"></i> Servizio nelle province: ${location.provincias_colindantes.join(', ')}
                    </p>
                ` : ''}
                <div style="margin-top: 10px;">
                    <strong style="color: #FFA726;">Servizi disponibili:</strong>
                    ${servicesHtml}
                </div>
                <button onclick="window.requestQuote([${location.id}])" 
                    style="
                        width: 100%;
                        margin-top: 15px;
                        padding: 10px;
                        background: linear-gradient(135deg, #FFA726 0%, #FF9800 100%);
                        color: #ffffff;
                        border: none;
                        border-radius: 6px;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s;
                    "
                    onmouseover="this.style.background='linear-gradient(135deg, #FF9800 0%, #F57C00 100%)'"
                    onmouseout="this.style.background='linear-gradient(135deg, #FFA726 0%, #FF9800 100%)'">
                    Richiedi Preventivo
                </button>
            </div>
        `;

        marker.bindPopup(popupContent);
        markerClusterGroup.addLayer(marker);
    });
}

// Format service name for display
function formatServiceName(service) {
    const names = {
        'autogrù': 'Autogrù',
        'piattaforme-aeree': 'Piattaforme aeree',
        'sollevatori-telescopici': 'Sollevatori telescopici',
        'escavatori': 'Escavatori',
        'pale': 'Pale',
        'terne-articolati': 'Terne/Articolati',
        'ponteggi': 'Ponteggi',
        'prefabbricati': 'Prefabbricati',
        'gruppi-elettrogeni': 'Gruppi elettrogeni',
        'carrelli-elevatori': 'Carrelli elevatori',
        'piu-macchinari': 'Più macchinari'
    };
    return names[service] || service;
}

// Calculate distance between two coordinates using Haversine formula
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radio de la Tierra en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distancia en km
}

// Check if location is within coverage area
function isWithinCoverage(location, userLat, userLng) {
    if (!userLat || !userLng || !location.zona_km) return true;
    const distance = calculateDistance(userLat, userLng, location.lat, location.lng);
    return distance <= location.zona_km;
}

// Check if location serves a specific province
function servesProvince(location, provincia) {
    if (!provincia || !location.provincias_colindantes) return true;
    return location.provincias_colindantes.includes(provincia.toUpperCase());
}

// Filter locations by province coverage
function filterByProvinceCoverage(locations, provincia) {
    if (!provincia) return locations;
    return locations.filter(loc => servesProvince(loc, provincia));
}

// Create coverage circles for all locations
function createCoverageCircles(locations) {
    // Remove existing circles
    coverageCircles.forEach(circle => map.removeLayer(circle));
    coverageCircles = [];
    
    locations.forEach(location => {
        if (location.zona_km && location.lat && location.lng) {
            const circle = L.circle([location.lat, location.lng], {
                color: '#FFA726',
                fillColor: '#FFA726',
                fillOpacity: 0.1,
                weight: 1,
                radius: location.zona_km * 1000 // Convertir km a metros
            });
            
            // Añadir popup al círculo
            circle.bindPopup(`
                <div style="text-align: center;">
                    <strong>${location.name}</strong><br>
                    <span style="color: #FFA726;">Zona di copertura: ${location.zona_km} km</span>
                </div>
            `);
            
            coverageCircles.push(circle);
            
            if (showCoverageCircles) {
                circle.addTo(map);
            }
        }
    });
}

// Toggle coverage circles visibility
function toggleCoverageCircles() {
    showCoverageCircles = !showCoverageCircles;
    
    if (showCoverageCircles) {
        coverageCircles.forEach(circle => circle.addTo(map));
    } else {
        coverageCircles.forEach(circle => map.removeLayer(circle));
    }
    
    // Update button text
    const btn = document.getElementById('toggleCoverageBtn');
    if (btn) {
        btn.innerHTML = showCoverageCircles 
            ? '<i class="fas fa-eye-slash"></i>' 
            : '<i class="fas fa-circle-dot"></i>';
        btn.title = showCoverageCircles 
            ? 'Nascondi zone di copertura' 
            : 'Mostra zone di copertura';
    }
}

// Open contact modal
function openContactModal(locations) {
    // Validate that a service is selected
    const selectedService = document.querySelector('input[name="servizio"]:checked');
    if (!selectedService) {
        showAlert('Seleziona un servizio', 'Per favore, seleziona prima cosa ti serve dalla barra laterale.');
        return;
    }
    
    selectedLocations = locations;
    
    // Get date input for syncing to form
    const dateInput = document.getElementById('dateInput');
    const modal = document.getElementById('contactModal');
    const locationCount = document.getElementById('locationCount');
    
    // Update count
    locationCount.textContent = locations.length;
    
    // Auto-fill region and city
    if (locations.length > 0) {
        const firstLocation = locations[0];
        document.getElementById('regione').value = firstLocation.region || '';
        document.getElementById('citta').value = firstLocation.city || '';
    }
    
    // Sync date from sidebar to form
    const inizioNoleggioInput = document.getElementById('inizioNoleggio');
    if (inizioNoleggioInput && dateInput.value) {
        inizioNoleggioInput.value = dateInput.value;
    }
    
    // Show modal
    modal.classList.add('active');
}

// Close modal
function closeContactModal() {
    const modal = document.getElementById('contactModal');
    modal.classList.remove('active');
    document.getElementById('contactForm').reset();
    document.getElementById('modalMessage').className = 'message';
}

// Show alert modal
function showAlert(title, message) {
    const alertModal = document.getElementById('alertModal');
    const alertTitle = document.getElementById('alertTitle');
    const alertMessage = document.getElementById('alertMessage');
    
    alertTitle.textContent = title;
    alertMessage.textContent = message;
    alertModal.classList.add('active');
}

// Close alert modal
function closeAlert() {
    const alertModal = document.getElementById('alertModal');
    alertModal.classList.remove('active');
}

// Request quote for specific location(s)
window.requestQuote = function(locationIds) {
    const locations = allLocations.filter(loc => locationIds.includes(loc.id));
    openContactModal(locations);
}

// Show message in modal
function showModalMessage(text, type) {
    const messageDiv = document.getElementById('modalMessage');
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.className = 'message';
        }, 5000);
    }
}

// Get current date time
function getCurrentDateTime() {
    const now = new Date();
    const months = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 
                  'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
    
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    return {
        date: `${day} de ${month} de ${year}`,
        time: `${hours}:${minutes}`
    };
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();

    // Validate that a service is selected
    const selectedService = document.querySelector('input[name="servizio"]:checked');
    if (!selectedService) {
        showModalMessage('⚠️ Per favore, seleziona cosa ti serve dalla barra laterale prima di inviare la richiesta.', 'error');
        return;
    }

    const submitBtn = e.target.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Invio in corso...';

    const formData = new FormData(e.target);
    const dateTime = getCurrentDateTime();
    
    // Get location names and details
    const locationNames = selectedLocations.map(loc => loc.name).join(', ');
    const locationCount = selectedLocations.length;
    const provincias = [...new Set(selectedLocations.map(loc => loc.provincia).filter(p => p))].join(', ');
    const locationDetails = selectedLocations.map(loc => ({
        name: loc.name,
        provincia: loc.provincia,
        city: loc.city,
        phone: loc.phone,
        email: loc.email,
        website: loc.website,
        zona_km: loc.zona_km
    }));
    
    const payload = [{
        "Nome": formData.get('nome') || '',
        "Email": formData.get('email') || '',
        "Telefono": formData.get('telefono') || '',
        "Nome Azienda": formData.get('nomeAzienda') || '',
        "Partita IVA": formData.get('piva') || '',
        "Messaggio": formData.get('messaggio') || '',
        "Regione": formData.get('regione') || '',
        "Citta": formData.get('citta') || '',
        "Provincia": provincias,
        "Inizio Noleggio": formData.get('inizioNoleggio') || '',
        "Fine Noleggio": formData.get('fineNoleggio') || '',
        "Noleggiare": selectedService.value,
        "Sedi Interessate": locationNames,
        "Numero Sedi": locationCount,
        "Dettagli Sedi": JSON.stringify(locationDetails),
        "Date": dateTime.date,
        "Time": dateTime.time,
        "Page URL": window.location.href,
        "User Agent": navigator.userAgent,
        "Remote IP": "N/A",
        "form_id": "grurent_map_contact_form",
        "form_name": "Formulario Mappa Grurent"
    }];

    try {
        const response = await fetch(CONFIG.webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok && data.success) {
            showModalMessage(`✅ Messaggio inviato con successo! Il tuo preventivo sarà inviato a ${locationCount} aziende. Ti contatteremo presto.`, 'success');
            setTimeout(() => {
                closeContactModal();
            }, 3000);
            console.log('Lead creato:', data);
        } else {
            const errorMsg = data.message || data.error || 'Errore nell\'invio del modulo';
            showModalMessage(`❌ ${errorMsg}`, 'error');
            console.error('Errore:', data);
        }
    } catch (error) {
        showModalMessage(`❌ Errore di connessione. Riprova più tardi.`, 'error');
        console.error('Errore:', error);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Invia Richiesta';
    }
}

// Handle filter changes
function handleFilterChange(input) {
    const filter = input.dataset.filter;
    
    // For radio buttons, clear all filters and add only the selected one
    if (input.type === 'radio' && input.checked) {
        activeFilters.clear();
        activeFilters.add(filter);
    } else if (input.type === 'checkbox') {
        // Keep checkbox functionality for potential future use
        if (input.checked) {
            activeFilters.add(filter);
        } else {
            activeFilters.delete(filter);
        }
    }
    
    // Check if there's an active search and re-run it with the new filter
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (searchInput && searchInput.value && searchResults.classList.contains('active')) {
        // Re-run the search with the new service filter
        searchLocation(searchInput.value);
    } else {
        // No active search, just display filtered markers
        displayMarkers(allLocations);
    }
}

// Search functionality
async function searchLocation(query) {
    const searchResults = document.getElementById('searchResults');
    const clearBtn = document.getElementById('clearSearchBtn');
    
    if (!query || query.trim() === '') {
        clearSearch();
        return;
    }

    // Validate that a service is selected
    const selectedService = document.querySelector('input[name="servizio"]:checked');
    if (!selectedService) {
        showAlert('Seleziona un servizio', 'Per favore, seleziona prima cosa ti serve dalla barra laterale per poter cercare.');
        return;
    }

    // Show loading message
    searchResults.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Ricerca in corso...`;
    searchResults.classList.add('active');
    clearBtn.style.display = 'block';

    const searchQuery = query.toLowerCase().trim();
    const searchQueryUpper = query.toUpperCase().trim();
    
    // Check if searching by province code (2 letters)
    const isProvinceSearch = /^[A-Z]{2}$/i.test(query.trim());
    
    // Try to convert city/region name to province code (with API fallback)
    const searchData = await getProvinceCodeWithAPI(searchQuery);
    const provinceCode = searchData?.provinceCode || (isProvinceSearch ? searchQueryUpper : null);
    const cityCoordinates = searchData?.coordinates;
    
    let filtered = allLocations.filter(location => {
        // Search in text fields
        const searchText = `${location.name} ${location.address} ${location.city} ${location.region || ''} ${location.provincia || ''}`.toLowerCase();
        const textMatch = searchText.includes(searchQuery);
        
        // If we have a province code (either direct or converted), check if location serves that province
        if (provinceCode && location.provincias_colindantes) {
            const servesSearchedProvince = location.provincias_colindantes.includes(provinceCode);
            return textMatch || servesSearchedProvince;
        }
        
        return textMatch;
    });

    // Apply service filter to search results
    if (activeFilters.size > 0) {
        filtered = filtered.filter(location => 
            location.services && location.services.some(service => activeFilters.has(service))
        );
    }

    if (filtered.length === 0) {
        const serviceName = selectedService ? formatServiceName(selectedService.dataset.filter) : '';
        const message = serviceName 
            ? `<i class="fas fa-exclamation-circle"></i> Nessuna sede con <strong>${serviceName}</strong> trovata per "<strong>${query}</strong>"`
            : `<i class="fas fa-exclamation-circle"></i> Nessun risultato trovato per "<strong>${query}</strong>"`;
        searchResults.innerHTML = message;
        searchResults.classList.add('active');
        clearBtn.style.display = 'block';
        return;
    }

    // Show results info
    const serviceName = selectedService ? formatServiceName(selectedService.dataset.filter) : '';
    let resultMessage;
    if (provinceCode && provinceCode !== searchQueryUpper) {
        // City name was converted to province code
        resultMessage = `<i class="fas fa-check-circle"></i> Trovati <strong>${filtered.length}</strong> sedi con <strong>${serviceName}</strong> che servono <strong>${query}</strong> (${provinceCode})`;
    } else if (isProvinceSearch || provinceCode) {
        // Direct province code search
        resultMessage = `<i class="fas fa-check-circle"></i> Trovati <strong>${filtered.length}</strong> sedi con <strong>${serviceName}</strong> che servono la provincia <strong>${provinceCode || searchQueryUpper}</strong>`;
    } else {
        // Regular text search
        resultMessage = `<i class="fas fa-check-circle"></i> Trovati <strong>${filtered.length}</strong> risultati con <strong>${serviceName}</strong> per "<strong>${query}</strong>"`;
    }
    
    searchResults.innerHTML = resultMessage;
    searchResults.classList.add('active');
    clearBtn.style.display = 'block';

    // Display filtered results (already filtered by service)
    displayMarkers(filtered, true);

    // Add user location marker at the searched location
    if (filtered.length > 0) {
        // Try to get coordinates of the searched city/location
        let searchLat, searchLng;
        
        // If we have coordinates from the API (city search), use them
        if (cityCoordinates && cityCoordinates.lat && cityCoordinates.lng) {
            searchLat = cityCoordinates.lat;
            searchLng = cityCoordinates.lng;
        } else if (isProvinceSearch) {
            // For direct province code searches, use center of all results
            searchLat = filtered.reduce((sum, loc) => sum + loc.lat, 0) / filtered.length;
            searchLng = filtered.reduce((sum, loc) => sum + loc.lng, 0) / filtered.length;
        } else {
            // For city/text searches, try to find if any result matches the search query
            const exactMatch = filtered.find(loc => 
                loc.city.toLowerCase() === searchQuery || 
                loc.name.toLowerCase().includes(searchQuery)
            );
            
            if (exactMatch) {
                // If we found an exact match, offset slightly to avoid overlap
                searchLat = exactMatch.lat + 0.01;
                searchLng = exactMatch.lng + 0.01;
            } else {
                // Otherwise use center of results
                searchLat = filtered.reduce((sum, loc) => sum + loc.lat, 0) / filtered.length;
                searchLng = filtered.reduce((sum, loc) => sum + loc.lng, 0) / filtered.length;
            }
        }
        
        setUserLocationMarker(searchLat, searchLng, query, filtered);
    }

    // Zoom to results
    if (filtered.length === 1) {
        // Single result - zoom close
        map.setView([filtered[0].lat, filtered[0].lng], 13);
    } else {
        // Multiple results - fit bounds to show all
        const bounds = L.latLngBounds(filtered.map(loc => [loc.lat, loc.lng]));
        map.fitBounds(bounds, { padding: [50, 50] });
    }
}

// Clear search
function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const clearBtn = document.getElementById('clearSearchBtn');
    
    searchInput.value = '';
    searchResults.classList.remove('active');
    clearBtn.style.display = 'none';
    
    // Remove user location marker
    removeUserLocationMarker();
    
    displayMarkers(allLocations);
    map.setView(CONFIG.mapCenter, CONFIG.mapZoom);
}

// Get user location
function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                map.setView([latitude, longitude], 12);
                
                L.marker([latitude, longitude], {
                    icon: L.divIcon({
                        html: '<i class="fas fa-circle" style="color: #4299e1; font-size: 20px;"></i>',
                        className: 'user-location-marker',
                        iconSize: [20, 20]
                    })
                }).addTo(map);
            },
            (error) => {
                console.error('Error getting location:', error);
                alert('No se pudo obtener tu ubicación');
            }
        );
    } else {
        alert('Geolocalización no soportada por tu navegador');
    }
}

// Toggle fullscreen
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

// Initialize event listeners
function initEventListeners() {
    // Category toggles
    document.querySelectorAll('.category-header').forEach(header => {
        header.addEventListener('click', () => {
            header.classList.toggle('active');
            const content = header.nextElementSibling;
            content.classList.toggle('active');
        });
    });

    // Filter inputs (radio buttons and checkboxes)
    document.querySelectorAll('input[data-filter]').forEach(input => {
        input.addEventListener('change', () => handleFilterChange(input));
    });

    // Search
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    
    searchBtn.addEventListener('click', () => {
        searchLocation(searchInput.value);
    });
    
    clearSearchBtn.addEventListener('click', () => {
        clearSearch();
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchLocation(searchInput.value);
        }
    });
    
    // Show/hide clear button on input
    searchInput.addEventListener('input', (e) => {
        const clearBtn = document.getElementById('clearSearchBtn');
        if (e.target.value.trim() !== '') {
            clearBtn.style.display = 'block';
        } else {
            clearBtn.style.display = 'none';
        }
    });

    // Map controls
    document.getElementById('zoomIn').addEventListener('click', () => {
        map.zoomIn();
    });

    document.getElementById('zoomOut').addEventListener('click', () => {
        map.zoomOut();
    });

    document.getElementById('userLocationBtn').addEventListener('click', getUserLocation);
    document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);

    // Modal controls
    document.querySelector('.close-modal').addEventListener('click', closeContactModal);
    
    document.getElementById('contactModal').addEventListener('click', (e) => {
        if (e.target.id === 'contactModal') {
            closeContactModal();
        }
    });

    // Alert modal controls
    document.getElementById('alertOkBtn').addEventListener('click', closeAlert);
    
    document.getElementById('alertModal').addEventListener('click', (e) => {
        if (e.target.id === 'alertModal') {
            closeAlert();
        }
    });

    // Form submission
    document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);

    // Sync date from sidebar to form
    const dateInput = document.getElementById('dateInput');
    const inizioNoleggioInput = document.getElementById('inizioNoleggio');
    
    if (dateInput && inizioNoleggioInput) {
        dateInput.addEventListener('change', function() {
            inizioNoleggioInput.value = this.value;
        });
    }

    // Form validations
    document.getElementById('telefono').addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9+\-\s()]/g, '');
    });

    const pivaInput = document.getElementById('piva');
    if (pivaInput) {
        pivaInput.addEventListener('input', function() {
            this.value = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
        });
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initMap();
    initEventListeners();
    loadLocations(CONFIG.jsonUrl);
});

// Export for external use
window.GrurentMap = {
    loadLocations: (url) => loadLocations(url),
    setMapCenter: (lat, lng, zoom = 12) => map.setView([lat, lng], zoom),
    clearFilters: () => {
        activeFilters.clear();
        document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
        displayMarkers(allLocations);
    },
    openContactModal: openContactModal
};
