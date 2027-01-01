const STIFFNESS = 30
const DAMPING = 3.5
const BOUNCE = 0.7

export type Axis = { position: number; velocity: number }

/** Moves one axis towards 0, bouncing off min and max. */
export function step(
    { position, velocity }: Axis,
    seconds: number,
    min: number,
    max: number,
): Axis {
    const v = velocity + (-STIFFNESS * position - DAMPING * velocity) * seconds
    const p = position + v * seconds

    if (p < min) return { position: min, velocity: Math.abs(v) * BOUNCE }
    if (p > max) return { position: max, velocity: -Math.abs(v) * BOUNCE }
    return { position: p, velocity: v }
}

export const isSettled = ({ position, velocity }: Axis) =>
    Math.abs(position) < 0.5 && Math.abs(velocity) < 5
