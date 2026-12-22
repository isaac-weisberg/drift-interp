
export const carAspectRatio = 398 / 189
export const carSize = { w: 10, l: 10 * carAspectRatio }
const distFromCenterToBackWheels = carSize.l * 0.5 * 0.7
const distFromCenterToFrontWheels = carSize.l * 0.5 * 0.7
const wheelbase = distFromCenterToBackWheels + distFromCenterToBackWheels

export const sim = {
    angle: Math.PI / 4,
    onAngleChanged: () => {},
    pos: [20, 20],
    steeringAngle: 0,
}
export let speed = 0.1

let lastUpdateTimestamp = document.timeline.currentTime as number

export function backWheelsPosition(): number[] {
    const cos = Math.cos(sim.angle)
    const sin = Math.sin(sim.angle)

    const backPos = [
        sim.pos[0] - cos * distFromCenterToBackWheels,
        sim.pos[1] - sin * distFromCenterToBackWheels,
    ]

    return backPos
}

export function frontWheelsPosition(): number[] {
    const cos = Math.cos(sim.angle)
    const sin = Math.sin(sim.angle)

    const backPos = [
        sim.pos[0] + cos * distFromCenterToFrontWheels,
        sim.pos[1] + sin * distFromCenterToFrontWheels,
    ]

    return backPos
}

export function carCenterTrajectoryRadius(): number {
    const backWheelTrajectoryRadiusValue = backWheelTrajectoryRadius()

    const distanceFromBackWheelToCarPos = distFromCenterToBackWheels

    const radiusAtMid = Math.sqrt(
        Math.pow(backWheelTrajectoryRadiusValue, 2)
        + Math.pow(distanceFromBackWheelToCarPos, 2)
    )

    return radiusAtMid
}

export function backWheelTrajectoryRadius(): number {
    // tan(angle) = wheelbase / radius
    // radius * tan(angle) = wheelbase
    // radius = wheelbase/ tan(angle)

    const tan = Math.tan(sim.steeringAngle)
    const radius = wheelbase / tan

    return radius
}


export function normalizeRads(rads: number): number {
    const twoPi = 2 * Math.PI

    if (rads >= 0 && rads < twoPi) {
        return rads
    }

    const iterationsToSubtract = Math.floor(rads / twoPi)
        
    const newVal = rads - twoPi * iterationsToSubtract

    // Clanker says that code above breaks for extra small values 
    // and extra large values that will all cause newVal to become twoPi or a bit bigger
    return newVal >= twoPi || newVal === 0 ? 0 : newVal;
}

function vectorAdd(a: number[], b: number[]): number[] {
    if (a.length != b.length) {
        throw `fuck you can't add vectors of different length`
    }
    const res = Array(a.length)
    for (let i = 0; i < a.length; i++) {
        res[i] = a[i] + b[i]
    }
    return res
}

export function updateSimulation(timestamp: number) {
    const deltaTime = timestamp - lastUpdateTimestamp

    if (sim.steeringAngle == 0) {
        const cos = Math.cos(sim.angle)
        const sin = Math.sin(sim.angle)

        const directionVector = [cos, sin]

        const deltaToApply = directionVector.map(val => val * speed * deltaTime)

        sim.pos = vectorAdd(sim.pos, deltaToApply)
    } else {
        // mid point is tracking a circle - what's its radius?
        const midPointTrackingRadius = carCenterTrajectoryRadius()

        const fullCircleCircumference = 2 * Math.PI * midPointTrackingRadius

        if (fullCircleCircumference == 0) {
            throw 'fuck you fullCircleLength 0'
        }

        const distanceWeTraversed = speed * deltaTime

        const progressInCircumference = distanceWeTraversed / fullCircleCircumference
        const progressInRadians = 2 * Math.PI * progressInCircumference
        
        // and now i'm gonna rotate the middle point by this angle around the centerPoint of the circle we are tracking and blamo

        const turningRight = sim.steeringAngle > 0
        const progressRelativeAngle = turningRight ? progressInRadians : -progressInRadians
        const normalRelativeAngle = turningRight ? Math.PI / 2 : -Math.PI / 2
        const oldPosNormalWorldAngle = sim.angle + normalRelativeAngle
        const oldPositionNormal = [Math.cos(oldPosNormalWorldAngle), Math.sin(oldPosNormalWorldAngle)]
        const vectorFromOldPosToCircleCenter = oldPositionNormal.map(val => val * midPointTrackingRadius)
        const circleCenter = vectorAdd(sim.pos, vectorFromOldPosToCircleCenter)
        const angleToNewPosition = sim.angle - normalRelativeAngle + progressRelativeAngle
        const vectorFromCircleCenterToNewPositionNormalized = [Math.cos(angleToNewPosition), Math.sin(angleToNewPosition)]
        const vectorFromCircleCenterToNewPosition = vectorFromCircleCenterToNewPositionNormalized.map(val => val * midPointTrackingRadius)
        const newPosition = vectorAdd(circleCenter, vectorFromCircleCenterToNewPosition)

        sim.pos = newPosition
        sim.angle = normalizeRads(sim.angle + progressRelativeAngle)
        sim.onAngleChanged()
    }

    lastUpdateTimestamp = timestamp
}