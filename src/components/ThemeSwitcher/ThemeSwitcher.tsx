'use client'

import { type ChangeEvent, useLayoutEffect, useSyncExternalStore } from 'react'
import { DarkIcon, LightIcon, SystemIcon } from './icons'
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

function chooseTheme(event: ChangeEvent<HTMLInputElement>) {
    const theme = event.target.value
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
    useLayoutEffect(() => {
        try {
            const saved = localStorage.getItem('theme')
            if (saved === 'light' || saved === 'dark') applyTheme(saved)
        } catch {}
    }, [])

    return (
        <fieldset className={styles.switcher}>
            <legend className="visually-hidden">Colour theme</legend>
            {options.map(({ value, label, Icon }) => (
                <label
                    key={value}
                    className={styles.option}
                    data-option={value}
                    title={label}
                >
                    <input
                        type="radio"
                        name="theme"
                        value={value}
                        checked={value === theme}
                        onChange={chooseTheme}
                    />
                    <Icon />
                    <span className="visually-hidden">{label}</span>
                </label>
            ))}
        </fieldset>
    )
}
