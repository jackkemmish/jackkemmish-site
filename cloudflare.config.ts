import { bindings, defineConfig, defineWorker } from 'cf/config'

export default defineConfig({
    worker: defineWorker({
        name: 'jackkemmish-site',
        entrypoint: 'vinext/server/fetch-handler',
        compatibilityDate: '2026-12-17',
        domains: ['jackkemmish.co.uk', 'www.jackkemmish.co.uk'],
        assets: {
            htmlHandling: 'none',
            notFoundHandling: 'none',
            runWorkerFirst: ['/*', '!/_next/static/*', '!/*/_next/static/*'],
        },
        env: {
            ASSETS: bindings.assets(),
        },
    }),
})
