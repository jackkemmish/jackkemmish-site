import type { Metadata } from 'next'
import { Horizon } from '@/components/Horizon/Horizon'
import { OfflineCopy } from '@/components/OfflineCopy/OfflineCopy'
import { ReaderScript } from '@/components/ReaderView/ReaderScript'
import { ReaderView } from '@/components/ReaderView/ReaderView'
import { files, schema } from '@/lib/profile/files'
import { profile } from '@/lib/profile/profile'

export const metadata: Metadata = {
    alternates: { canonical: '/', types: { 'text/markdown': '/index.md' } },
}

const fileText = files.map(({ name, body }) => ({ name, body }))

export default function Home() {
    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />
            <OfflineCopy />
            <h1>{profile.name}</h1>
            <Horizon />
            <ReaderView files={fileText}>
                <p className="role">{profile.role}</p>
                <p>{profile.intro}</p>
                <ul>
                    {profile.links.map(({ label, href }) => (
                        <li key={label}>
                            <a href={href} target="_blank" rel="me noopener">
                                {label}{' '}
                                <span className="visually-hidden">
                                    (opens in a new tab)
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </ReaderView>
            <ReaderScript />
        </main>
    )
}
