import type { Metadata, Viewport } from 'next'
import { ThemeScript } from '@/components/ThemeSwitcher/ThemeScript'
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher'
import './globals.css'

const title = 'Jack Kemmish, Senior Web Developer'
const description =
    'Jack Kemmish is a Senior Web Developer who builds fast, accessible websites that non-technical teams can manage themselves.'

export const metadata: Metadata = {
    metadataBase: new URL('https://jackkemmish.co.uk'),
    title: { default: title, template: '%s | Jack Kemmish' },
    description,
    openGraph: {
        title,
        description,
        url: '/',
        siteName: 'Jack Kemmish',
        locale: 'en_GB',
        type: 'website',
    },
    twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#eae6e5' },
        { media: '(prefers-color-scheme: dark)', color: '#1f1e1e' },
    ],
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en-GB" suppressHydrationWarning>
            <head>
                <ThemeScript />
            </head>
            <body>
                <header>
                    <ThemeSwitcher />
                </header>
                {children}
            </body>
        </html>
    )
}
