import type { Metadata } from 'next'
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher'
import './globals.css'

const title = 'Jack Kemmish, Senior Web Developer'
const description =
    'Jack Kemmish is a Senior Web Developer who builds fast, accessible websites that non-technical teams can manage themselves.'

export const metadata: Metadata = {
    metadataBase: new URL('https://jackkemmish.co.uk'),
    title,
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

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en-GB" suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`,
                    }}
                />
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
