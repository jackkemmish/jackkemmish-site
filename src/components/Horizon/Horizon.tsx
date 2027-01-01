'use client'

import { type PointerEvent, useEffect, useEffectEvent, useRef } from 'react'
import { fall, roll } from '@/lib/gravity/gravity'
import { type Axis, isSettled, step } from '@/lib/spring/spring'
import styles from './Horizon.module.css'

const home = (): Axis => ({ position: 0, velocity: 0 })

export function Horizon({ fallen = false }: { fallen?: boolean }) {
    const dotRef = useRef<HTMLSpanElement>(null)
    const lineRef = useRef<SVGPathElement>(null)
    const body = useRef({
        x: home(),
        y: home(),
        movedAt: 0,
        frame: 0,
        clientX: 0,
        clientY: 0,
        held: false,
    })

    function draw() {
        const { x, y } = body.current
        const dot = dotRef.current!
        const pull = `${x.position}px ${y.position}px`
        dot.style.translate = pull
        if (fallen) return

        dot.parentElement!.style.setProperty('--pull', pull)
        const middle = dot.offsetLeft + dot.offsetWidth / 2 + x.position
        const across = (middle / dot.parentElement!.clientWidth) * 100
        lineRef.current!.setAttribute(
            'd',
            `M0 .5L${across} ${y.position + 0.5}L100 .5`,
        )
    }

    function grab(event: PointerEvent<HTMLElement>) {
        if (!event.isPrimary || event.button !== 0) return
        const state = body.current
        cancelAnimationFrame(state.frame)
        state.held = true
        state.x.velocity = 0
        state.y.velocity = 0
        state.movedAt = event.timeStamp
        state.clientX = event.clientX
        state.clientY = event.clientY
        event.currentTarget.setPointerCapture(event.pointerId)
    }

    function drag(event: PointerEvent<HTMLElement>) {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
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
        draw()
    }

    function release(event: PointerEvent<HTMLElement>) {
        const state = body.current
        state.held = false

        if (event.timeStamp - state.movedAt > 100) {
            state.x.velocity = 0
            state.y.velocity = 0
        }
        move()
    }

    function move() {
        const state = body.current
        const dot = dotRef.current!
        cancelAnimationFrame(state.frame)

        const size = dot.offsetWidth
        const box = dot.getBoundingClientRect()
        const left = state.x.position - (box.left + box.width / 2 - size / 2)
        const top = state.y.position - (box.top + box.height / 2 - size / 2)
        const right = left + document.documentElement.clientWidth - size
        const bottom = top + window.innerHeight - size

        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const x = Math.min(Math.max(state.x.position, left), right)
            state.x = fallen ? { position: x, velocity: 0 } : home()
            state.y = fallen ? { position: bottom, velocity: 0 } : home()
            draw()
            return
        }

        let last = performance.now()

        /** Returns whether the dot is still moving. */
        function moveDot(seconds: number) {
            if (fallen) {
                state.x = roll(state.x, seconds, left, right)
                state.y = fall(state.y, seconds, top, bottom)
                return (
                    state.x.velocity !== 0 ||
                    state.y.velocity !== 0 ||
                    state.y.position < bottom
                )
            }
            state.x = step(state.x, seconds, left, right)
            state.y = step(state.y, seconds, top, bottom)
            if (!isSettled(state.x) || !isSettled(state.y)) return true
            state.x = home()
            state.y = home()
            return false
        }

        function animate(now: number) {
            const seconds = Math.min(Math.max(now - last, 0) / 1000, 1 / 10)
            last = now
            if (moveDot(seconds)) state.frame = requestAnimationFrame(animate)
            draw()
        }
        state.frame = requestAnimationFrame(animate)
    }

    const drop = useEffectEvent(() => {
        if (!body.current.held) move()
    })

    useEffect(() => {
        if (!fallen) return
        const onResize = () => drop()
        const timer = setTimeout(onResize, 600)
        addEventListener('resize', onResize)
        return () => {
            clearTimeout(timer)
            removeEventListener('resize', onResize)
        }
    }, [fallen])

    return (
        <div className={styles.horizon} aria-hidden="true">
            <svg
                className={styles.line}
                viewBox="0 0 100 1"
                preserveAspectRatio="none"
            >
                <path ref={lineRef} d="M0 .5H100" />
            </svg>
            <span
                ref={dotRef}
                className={fallen ? styles.dot : `${styles.dot} ${styles.hint}`}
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
