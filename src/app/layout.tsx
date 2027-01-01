import type { Metadata, Viewport } from 'next'
import { ThemeScript } from '@/components/ThemeSwitcher/ThemeScript'
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher'
import { profile } from '@/lib/profile/profile'
import './globals.css'

const { name, role, url } = profile
const title = `${name}, ${role}`
const description = `${name} is a ${role} who builds fast, accessible websites that non-technical teams can manage themselves.`

export const metadata: Metadata = {
    metadataBase: new URL(url),
    title: { default: title, template: `%s | ${name}` },
    description,
    openGraph: {
        title,
        description,
        url: '/',
        siteName: name,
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
