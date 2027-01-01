'use client'

import { useEffect } from 'react'

/** Saves the current page and its files, which public/sw.js serves when offline. */
async function saveCopy() {
    await navigator.serviceWorker.register('/sw.js')
    await document.fonts.ready
    const files = new Set([new URL('/', location.href).href])
    for (const { name } of performance.getEntriesByType('resource'))
        if (new URL(name).origin === location.origin) files.add(name)

    const cache = await caches.open('offline')
    await cache.addAll([...files])
    for (const request of await cache.keys())
        if (!files.has(request.url)) await cache.delete(request)
}

export function OfflineCopy() {
    useEffect(() => {
        if (process.env.NODE_ENV !== 'production') return
        if (!('serviceWorker' in navigator)) return
        saveCopy().catch(() => {})
    }, [])

    return null
}
