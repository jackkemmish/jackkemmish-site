import type { Metadata } from 'next'
import { Horizon } from '@/components/Horizon/Horizon'
import { OfflineCopy } from '@/components/OfflineCopy/OfflineCopy'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const linkedIn = 'https://www.linkedin.com/in/jack-kemmish-429592107'
const gitHub = 'https://github.com/jackkemmish'

const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Jack Kemmish',
    jobTitle: 'Senior Web Developer',
    url: 'https://jackkemmish.co.uk/',
    sameAs: [linkedIn, gitHub],
}

export default function Home() {
    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
            />
            <OfflineCopy />
            <h1>Jack Kemmish</h1>
            <Horizon />
            <div className="details">
                <p className="role">Senior Web Developer</p>
                <p>
                    I build fast, accessible websites that non-technical teams
                    can manage themselves. My full site is on its way.
                </p>
                <ul>
                    <li>
                        <a href={linkedIn} target="_blank" rel="me noopener">
                            LinkedIn{' '}
                            <span className="visually-hidden">
                                (opens in a new tab)
                            </span>
                        </a>
                    </li>
                    <li>
                        <a href={gitHub} target="_blank" rel="me noopener">
                            GitHub{' '}
                            <span className="visually-hidden">
                                (opens in a new tab)
                            </span>
                        </a>
                    </li>
                </ul>
            </div>
        </main>
    )
}
