import carTopDownImagePath from './assets/996topdown-transparent.png'
import { loadImageBitmap } from './loadImageBitmap'
import * as sim from './sim'

const carTopDownImageBitmap = await loadImageBitmap(carTopDownImagePath)

const canvas = document.getElementById('c') as HTMLCanvasElement

const canvasResizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
        if (entry.target === canvas) {
            canvas.width = entry.devicePixelContentBoxSize[0].inlineSize
            canvas.height = entry.devicePixelContentBoxSize[0].blockSize

            render(document.timeline.currentTime as number)
        }
    }
})
canvasResizeObserver.observe(canvas)

const canvasContext = canvas.getContext('2d')!

function render(timestamp: number) {
    sim.updateSimulation(timestamp)

    canvasContext.resetTransform()
    canvasContext.fillStyle = '#eeeeee'
    canvasContext.fillRect(0, 0, canvas.width, canvas.height)

    canvasContext.translate(sim.sim.pos[0], sim.sim.pos[1])
    canvasContext.rotate(sim.sim.angle)
    canvasContext.fillStyle = 'red'
    canvasContext.drawImage(carTopDownImageBitmap, -sim.carSize.l * 0.5, -sim.carSize.w * 0.5, sim.carSize.l, sim.carSize.w)

    requestAnimationFrame(render)
}

requestAnimationFrame(render)