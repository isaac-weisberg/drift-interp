import './style.css'
import carTopDownImagePath from './assets/996topdown-transparent.png'
import { loadImageBitmap } from './loadImageBitmap'

const carTopDownImageBitmap = await loadImageBitmap(carTopDownImagePath)

const canvas = document.getElementById('c') as HTMLCanvasElement

const canvasContext = canvas.getContext('2d')!

let pos = [20, 20]
let angle = -Math.PI / 4 
const carAspectRatio = 398 / 189
const carSize = {w: 10, l: 10 * carAspectRatio }

function render(timestamp: number) {
    canvasContext.resetTransform()
    canvasContext.fillStyle = '#eeeeee'
    canvasContext.fillRect(0, 0, canvas.width, canvas.height)

    canvasContext.translate(pos[0], pos[1])
    canvasContext.rotate(-angle)
    canvasContext.fillStyle = 'red'
    canvasContext.drawImage(carTopDownImageBitmap, -carSize.l * 0.5, -carSize.w * 0.5, carSize.l, carSize.w)

    requestAnimationFrame(render)
}

requestAnimationFrame(render)
