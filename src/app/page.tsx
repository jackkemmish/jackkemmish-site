import type { Metadata } from 'next'
import { Horizon } from '@/components/Horizon/Horizon'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
    return (
        <main>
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
                        <a
                            href="https://www.linkedin.com/in/jack-kemmish-429592107"
                            rel="me"
                        >
                            LinkedIn
                        </a>
                    </li>
                    <li>
                        <a href="https://github.com/jackkemmish" rel="me">
                            GitHub
                        </a>
                    </li>
                </ul>
            </div>
        </main>
    )
}
