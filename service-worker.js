const CACHE_NAME = 'tamil-vistas-v1';

// List of files to cache for offline use
const assetsToCache = [
    '/',
    '/index.html',
    '/manifest.json',
    '/mix.png',
    '/temple.png',
    '/hills.png',
    '/beaches.png',
    '/heritage.png',
    '/nature.png',
    '/tripplanner.png', 
    '/back.mp4',
    // Add other HTML pages here:
    '/temples.html',
    '/hills.html',
    '/beaches.html',
    '/heritage.html',
    '/nature.html',
    '/tripplanner.html'
];

// 1. Install Event - Caches the initial assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('Caching essential assets');
            return cache.addAll(assetsToCache);
        })
    );
    self.skipWaiting();
});

// 2. Activate Event - Cleans up old caches if you update the version name
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        console.log('Clearing old cache');
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// 3. Fetch Event - Serves files from cache first, then network
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            // Return cached file if found
            if (cachedResponse) {
                return cachedResponse;
            }
            // Otherwise try fetching from the network
            return fetch(event.request).catch(() => {
                // Optional: Return a fallback offline page if network fails
                console.log('Network request failed and no cache available');
            });
        })
    );
});\