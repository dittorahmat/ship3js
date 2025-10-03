// Initialize Three.js components
let scene, camera, renderer, controls;
let ship, cargoHolds = [];
let raycaster, mouse;
let highlightedObject = null;
let defaultMaterial = null;

// DOM elements
const loadingElement = document.getElementById('loading');
const componentNameElement = document.getElementById('component-name');
const componentTypeElement = document.getElementById('component-type');
const componentStatusElement = document.getElementById('component-status');
const maintenanceDateElement = document.getElementById('maintenance-date');
const componentHoursElement = document.getElementById('component-hours');
const componentDetailsElement = document.getElementById('component-details-text');
const shipNameElement = document.getElementById('ship-name');
const shipStatusElement = document.getElementById('status');
const currentDateElement = document.getElementById('current-date');
const fuelLevelElement = document.getElementById('fuel-level');
const engineStatusElement = document.getElementById('engine-status');
const cargoLevelElement = document.getElementById('cargo-level');
const maintenanceStatusElement = document.getElementById('maintenance-status');
const shipDropdownElement = document.getElementById('ship-dropdown');

// Dashboard elements
const dashboardLink = document.getElementById('dashboard-link');
const shipsLink = document.getElementById('ships-link');
const maintenanceLink = document.getElementById('maintenance-link');
const inventoryLink = document.getElementById('inventory-link');
const staffLink = document.getElementById('staff-link');
const reportsLink = document.getElementById('reports-link');

// Search and filter elements
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const statusFilter = document.getElementById('status-filter');
const typeFilter = document.getElementById('type-filter');

// Chart variables
let fuelChart, maintenanceChart, statusChart;

