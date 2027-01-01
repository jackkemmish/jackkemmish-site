'use client'

import {
    type ReactNode,
    useLayoutEffect,
    useState,
    useSyncExternalStore,
} from 'react'
import { HumanIcon, MachineIcon } from '@/components/Switcher/icons'
import { Switcher } from '@/components/Switcher/Switcher'
import { applyReader } from './applyReader'
import styles from './ReaderView.module.css'

const readers = [
    { value: 'human', label: 'Human', Icon: HumanIcon },
    { value: 'machine', label: 'Machine', Icon: MachineIcon },
]

const currentReader = () =>
    new URLSearchParams(location.search).get('view') === 'machine'
        ? 'machine'
        : 'human'

function showReader() {
    applyReader()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document
        .querySelector(`[data-reader="${currentReader()}"]`)
        ?.animate({ opacity: [0, 1] }, 300)
}

function subscribe(onChange: () => void) {
    const update = () => {
        showReader()
        onChange()
    }
    addEventListener('popstate', update)
    addEventListener('readerchange', update)
    return () => {
        removeEventListener('popstate', update)
        removeEventListener('readerchange', update)
    }
}

function chooseReader(next: string) {
    history.pushState(null, '', next === 'machine' ? '?view=machine' : '/')
    dispatchEvent(new Event('readerchange'))
}

export function ReaderView({
    files,
    children,
}: {
    files: { name: string; body: string }[]
    children: ReactNode
}) {
    const reader = useSyncExternalStore(subscribe, currentReader, () => 'human')
    const [fileName, setFileName] = useState(files[0].name)
    const [status, setStatus] = useState('')
    const file = files.find(({ name }) => name === fileName)!

    // React's development remount clears attributes set on <html> by ReaderScript.
    useLayoutEffect(applyReader, [])

    function chooseFile(next: string) {
        setFileName(next)
        setStatus('')
    }

    function copy() {
        navigator.clipboard.writeText(file.body).then(
            () => setStatus('Copied'),
            () => setStatus('Could not copy'),
        )
    }

    return (
        <>
            <div className={styles.readers}>
                <Switcher
                    legend="View as"
                    name="reader"
                    options={readers}
                    value={reader}
                    onChange={chooseReader}
                />
            </div>
            <div className="details" data-reader="human">
                {children}
            </div>
            <div className={`details ${styles.machine}`} data-reader="machine">
                <div className={styles.toolbar}>
                    <Switcher
                        legend="File"
                        name="file"
                        options={files.map(({ name }) => ({
                            value: name,
                            label: name,
                        }))}
                        value={fileName}
                        onChange={chooseFile}
                    />
                    <button
                        type="button"
                        className={styles.copy}
                        onClick={copy}
                    >
                        Copy
                    </button>
                    <span role="status">{status}</span>
                </div>
                <pre className={styles.file}>{file.body}</pre>
            </div>
        </>
    )
}
