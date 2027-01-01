/** ThemeScript inlines this as text, so it can only use browser globals. */
export function applySavedTheme() {
    try {
        const theme = localStorage.getItem('theme')
        if (theme === 'light' || theme === 'dark')
            document.documentElement.dataset.theme = theme
    } catch {}
}
