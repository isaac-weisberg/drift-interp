import * as sim from './sim'

export function debugDraw(context: CanvasRenderingContext2D) {
    drawBackWheelsPosition(context)
    drawFrontWheelsPosition(context)
}

function drawBackWheelsPosition(context: CanvasRenderingContext2D) {
    const backWheelsPosition = sim.backWheelsPosition()
    context.resetTransform()
    context.translate(backWheelsPosition[0], backWheelsPosition[1])
    context.rotate(sim.sim.angle)
    context.fillStyle = 'red'
    context.fillRect(-1, -2, 2, 4)
}

function drawFrontWheelsPosition(context: CanvasRenderingContext2D) {
    const frontWheelsPosition = sim.frontWheelsPosition()
    context.resetTransform()
    context.translate(frontWheelsPosition[0], frontWheelsPosition[1])
    context.rotate(sim.sim.angle)
    context.fillStyle = 'red'
    context.fillRect(-1, -2, 2, 4)
}