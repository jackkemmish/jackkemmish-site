import type { Axis } from '@/lib/spring/spring'

const GRAVITY = 2500
const FRICTION = 1.2
const BOUNCE = 0.55

/** Drops towards the floor, coming to rest once a bounce is too small to see. */
export function fall(
    { position, velocity }: Axis,
    seconds: number,
    ceiling: number,
    floor: number,
): Axis {
    const pull = GRAVITY * seconds
    const v = velocity + pull
    const p = position + v * seconds

    if (p < ceiling)
        return { position: ceiling, velocity: Math.abs(v) * BOUNCE }
    if (p < floor) return { position: p, velocity: v }

    const rebound = Math.abs(v) * BOUNCE
    return { position: floor, velocity: rebound > pull * 2 ? -rebound : 0 }
}

/** Rolls along the floor, slowing down and bouncing off min and max. */
export function roll(
    { position, velocity }: Axis,
    seconds: number,
    min: number,
    max: number,
): Axis {
    const slowed = velocity * Math.exp(-FRICTION * seconds)
    const v = Math.abs(slowed) < 5 ? 0 : slowed
    const p = position + v * seconds

    if (p < min) return { position: min, velocity: Math.abs(v) * BOUNCE }
    if (p > max) return { position: max, velocity: -Math.abs(v) * BOUNCE }
    return { position: p, velocity: v }
}