// Ship data
const shipsData = {
    'mv-oceanic': {
        name: 'MV Oceanic Explorer',
        status: 'Operational',
        fuelLevel: 85,
        engineStatus: 'OK',
        cargoLevel: 78,
        maintenanceStatus: 'Good',
        departureDate: '2025-10-05',
        arrivalPort: 'Singapore',
        nextPort: 'Rotterdam',
        voyageNumber: 'VOY-2214',
        components: {
            'engine-main': { name: 'Main Engine', type: 'Engine', status: 'Operational', maintenance: '2024-06-15', hours: 8420, lastInspection: '2024-09-20' },
            'engine-aux': { name: 'Auxiliary Engine', type: 'Engine', status: 'Operational', maintenance: '2024-07-22', hours: 6210, lastInspection: '2024-08-15' },
            'fuel-tank-1': { name: 'Fuel Tank 1', type: 'Fuel System', status: 'Operational', maintenance: '2024-05-10', capacity: '50,000L', currentLevel: '42,500L' },
            'fuel-tank-2': { name: 'Fuel Tank 2', type: 'Fuel System', status: 'Maintenance', maintenance: '2024-04-05', capacity: '50,000L', currentLevel: '15,000L' },
            'navig-system': { name: 'Navigation System', type: 'Navigation', status: 'Operational', maintenance: '2024-08-30', softwareVersion: 'NavPro 3.2', lastUpdate: '2024-08-15' },
            'safety-equip': { name: 'Safety Equipment', type: 'Safety System', status: 'Operational', maintenance: '2024-09-12', certification: 'MARPOL', nextCert: '2025-03-15' },
            'cargo-crane-1': { name: 'Cargo Crane 1', type: 'Cargo System', status: 'Operational', maintenance: '2024-08-05', capacity: '100 tons', lastUse: '2024-09-28' },
            'cargo-crane-2': { name: 'Cargo Crane 2', type: 'Cargo System', status: 'Operational', maintenance: '2024-07-12', capacity: '100 tons', lastUse: '2024-09-29' }
        }
    },
    'mv-endeavor': {
        name: 'MV Endeavor',
        status: 'Maintenance',
        fuelLevel: 20,
        engineStatus: 'Needs Repair',
        cargoLevel: 0,
        maintenanceStatus: 'Scheduled',
        departureDate: '2025-10-20',
        arrivalPort: 'Long Beach',
        nextPort: 'Vancouver',
        voyageNumber: 'VOY-2215',
        components: {
            'engine-main': { name: 'Main Engine', type: 'Engine', status: 'Issues', maintenance: '2024-03-15', hours: 12450, lastInspection: '2024-09-10' },
            'engine-aux': { name: 'Auxiliary Engine', type: 'Engine', status: 'Operational', maintenance: '2024-07-22', hours: 8900, lastInspection: '2024-08-20' },
            'fuel-tank-1': { name: 'Fuel Tank 1', type: 'Fuel System', status: 'Operational', maintenance: '2024-05-10', capacity: '45,000L', currentLevel: '9,000L' },
            'fuel-tank-2': { name: 'Fuel Tank 2', type: 'Fuel System', status: 'Issues', maintenance: '2024-02-05', capacity: '45,000L', currentLevel: '2,000L' },
            'navig-system': { name: 'Navigation System', type: 'Navigation', status: 'Operational', maintenance: '2024-08-30', softwareVersion: 'NavPro 3.1', lastUpdate: '2024-06-10' },
            'safety-equip': { name: 'Safety Equipment', type: 'Safety System', status: 'Operational', maintenance: '2024-09-12', certification: 'MARPOL', nextCert: '2025-05-20' },
            'cargo-crane-1': { name: 'Cargo Crane 1', type: 'Cargo System', status: 'Maintenance', maintenance: '2024-06-18', capacity: '80 tons', lastUse: '2024-08-15' },
            'cargo-crane-2': { name: 'Cargo Crane 2', type: 'Cargo System', status: 'Operational', maintenance: '2024-08-05', capacity: '80 tons', lastUse: '2024-09-20' }
        }
    },
    'mv-horizon': {
        name: 'MV Horizon',
        status: 'Operational',
        fuelLevel: 92,
        engineStatus: 'OK',
        cargoLevel: 45,
        maintenanceStatus: 'Good',
        departureDate: '2025-10-08',
        arrivalPort: 'Naples',
        nextPort: 'Istanbul',
        voyageNumber: 'VOY-2216',
        components: {
            'engine-main': { name: 'Main Engine', type: 'Engine', status: 'Operational', maintenance: '2024-06-15', hours: 7200, lastInspection: '2024-09-22' },
            'engine-aux': { name: 'Auxiliary Engine', type: 'Engine', status: 'Operational', maintenance: '2024-07-22', hours: 5600, lastInspection: '2024-08-25' },
            'fuel-tank-1': { name: 'Fuel Tank 1', type: 'Fuel System', status: 'Operational', maintenance: '2024-05-10', capacity: '60,000L', currentLevel: '55,200L' },
            'fuel-tank-2': { name: 'Fuel Tank 2', type: 'Fuel System', status: 'Operational', maintenance: '2024-04-05', capacity: '60,000L', currentLevel: '48,500L' },
            'navig-system': { name: 'Navigation System', type: 'Navigation', status: 'Operational', maintenance: '2024-08-30', softwareVersion: 'NavPro 3.2', lastUpdate: '2024-07-30' },
            'safety-equip': { name: 'Safety Equipment', type: 'Safety System', status: 'Operational', maintenance: '2024-09-12', certification: 'MARPOL', nextCert: '2025-04-10' },
            'cargo-crane-1': { name: 'Cargo Crane 1', type: 'Cargo System', status: 'Operational', maintenance: '2024-08-12', capacity: '120 tons', lastUse: '2024-09-25' },
            'cargo-crane-2': { name: 'Cargo Crane 2', type: 'Cargo System', status: 'Operational', maintenance: '2024-07-28', capacity: '120 tons', lastUse: '2024-09-26' }
        }
    },
    'mv-discovery': {
        name: 'MV Discovery',
        status: 'Docked',
        fuelLevel: 15,
        engineStatus: 'OK',
        cargoLevel: 100,
        maintenanceStatus: 'Due',
        departureDate: '2025-10-15',
        arrivalPort: 'Mumbai',
        nextPort: 'Colombo',
        voyageNumber: 'VOY-2217',
        components: {
            'engine-main': { name: 'Main Engine', type: 'Engine', status: 'Operational', maintenance: '2024-06-15', hours: 9800, lastInspection: '2024-09-18' },
            'engine-aux': { name: 'Auxiliary Engine', type: 'Engine', status: 'Maintenance', maintenance: '2024-07-22', hours: 7400, lastInspection: '2024-08-30' },
            'fuel-tank-1': { name: 'Fuel Tank 1', type: 'Fuel System', status: 'Operational', maintenance: '2024-05-10', capacity: '55,000L', currentLevel: '8,250L' },
            'fuel-tank-2': { name: 'Fuel Tank 2', type: 'Fuel System', status: 'Operational', maintenance: '2024-04-05', capacity: '55,000L', currentLevel: '11,000L' },
            'navig-system': { name: 'Navigation System', type: 'Navigation', status: 'Operational', maintenance: '2024-08-30', softwareVersion: 'NavPro 3.2', lastUpdate: '2024-08-05' },
            'safety-equip': { name: 'Safety Equipment', type: 'Safety System', status: 'Operational', maintenance: '2024-09-12', certification: 'MARPOL', nextCert: '2025-02-28' },
            'cargo-crane-1': { name: 'Cargo Crane 1', type: 'Cargo System', status: 'Operational', maintenance: '2024-08-05', capacity: '90 tons', lastUse: '2024-09-30' },
            'cargo-crane-2': { name: 'Cargo Crane 2', type: 'Cargo System', status: 'Operational', maintenance: '2024-07-15', capacity: '90 tons', lastUse: '2024-09-30' }
        }
    }
};

// Maintenance schedule data
const maintenanceSchedule = [
    { ship: 'MV Oceanic Explorer', task: 'Engine System Check', date: '2025-10-15', priority: 'high' },
    { ship: 'MV Horizon', task: 'Hull Inspection', date: '2025-10-20', priority: 'medium' },
    { ship: 'MV Discovery', task: 'Navigation System Update', date: '2025-11-05', priority: 'medium' },
    { ship: 'MV Endeavor', task: 'Safety Equipment Check', date: '2025-11-12', priority: 'low' }
];

