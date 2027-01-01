import { applySavedTheme } from './applySavedTheme'

/** Blocks the first paint until the saved theme is set, so the page never flashes. */
export const ThemeScript = () => (
    <script dangerouslySetInnerHTML={{ __html: `(${applySavedTheme})()` }} />
)
