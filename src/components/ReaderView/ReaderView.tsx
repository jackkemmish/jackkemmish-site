'use client'

import { type ReactNode, useRef, useState } from 'react'
import { HumanIcon, MachineIcon } from '@/components/Switcher/icons'
import { Switcher } from '@/components/Switcher/Switcher'
import styles from './ReaderView.module.css'

const readers = [
    { value: 'human', label: 'Human', Icon: HumanIcon },
    { value: 'machine', label: 'Machine', Icon: MachineIcon },
]

export function ReaderView({
    files,
    children,
}: {
    files: { name: string; body: string }[]
    children: ReactNode
}) {
    const human = useRef<HTMLDivElement>(null)
    const [reader, setReader] = useState('human')
    const [fileName, setFileName] = useState(files[0].name)
    const [status, setStatus] = useState('')
    const file = files.find(({ name }) => name === fileName)!

    function chooseReader(next: string) {
        // Keeps the line in place when the machine view is taller.
        const main = human.current!.closest('main')!
        if (next === 'machine')
            main.style.setProperty(
                '--details',
                `${human.current!.offsetHeight}px`,
            )
        else main.style.removeProperty('--details')
        setReader(next)
        setStatus('')
    }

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
            <div className={`${styles.readers} ${styles.selectable}`}>
                <Switcher
                    legend="View as"
                    name="reader"
                    options={readers}
                    value={reader}
                    onChange={chooseReader}
                />
            </div>
            <div ref={human} className="details" hidden={reader !== 'human'}>
                {children}
            </div>
            {reader === 'machine' && (
                <div className={`details ${styles.machine}`}>
                    <div className={`${styles.toolbar} ${styles.selectable}`}>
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
            )}
        </>
    )
}