// Inventory data
const inventoryData = [
    { item: 'Engine Parts', quantity: 45, threshold: 20 },
    { item: 'Safety Equipment', quantity: 12, threshold: 30 },
    { item: 'Electronics', quantity: 68, threshold: 25 },
    { item: 'Fuel Filters', quantity: 18, threshold: 20 }
];

// Staff assignment data
const staffAssignments = [
    { ship: 'MV Oceanic Explorer', role: 'Chief Engineer', name: 'John Smith' },
    { ship: 'MV Endeavor', role: 'Electrical Engineer', name: 'Maria Garcia' },
    { ship: 'MV Horizon', role: 'Mechanical Engineer', name: 'Robert Chen' },
    { ship: 'MV Discovery', role: 'Navigation Officer', name: 'Amanda Johnson' }
];

// Initialize the scene
function init() {
    // Set current date
    const now = new Date();
    currentDateElement.textContent = now.toDateString();
    
    // Update ship selector
    updateShipDisplay('mv-oceanic');
    
    // Create scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB); // Sky blue background
    scene.fog = new THREE.Fog(0x87CEEB, 200, 600);

    // Create camera
    camera = new THREE.PerspectiveCamera(
        75, 
        window.innerWidth * 0.7 / window.innerHeight, 
        0.1, 
        1000
    );
    camera.position.set(0, 50, 100);

    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    updateRendererSize();
    renderer.shadowMap.enabled = true;
    document.getElementById('scene-container').appendChild(renderer.domElement);

    // Add orbit controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 10;
    controls.maxDistance = 300;
    controls.maxPolarAngle = Math.PI / 2 - 0.1; // Prevent going under the ship

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(50, 100, 50);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Add hemisphere light for more natural lighting
    const hemisphereLight = new THREE.HemisphereLight(0xffffbb, 0x080820, 0.5);
    scene.add(hemisphereLight);

    // Create the cargo ship
    createShip();

    // Add event listeners
    window.addEventListener('resize', onWindowResize);
    document.getElementById('reset-view').addEventListener('click', resetView);
    document.getElementById('top-view').addEventListener('click', topView);
    document.getElementById('side-view').addEventListener('click', sideView);
    document.getElementById('front-view').addEventListener('click', frontView);
    document.getElementById('toggle-holds').addEventListener('click', toggleCargoHolds);
    document.getElementById('reset-camera').addEventListener('click', resetCameraView);

    // Initialize raycaster for interaction
    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    // Add event listeners for mouse interaction
    window.addEventListener('click', onMouseClick);
    window.addEventListener('mousemove', onMouseMove);
    
    // Add touch event listeners for mobile devices
    window.addEventListener('touchstart', onTouchStart, { passive: false });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: false });
    
    // Add keyboard controls
    window.addEventListener('keydown', onKeyPress);

    // Add ship selector event
    shipDropdownElement.addEventListener('change', function() {
        updateShipDisplay(this.value);
    });

    // Add navigation event listeners
    dashboardLink.addEventListener('click', function(e) { e.preventDefault(); setActiveNav('dashboard'); });
    shipsLink.addEventListener('click', function(e) { e.preventDefault(); setActiveNav('ships'); });
    maintenanceLink.addEventListener('click', function(e) { e.preventDefault(); setActiveNav('maintenance'); });
    inventoryLink.addEventListener('click', function(e) { e.preventDefault(); setActiveNav('inventory'); });
    staffLink.addEventListener('click', function(e) { e.preventDefault(); setActiveNav('staff'); });
    reportsLink.addEventListener('click', function(e) { e.preventDefault(); setActiveNav('reports'); });

    // Set initial active navigation
    setActiveNav('dashboard');

    // Initialize charts
    initCharts();

    // Add search and filter event listeners
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            performSearch();
        }
    });
    statusFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);

    // Hide loading indicator
    setTimeout(() => {
        loadingElement.classList.add('hidden');
    }, 1500);

    // Start animation loop
    animate();
}

// Perform search based on user input
function performSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (!searchTerm) {
        // If search is empty, reset filters
        resetFilters();
        return;
    }
    
    // For demonstration purposes, we'll highlight matching results
    // In a real application, this would filter the dashboard content
    alert(`Searching for: ${searchTerm}\n\nIn a complete implementation, this would filter the dashboard to show results matching "${searchTerm}".`);
}

// Apply filters based on selected options
function applyFilters() {
    const status = statusFilter.value;
    const type = typeFilter.value;
    
    // In a real application, this would filter the dashboard content
    console.log(`Applying filters - Status: ${status}, Type: ${type}`);
    
    // For demo purposes, we'll just log the filter values
    // In a full implementation, this would update the displayed content
}

