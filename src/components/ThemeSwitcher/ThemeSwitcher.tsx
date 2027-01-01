'use client'

import { useLayoutEffect, useSyncExternalStore } from 'react'
import { DarkIcon, LightIcon, SystemIcon } from '@/components/Switcher/icons'
import { Switcher } from '@/components/Switcher/Switcher'
import { applySavedTheme } from './applySavedTheme'
import styles from './ThemeSwitcher.module.css'

const options = [
    { value: 'system', label: 'System', Icon: SystemIcon },
    { value: 'light', label: 'Light', Icon: LightIcon },
    { value: 'dark', label: 'Dark', Icon: DarkIcon },
]

function applyTheme(theme: string) {
    if (theme === 'system') delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = theme
}

function chooseTheme(theme: string) {
    applyTheme(theme)
    try {
        localStorage.setItem('theme', theme)
    } catch {
        // Storage can be blocked. The choice then lasts until the page reloads.
    }
}

function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange)
    observer.observe(document.documentElement, {
        attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
}

const currentTheme = () => document.documentElement.dataset.theme ?? 'system'

export function ThemeSwitcher() {
    const theme = useSyncExternalStore(subscribe, currentTheme, () => 'system')

    // React's development remount clears attributes set on <html> by the head script.
    useLayoutEffect(applySavedTheme, [])

    return (
        <div className={styles.themes}>
            <Switcher
                legend="Colour theme"
                name="theme"
                options={options}
                value={theme}
                onChange={chooseTheme}
            />
        </div>
    )
}
