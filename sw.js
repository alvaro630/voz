// Solo existe para que el móvil deje instalar la página como icono. No guarda nada ni cambia lo que se carga.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