// Reset all filters
function resetFilters() {
    statusFilter.value = 'all';
    typeFilter.value = 'all';
    searchInput.value = '';
}

// Update dashboard based on selected ship
function updateShipDisplay(shipId) {
    const shipData = shipsData[shipId];
    
    if (shipData) {
        shipNameElement.textContent = shipData.name;
        shipStatusElement.textContent = shipData.status;
        fuelLevelElement.textContent = shipData.fuelLevel + '%';
        engineStatusElement.textContent = shipData.engineStatus;
        cargoLevelElement.textContent = shipData.cargoLevel + '%';
        maintenanceStatusElement.textContent = shipData.maintenanceStatus;
        
        // Update status indicator based on ship status
        const statusIndicator = document.querySelector('.status-dot');
        statusIndicator.className = 'status-dot';
        
        if (shipData.status === 'Operational') {
            statusIndicator.classList.add('operational');
        } else if (shipData.status === 'Maintenance' || shipData.status === 'Due') {
            statusIndicator.classList.add('maintenance');
        } else {
            statusIndicator.classList.add('issues');
        }
    }
}

// Set active navigation item
function setActiveNav(activeItem) {
    const navItems = document.querySelectorAll('#sidebar nav ul li');
    navItems.forEach(item => item.classList.remove('active'));
    
    const linkId = `${activeItem}-link`;
    const activeElement = document.getElementById(linkId);
    if (activeElement) {
        activeElement.closest('li').classList.add('active');
    }
}

