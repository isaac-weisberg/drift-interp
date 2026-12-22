
export const carAspectRatio = 398 / 189
export const carSize = {w: 10, l: 10 * carAspectRatio }

export const sim = {
    angle: Math.PI / 4,
    pos: [20, 20]
}
export let speed = 0.1


let lastUpdateTimestamp = document.timeline.currentTime as number


export function updateSimulation(timestamp: number) {
    const deltaTime = timestamp - lastUpdateTimestamp

    const cos = Math.cos(sim.angle)
    const sin = Math.sin(sim.angle)

    const directionVector = [cos, sin]

    const deltaToApply = directionVector.map(val => val * speed * deltaTime)

    sim.pos[0] += deltaToApply[0]
    sim.pos[1] += deltaToApply[1]

    lastUpdateTimestamp = timestamp
}