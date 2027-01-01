/** ReaderScript inlines this as text, so it can only use browser globals. */
export function applyReader() {
    const root = document.documentElement
    delete root.dataset.view
    root.style.removeProperty('--details')
    if (new URLSearchParams(location.search).get('view') !== 'machine') return

    // The human view's height keeps the line in place when the machine view is taller.
    const human = document.querySelector<HTMLElement>('[data-reader="human"]')
    root.style.setProperty('--details', `${human?.offsetHeight}px`)
    root.dataset.view = 'machine'
}