// Initialize charts
function initCharts() {
    // Fuel Consumption Chart
    const fuelCtx = document.getElementById('fuel-chart').getContext('2d');
    fuelChart = new Chart(fuelCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Fuel Level (%)',
                data: [75, 68, 72, 65, 70, 85, 78, 82, 75, 88, 80, 92],
                borderColor: '#4fc3f7',
                backgroundColor: 'rgba(79, 195, 247, 0.1)',
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    // Maintenance Schedule Chart
    const maintenanceCtx = document.getElementById('maintenance-chart').getContext('2d');
    maintenanceChart = new Chart(maintenanceCtx, {
        type: 'bar',
        data: {
            labels: ['Engines', 'Fuel Systems', 'Navigation', 'Safety', 'Hull', 'Cargo'],
            datasets: [{
                label: 'Maintenance Due',
                data: [2, 1, 0, 1, 3, 2],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)',
                    'rgba(255, 159, 64, 0.7)'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    // Component Status Chart
    const statusCtx = document.getElementById('status-chart').getContext('2d');
    statusChart = new Chart(statusCtx, {
        type: 'doughnut',
        data: {
            labels: ['Operational', 'Maintenance', 'Issues'],
            datasets: [{
                data: [18, 5, 2],
                backgroundColor: [
                    'rgba(76, 175, 80, 0.7)',  // Operational (green)
                    'rgba(255, 193, 7, 0.7)',   // Maintenance (yellow)
                    'rgba(244, 67, 54, 0.7)'    // Issues (red)
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Create the cargo ship model
function createShip() {
    ship = new THREE.Group();

    // Main hull (more realistic shape)
    const hullGeometry = new THREE.BoxGeometry(80, 12, 20);
    const hullMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x8B4513, // Saddle brown for hull
        shininess: 30
    });
    const hull = new THREE.Mesh(hullGeometry, hullMaterial);
    hull.position.y = 6;
    hull.castShadow = true;
    hull.receiveShadow = true;
    hull.userData = { type: 'hull', name: 'Ship Hull', componentId: 'hull-main' };
    ship.add(hull);

    // Add a more detailed hull with a pointed front
    const frontGeometry = new THREE.ConeGeometry(8, 15, 4);
    const frontMaterial = new THREE.MeshPhongMaterial({ color: 0x8B4513 });
    const front = new THREE.Mesh(frontGeometry, frontMaterial);
    front.rotation.y = Math.PI / 2;
    front.position.set(-40, 6, 0);
    front.scale.set(1, 0.8, 1);
    front.castShadow = true;
    front.receiveShadow = true;
    front.userData = { type: 'hull', name: 'Ship Bow', componentId: 'hull-bow' };
    ship.add(front);

    // Back of the ship (flatter)
    const backGeometry = new THREE.BoxGeometry(10, 12, 20);
    const back = new THREE.Mesh(backGeometry, hullMaterial);
    back.position.set(35, 6, 0);
    back.castShadow = true;
    back.receiveShadow = true;
    back.userData = { type: 'hull', name: 'Ship Stern', componentId: 'hull-stern' };
    ship.add(back);

    // Main deck
    const mainDeckGeometry = new THREE.BoxGeometry(80, 0.5, 20);
    const mainDeckMaterial = new THREE.MeshPhongMaterial({ color: 0x696969 }); // Dim gray
    const mainDeck = new THREE.Mesh(mainDeckGeometry, mainDeckMaterial);
    mainDeck.position.y = 12.25;
    mainDeck.castShadow = true;
    mainDeck.userData = { type: 'deck', name: 'Main Deck', componentId: 'deck-main' };
    ship.add(mainDeck);

    // Upper deck (aft section)
    const upperDeckGeometry = new THREE.BoxGeometry(30, 0.5, 20);
    const upperDeck = new THREE.Mesh(upperDeckGeometry, mainDeckMaterial);
    upperDeck.position.set(25, 18, 0);
    upperDeck.castShadow = true;
    upperDeck.userData = { type: 'deck', name: 'Upper Deck', componentId: 'deck-upper' };
    ship.add(upperDeck);

    // Superstructure (accommodation)
    const superstructureGeometry = new THREE.BoxGeometry(25, 12, 18);
    const superstructureMaterial = new THREE.MeshPhongMaterial({ color: 0xF0F8FF }); // Alice blue
    const superstructure = new THREE.Mesh(superstructureGeometry, superstructureMaterial);
    superstructure.position.set(25, 24, 0);
    superstructure.castShadow = true;
    superstructure.userData = { type: 'superstructure', name: 'Accommodation', componentId: 'superstructure' };
    ship.add(superstructure);

    // Bridge
    const bridgeGeometry = new THREE.BoxGeometry(20, 8, 16);
    const bridgeMaterial = new THREE.MeshPhongMaterial({ color: 0xADD8E6 }); // Light blue
    const bridge = new THREE.Mesh(bridgeGeometry, bridgeMaterial);
    bridge.position.set(25, 30, 0);
    bridge.castShadow = true;
    bridge.userData = { type: 'bridge', name: 'Navigation Bridge', componentId: 'bridge-nav' };
    ship.add(bridge);

    // Bridge windows
    const windowMaterial = new THREE.MeshPhongMaterial({ color: 0x00BFFF }); // Deep sky blue
    for (let i = 0; i < 6; i++) {
        const windowGeometry = new THREE.BoxGeometry(1.5, 2, 0.2);
        const window = new THREE.Mesh(windowGeometry, windowMaterial);
        window.position.set(25 + (i - 2.5) * 3, 32, 8.1);
        window.userData = { type: 'window', name: 'Bridge Window', componentId: `window-${i+1}` };
        ship.add(window);
        
        const window2 = new THREE.Mesh(windowGeometry, windowMaterial);
        window2.position.set(25 + (i - 2.5) * 3, 32, -8.1);
        window2.userData = { type: 'window', name: 'Bridge Window', componentId: `window-${i+7}` };
        ship.add(window2);
    }

    // Chimney (funnel)
    const chimneyGeometry = new THREE.CylinderGeometry(3, 3, 20, 16);
    const chimneyMaterial = new THREE.MeshPhongMaterial({ color: 0xFF4500 }); // Orange red
    const chimney = new THREE.Mesh(chimneyGeometry, chimneyMaterial);
    chimney.position.set(-20, 25, 0);
    chimney.castShadow = true;
    chimney.userData = { type: 'chimney', name: 'Ship Chimney', componentId: 'chimney-main' };
    ship.add(chimney);

    // Chimney top (flare)
    const chimneyTopGeometry = new THREE.CylinderGeometry(4, 3, 5, 16);
    const chimneyTop = new THREE.Mesh(chimneyTopGeometry, chimneyMaterial);
    chimneyTop.position.set(-20, 35.5, 0);
    chimneyTop.castShadow = true;
    chimneyTop.userData = { type: 'chimney', name: 'Chimney Top', componentId: 'chimney-top' };
    ship.add(chimneyTop);

    // Engine room representation
    const engineGeometry = new THREE.BoxGeometry(15, 8, 12);
    const engineMaterial = new THREE.MeshPhongMaterial({ color: 0x4682B4 }); // Steel blue
    const engine = new THREE.Mesh(engineGeometry, engineMaterial);
    engine.position.set(-30, 10, 0);
    engine.castShadow = true;
    engine.userData = { type: 'engine', name: 'Main Engine', componentId: 'engine-main' };
    ship.add(engine);

    // Fuel tank representation
    const fuelTankGeometry = new THREE.CylinderGeometry(4, 4, 10, 16);
    const fuelTankMaterial = new THREE.MeshPhongMaterial({ color: 0x228B22 }); // Forest green
    const fuelTank = new THREE.Mesh(fuelTankGeometry, fuelTankMaterial);
    fuelTank.position.set(10, 10, 0);
    fuelTank.rotation.z = Math.PI / 2;
    fuelTank.castShadow = true;
    fuelTank.userData = { type: 'fuel', name: 'Fuel Tank 1', componentId: 'fuel-tank-1' };
    ship.add(fuelTank);

    // Navigation system representation
    const navGeometry = new THREE.SphereGeometry(2.5, 16, 16);
    const navMaterial = new THREE.MeshPhongMaterial({ color: 0x00CED1 }); // Dark turquoise
    const navSystem = new THREE.Mesh(navGeometry, navMaterial);
    navSystem.position.set(30, 35, 0);
    navSystem.castShadow = true;
    navSystem.userData = { type: 'navigation', name: 'Navigation System', componentId: 'navig-system' };
    ship.add(navSystem);

    // Antenna
    const antennaGeometry = new THREE.CylinderGeometry(0.2, 0.2, 10, 8);
    const antennaMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
    antenna.position.set(25, 38, 0);
    antenna.castShadow = true;
    antenna.userData = { type: 'antenna', name: 'Ship Antenna', componentId: 'antenna-main' };
    ship.add(antenna);

    // Anchor
    const anchorGeometry = new THREE.BoxGeometry(2, 4, 1);
    const anchorMaterial = new THREE.MeshPhongMaterial({ color: 0x666666 });
    const anchor = new THREE.Mesh(anchorGeometry, anchorMaterial);
    anchor.position.set(-38, 3, 0);
    anchor.castShadow = true;
    anchor.userData = { type: 'anchor', name: 'Ship Anchor', componentId: 'anchor-main' };
    ship.add(anchor);

    // Create cargo holds
    createCargoHolds();

    scene.add(ship);
}

// Create cargo holds within the ship
function createCargoHolds() {
    const holdPositions = [
        { x: -20, y: 5, z: -5, id: 'HOLD-001', type: 'Container', capacity: '5,000 TEU', loading: '78%', componentId: 'hold-001' },
        { x: -20, y: 5, z: 5, id: 'HOLD-002', type: 'Container', capacity: '5,000 TEU', loading: '92%', componentId: 'hold-002' },
        { x: 0, y: 5, z: -5, id: 'HOLD-003', type: 'Bulk', capacity: '8,000 tons', loading: '45%', componentId: 'hold-003' },
        { x: 0, y: 5, z: 5, id: 'HOLD-004', type: 'Bulk', capacity: '8,000 tons', loading: '23%', componentId: 'hold-004' },
        { x: 20, y: 5, z: -5, id: 'HOLD-005', type: 'Refrigerated', capacity: '2,500 pallets', loading: '89%', componentId: 'hold-005' },
        { x: 20, y: 5, z: 5, id: 'HOLD-006', type: 'Hazardous', capacity: '1,500 tons', loading: '34%', componentId: 'hold-006' }
    ];

    holdPositions.forEach(pos => {
        // Determine color based on cargo type
        let color;
        switch(pos.type) {
            case 'Container':
                color = 0x4682B4; // Steel blue
                break;
            case 'Bulk':
                color = 0x228B22; // Forest green
                break;
            case 'Refrigerated':
                color = 0x00CED1; // Dark turquoise
                break;
            case 'Hazardous':
                color = 0xFF4500; // Orange red
                break;
            default:
                color = 0x4682B4;
        }
        
        // Create the cargo hold box
        const holdGeometry = new THREE.BoxGeometry(12, 8, 8);
        const holdMaterial = new THREE.MeshPhongMaterial({ 
            color: color,
            transparent: true,
            opacity: 0.6,
            wireframe: false,
            shininess: 30
        });
        const hold = new THREE.Mesh(holdGeometry, holdMaterial);
        hold.position.set(pos.x, pos.y, pos.z);
        hold.userData = { 
            type: 'cargo-hold', 
            name: pos.id, 
            id: pos.id,
            type: pos.type,
            capacity: pos.capacity,
            loading: pos.loading,
            componentId: pos.componentId
        };

        // Add loading status visualization
        const loadingPercentage = parseInt(pos.loading);
        let loadingColor;
        if (loadingPercentage < 30) {
            loadingColor = 0x32CD32; // Lime green
        } else if (loadingPercentage < 70) {
            loadingColor = 0xFFD700; // Gold
        } else {
            loadingColor = 0xFF6347; // Tomato red
        }
        
        // Add a loading indicator inside the hold
        const loadingGeometry = new THREE.BoxGeometry(
            11, 
            7 * (loadingPercentage / 100), // Height based on loading percentage
            7
        );
        const loadingMaterial = new THREE.MeshPhongMaterial({ 
            color: loadingColor,
            transparent: true,
            opacity: 0.8
        });
        const loadingIndicator = new THREE.Mesh(loadingGeometry, loadingMaterial);
        loadingIndicator.position.y = (7 * (loadingPercentage / 100)) / 2 - 4; // Position based on fill
        hold.add(loadingIndicator);
        
        // Add a wireframe for better visibility
        const edges = new THREE.EdgesGeometry(holdGeometry);
        const line = new THREE.LineSegments(
            edges,
            new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 2 })
        );
        hold.add(line);
        
        hold.visible = true; // Show by default
        ship.add(hold);
        cargoHolds.push(hold);
    });
}

// Update the renderer size based on container dimensions
function updateRendererSize() {
    const container = document.getElementById('scene-container');
    if (container) {
        const width = container.clientWidth;
        const height = container.clientHeight;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }
}

// Handle window resize
function onWindowResize() {
    updateRendererSize();
    controls.update(); // Required after window resize when using damping
}

// Reset view to default position
function resetView() {
    controls.reset();
    camera.position.set(0, 50, 100);
    camera.lookAt(0, 0, 0);
}

// Top view
function topView() {
    controls.reset();
    camera.position.set(0, 150, 0.1);
    camera.lookAt(0, 0, 0);
}

// Side view
function sideView() {
    controls.reset();
    camera.position.set(100, 0, 0);
    camera.lookAt(0, 0, 0);
}

// Front view
function frontView() {
    controls.reset();
    camera.position.set(0, 0, 100);
    camera.lookAt(0, 0, 0);
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

// Handle mouse clicks for interaction
function onMouseClick(event) {
    // Calculate mouse position in normalized device coordinates
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = - (event.clientY / window.innerHeight) * 2 + 1;

    // Update the picking ray with the camera and mouse position
    raycaster.setFromCamera(mouse, camera);

    // Calculate objects intersecting the picking ray
    const intersects = raycaster.intersectObjects(ship.children, true);

    if (intersects.length > 0) {
        const object = intersects[0].object;
        
        // Get ship data to access component details
        const shipId = shipDropdownElement.value;
        const shipData = shipsData[shipId];
        
        if (object.userData.componentId && shipData && shipData.components[object.userData.componentId]) {
            const component = shipData.components[object.userData.componentId];
            
            // Update component information panel
            componentNameElement.textContent = component.name || object.userData.name || '-';
            componentTypeElement.textContent = component.type || object.userData.type || '-';
            componentStatusElement.textContent = component.status || '-';
            maintenanceDateElement.textContent = component.maintenance || '-';
            componentHoursElement.textContent = component.hours ? `${component.hours} hours` : '-';
            
            // Format additional details based on component type
            let detailsText = '';
            if (component.capacity) {
                detailsText += `Capacity: ${component.capacity}`;
            }
            if (component.softwareVersion) {
                detailsText += detailsText ? `, Software: ${component.softwareVersion}` : `Software: ${component.softwareVersion}`;
            }
            if (component.certification) {
                detailsText += detailsText ? `, Cert: ${component.certification}` : `Cert: ${component.certification}`;
            }
            if (component.currentLevel) {
                detailsText += detailsText ? `, Level: ${component.currentLevel}` : `Level: ${component.currentLevel}`;
            }
            
            componentDetailsElement.textContent = detailsText || '-';
            
            // Add drill-down functionality - highlight the clicked component and potentially zoom
            highlightComponent(object);
        } else {
            // Update ship part information
            componentNameElement.textContent = object.userData.name || '-';
            componentTypeElement.textContent = object.userData.type || '-';
            componentStatusElement.textContent = '-';
            maintenanceDateElement.textContent = '-';
            componentHoursElement.textContent = '-';
            componentDetailsElement.textContent = '-';
        }
    } else {
        // Clear information panel if nothing is clicked
        componentNameElement.textContent = '-';
        componentTypeElement.textContent = '-';
        componentStatusElement.textContent = '-';
        maintenanceDateElement.textContent = '-';
        componentHoursElement.textContent = '-';
        componentDetailsElement.textContent = '-';
    }
}

// Highlight a specific component for drill-down view
function highlightComponent(component) {
    // Store the original camera position
    const originalPosition = camera.position.clone();
    const originalTarget = new THREE.Vector3();
    controls.target.clone(originalTarget);
    
    // Animate the camera to focus on the component
    const componentPosition = new THREE.Vector3();
    component.getWorldPosition(componentPosition);
    
    // Calculate a suitable distance based on the component size
    const boundingBox = new THREE.Box3().setFromObject(component);
    const size = new THREE.Vector3();
    boundingBox.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    const idealDistance = maxDim * 4; // Adjust as needed
    
    // Calculate the new camera position to focus on the component
    const direction = camera.position.clone().sub(controls.target);
    direction.normalize();
    direction.multiplyScalar(idealDistance);
    const newPosition = componentPosition.clone().add(direction);
    
    // Smoothly move the camera to the new position
    animateCameraMovement(originalPosition, newPosition, componentPosition);
}

// Animate camera movement to a component
function animateCameraMovement(fromPos, toPos, lookAtPos, duration = 1000) {
    const startTime = Date.now();
    const startPos = fromPos.clone();
    
    function updateCamera() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease function for smooth animation
        const easeProgress = 0.5 - 0.5 * Math.cos(progress * Math.PI);
        
        // Interpolate camera position
        camera.position.lerpVectors(startPos, toPos, easeProgress);
        camera.lookAt(lookAtPos);
        
        if (progress < 1) {
            requestAnimationFrame(updateCamera);
        } else {
            // Set the final position precisely
            camera.position.copy(toPos);
            camera.lookAt(lookAtPos);
            // Update controls target
            controls.target.copy(lookAtPos);
        }
    }
    
    updateCamera();
}

// Add method to reset camera to initial view
function resetCameraView() {
    controls.reset();
    camera.position.set(0, 50, 100);
    camera.lookAt(0, 0, 0);
}

// Handle mouse move for hover effects
function onMouseMove(event) {
    // Calculate mouse position in normalized device coordinates
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = - (event.clientY / window.innerHeight) * 2 + 1;

    // Update the picking ray with the camera and mouse position
    raycaster.setFromCamera(mouse, camera);

    // Calculate objects intersecting the picking ray
    const intersects = raycaster.intersectObjects(ship.children, true);

    // Restore previous material if needed
    if (highlightedObject) {
        if (highlightedObject.originalMaterial) {
            highlightedObject.material = highlightedObject.originalMaterial;
        }
        highlightedObject = null;
    }

    // Highlight hovered object
    if (intersects.length > 0) {
        const object = intersects[0].object;
        if (object.material) {
            // Store original material
            object.originalMaterial = object.material;
            
            // Create highlight material
            const highlightMaterial = new THREE.MeshPhongMaterial({
                color: 0xffff00, // Yellow highlight
                emissive: 0x888800,
                shininess: 90,
                transparent: true,
                opacity: object.material.opacity !== undefined ? object.material.opacity : 1.0
            });
            
            // Apply highlight material
            object.material = highlightMaterial;
            highlightedObject = object;
// Handle touch start for mobile interaction
function onTouchStart(event) {
    // Prevent default to prevent scrolling/zooming
    event.preventDefault();
    
    // If we're on mobile and the menu is open, don't process touch events for the scene
    if (window.innerWidth <= 1024 && document.body.classList.contains('menu-open')) {
        return;
    }
    
    // Get the first touch
    const touch = event.touches[0];
    
    // Create a new mouse event to simulate a click
    const mouseEvent = new MouseEvent('mousedown', {
        view: window,
        bubbles: true,
        cancelable: true,
        screenX: touch.screenX,
        screenY: touch.screenY,
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    
    // Dispatch the event
    document.dispatchEvent(mouseEvent);
    
    // Store touch position for move/end events
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
    this.touchStartTime = new Date().getTime();
}

// Handle touch move for mobile interaction
function onTouchMove(event) {
    // Prevent default to prevent scrolling/zooming
    event.preventDefault();
    
    // If we're on mobile and the menu is open, don't process touch events for the scene
    if (window.innerWidth <= 1024 && document.body.classList.contains('menu-open')) {
        return;
    }
    
    // Get the first touch
    const touch = event.touches[0];
    
    // Create a new mouse event to simulate mouse move
    const mouseEvent = new MouseEvent('mousemove', {
        view: window,
        bubbles: true,
        cancelable: true,
        screenX: touch.screenX,
        screenY: touch.screenY,
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    
    // Dispatch the event
    document.dispatchEvent(mouseEvent);
}

// Handle touch end for mobile interaction
function onTouchEnd(event) {
    // If we're on mobile and the menu is open, don't process touch events for the scene
    if (window.innerWidth <= 1024 && document.body.classList.contains('menu-open')) {
        return;
    switch(event.key) {
        case 'r':
        case 'R':
            resetView();
            break;
        case 't':
        case 'T':
            topView();
            break;
        case 's':
        case 'S':
            sideView();
            break;
        case 'f':
        case 'F':
            frontView();
            break;
        case 'h':
        case 'H':
            toggleCargoHolds();
            break;
    }
}

// Toggle cargo hold visibility
function toggleCargoHolds() {
    cargoHolds.forEach(hold => {
        hold.visible = !hold.visible;
    });
}

// Mobile menu functionality
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const mainContent = document.getElementById('main-content');
    
    function toggleMenu() {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    }
    
    // Toggle menu when clicking the hamburger button
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMenu();
        });
    }
    
    // Close menu when clicking the overlay
    if (overlay) {
        overlay.addEventListener('click', toggleMenu);
    }
    
    // Close menu when clicking on a navigation link
    const navLinks = document.querySelectorAll('#sidebar nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 1024) { // Only close on mobile
                toggleMenu();
            }
        });
    });
    
    // Handle window resize
    function handleResize() {
        if (window.innerWidth > 1024) {
            // On desktop, ensure menu is open and overlay is hidden
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    }
    
    // Add event listener for window resize
    window.addEventListener('resize', handleResize);
    
    // Initialize the correct state
    handleResize();
}

// Initialize the application when the page loads
window.onload = function() {
    init();
    initMobileMenu();
    
    // Add touch event listeners for better mobile interaction
    const sceneContainer = document.getElementById('scene-container');
    if (sceneContainer) {
        // Prevent default touch behavior to avoid scrolling/zooming
        sceneContainer.addEventListener('touchmove', function(e) {
            if (e.target === sceneContainer) {
                e.preventDefault();
            }
        }, { passive: false });
        
        // Add double-tap to reset view
        let lastTap = 0;
        sceneContainer.addEventListener('touchend', function(e) {
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTap;
            if (tapLength < 300 && tapLength > 0) {
                // Double tap detected - reset view
                resetView();
                e.preventDefault();
            }
            lastTap = currentTime;
        });
    }
};