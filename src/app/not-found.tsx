import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Page not found | Jack Kemmish' }

export default function NotFound() {
    return (
        <main>
            <h1>Page not found</h1>
            <div className="horizon" aria-hidden="true" />
            <div className="details">
                <p>There is no page at this address.</p>
                <p>
                    <Link href="/">Go to the home page</Link>
                </p>
            </div>
        </main>
    )
}
