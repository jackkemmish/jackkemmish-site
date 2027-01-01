import { applyReader } from './applyReader'

/** Picks the view before the first paint. It measures the human view, so it has to follow it. */
export const ReaderScript = () => (
    <script dangerouslySetInnerHTML={{ __html: `(${applyReader})()` }} />
)
