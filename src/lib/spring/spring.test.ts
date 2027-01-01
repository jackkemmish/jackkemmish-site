import assert from 'node:assert/strict'
import test from 'node:test'
import { isSettled, step } from './spring'

test('a throw stays in bounds and settles within five seconds at any frame rate', () => {
    for (const fps of [10, 30, 60, 120]) {
        for (const velocity of [-150000, -500, 0, 500, 150000]) {
            let axis = { position: 200, velocity }
            for (let frame = 0; frame < fps * 5; frame++) {
                axis = step(axis, 1 / fps, -900, 300)
                assert.ok(axis.position >= -900 && axis.position <= 300)
            }
            assert.ok(isSettled(axis), `${velocity}px/s at ${fps}fps`)
        }
    }
})
