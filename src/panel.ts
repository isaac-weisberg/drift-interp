import { SliderValue } from "./SliderValueElement"
import {sim} from './sim'

const parent = document.getElementById('panel') as HTMLDivElement

let angleDegrees = sim.angle / Math.PI * 180

const directAngleSlider = new SliderValue({
    label: 'Direct Angle Value',
    minVal: 0,
    maxVal: 360,
    getVal: () => angleDegrees,
    setVal: (newValue) => {
        angleDegrees = newValue
        sim.angle = newValue * Math.PI / 180
    },
    format: 'int'
})

parent.appendChild(directAngleSlider.view.root)