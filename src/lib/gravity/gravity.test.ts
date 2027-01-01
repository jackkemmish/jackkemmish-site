import assert from 'node:assert/strict'
import test from 'node:test'
import { fall, roll } from './gravity'

test('a throw stays in bounds and comes to rest on the floor at any frame rate', () => {
    for (const fps of [10, 30, 60, 120]) {
        for (const velocity of [-150000, -500, 0, 500, 150000]) {
            let x = { position: 0, velocity }
            let y = { position: 0, velocity }
            for (let frame = 0; frame < fps * 10; frame++) {
                x = roll(x, 1 / fps, -900, 300)
                y = fall(y, 1 / fps, -400, 300)
                assert.ok(x.position >= -900 && x.position <= 300)
                assert.ok(y.position >= -400 && y.position <= 300)
            }
            const label = `${velocity}px/s at ${fps}fps`
            assert.equal(x.velocity, 0, label)
            assert.deepEqual(y, { position: 300, velocity: 0 }, label)
        }
    }
})
