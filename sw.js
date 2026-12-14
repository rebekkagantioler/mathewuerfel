const CACHE_NAME = 'zahlen-abenteuer-v65';
const CORE_ASSETS = [
  './', './index.html', './app.js', './collection.js', './duel.js', './story-pool.js', './stories.js', './exercise-difficulty.js', './cashier.js', './tiles.js', './double-dice.js', './double-practice.js', './pet-room.js', './number-pad.js', './number-links.js', './updates.js',
  './assets/accessories/cat-crown.png',
  './assets/pet-room/bedroom.jpg', './assets/pet-room/bathroom.jpg', './assets/pet-room/dining-room.jpg', './assets/pet-room/food.png', './assets/pet-room/animals.png', './assets/pet-room/animals-tired.png', './assets/pet-room/animals-asleep.png',
  './assets/money/1.jpg', './assets/money/2.jpg', './assets/money/5.jpg', './assets/money/10.jpg', './assets/money/20.jpg', './assets/money/50.jpg',
  './assets/money/100.jpg', './assets/money/200.jpg', './assets/money/500.jpg', './assets/money/1000.jpg', './assets/money/2000.jpg', './assets/money/5000.jpg',
  './assets/figures/cat.png', './assets/figures/rabbit.png', './assets/figures/dog.png', './assets/figures/fox.png', './assets/figures/fairy.png', './assets/figures/mermaid.png',
  './supabase-config.js', './styles.css', './manifest.json',
  './assets/themes/mint-v1.jpg', './assets/themes/sunset-v1.jpg', './assets/themes/ocean-v1.jpg', './assets/themes/forest-v1.jpg', './assets/themes/peach-v1.jpg', './assets/themes/night-v1.jpg', './assets/themes/ice-v1.jpg', './assets/themes/candy-v1.jpg', './assets/themes/aurora-v1.jpg',
  './icons/icon-192.png', './icons/icon-512.png', './apple-touch-icon.png',
];
function supportsManualUpdates(worker){
  if(!worker)return Promise.resolve(true);
  return new Promise(resolve=>{
    const channel=new MessageChannel();
    const finish=value=>{clearTimeout(timer);channel.port1.close();resolve(value)};
    const timer=setTimeout(()=>finish(false),1200);
    channel.port1.onmessage=event=>finish(event.data?.manualUpdates===true);
    worker.postMessage({type:'SUPPORTS_MANUAL_UPDATES'},[channel.port2]);
  });
}
self.addEventListener('install',event=>{
  // A complete new cache is installed before the update is offered.
  // Existing windows keep their running version until the app can safely apply the update.
  event.waitUntil((async()=>{
    const manual=await supportsManualUpdates(self.registration.active);
    const cache=await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS.map(url=>new Request(url,{cache:'reload'})));
    // Bootstrap older installations that do not yet have an update button.
    // Their current page stays open; the new interface is loaded on the next launch.
    if(!manual)await self.skipWaiting();
  })());
});
self.addEventListener('message',event=>{
  if(event.data?.type==='SUPPORTS_MANUAL_UPDATES')event.ports[0]?.postMessage({manualUpdates:true});
  if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('zahlen-abenteuer-')&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  event.respondWith(caches.open(CACHE_NAME).then(async cache=>{
    const cached=await cache.match(event.request,{ignoreSearch:true});
    if(cached)return cached;
    return fetch(event.request);
  }));
});
