'use client'

import { type PointerEvent, useRef } from 'react'
import { type Axis, isSettled, step } from '@/lib/spring/spring'
import styles from './Horizon.module.css'

const home = (): Axis => ({ position: 0, velocity: 0 })

export function Horizon() {
    const body = useRef({
        x: home(),
        y: home(),
        movedAt: 0,
        frame: 0,
        clientX: 0,
        clientY: 0,
    })

    function draw(dot: HTMLElement) {
        const { x, y } = body.current
        dot.style.translate = `${x.position}px ${y.position}px`
    }

    function grab(event: PointerEvent<HTMLElement>) {
        if (!event.isPrimary || event.button !== 0) return
        cancelAnimationFrame(body.current.frame)
        body.current.x.velocity = 0
        body.current.y.velocity = 0
        body.current.movedAt = event.timeStamp
        body.current.clientX = event.clientX
        body.current.clientY = event.clientY
        event.currentTarget.setPointerCapture(event.pointerId)
    }

    function drag(event: PointerEvent<HTMLElement>) {
        const dot = event.currentTarget
        if (!dot.hasPointerCapture(event.pointerId)) return
        const { x, y, movedAt, clientX, clientY } = body.current
        const seconds = Math.max(event.timeStamp - movedAt, 1) / 1000

        for (const [axis, moved] of [
            [x, event.clientX - clientX],
            [y, event.clientY - clientY],
        ] as const) {
            axis.position += moved
            axis.velocity = (axis.velocity + moved / seconds) / 2
        }
        body.current.movedAt = event.timeStamp
        body.current.clientX = event.clientX
        body.current.clientY = event.clientY
        draw(dot)
    }

    function release(event: PointerEvent<HTMLElement>) {
        const dot = event.currentTarget
        const state = body.current

        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            state.x = home()
            state.y = home()
            draw(dot)
            return
        }

        if (event.timeStamp - state.movedAt > 100) {
            state.x.velocity = 0
            state.y.velocity = 0
        }

        const box = dot.getBoundingClientRect()
        const left = state.x.position - box.left
        const top = state.y.position - box.top
        const right = left + document.documentElement.clientWidth - box.width
        const bottom = top + window.innerHeight - box.height
        let last = performance.now()

        function animate(now: number) {
            const seconds = Math.min(Math.max(now - last, 0) / 1000, 1 / 10)
            last = now
            state.x = step(state.x, seconds, left, right)
            state.y = step(state.y, seconds, top, bottom)

            if (isSettled(state.x) && isSettled(state.y)) {
                state.x = home()
                state.y = home()
            } else {
                state.frame = requestAnimationFrame(animate)
            }
            draw(dot)
        }
        state.frame = requestAnimationFrame(animate)
    }

    return (
        <div className={styles.horizon} aria-hidden="true">
            <span
                className={styles.dot}
                onPointerDown={grab}
                onPointerMove={drag}
                onLostPointerCapture={release}
            >
                <svg viewBox="0 0 24 24">
                    <circle cx="9" cy="6" r="1.75" />
                    <circle cx="15" cy="6" r="1.75" />
                    <circle cx="9" cy="12" r="1.75" />
                    <circle cx="15" cy="12" r="1.75" />
                    <circle cx="9" cy="18" r="1.75" />
                    <circle cx="15" cy="18" r="1.75" />
                </svg>
            </span>
        </div>
    )
}
