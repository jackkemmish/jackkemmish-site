self.addEventListener('fetch', (event) => {
    const { request } = event
    if (request.method !== 'GET') return
    if (new URL(request.url).origin !== location.origin) return

    event.respondWith(
        fetch(request).catch(async () => {
            const saved = await caches.match(
                request.mode === 'navigate' ? '/' : request,
            )
            return saved ?? Response.error()
        }),
    )
})
