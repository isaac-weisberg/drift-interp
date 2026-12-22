import { GenericButton } from './GenericButton'
import './SliderValueElement.css'


export interface SliderValueParams {
    label: string
    minVal: number
    maxVal: number
    getVal: () => number
    setVal: (v: number) => void
    format: SliderValueFormatting
}

type SliderValueFormatting = 'int' | 'f0x2'
const formatters: { [key in SliderValueFormatting]: (num: number) => string } = {
    'int': formatInt,
    'f0x2': formatFloat
}

interface SliderValueView {
    root: HTMLDivElement
    textLabel: HTMLDivElement
    rangeElement: HTMLInputElement
}

function formatInt(num: number): string {
    return num.toFixed()
}

function formatFloat(num: number): string {
    return (Math.round(num * 100) / 100).toFixed(2)
}

function createView(params: SliderValueParams): SliderValueView {
    const div = (params: { className: string }) => {
        const div = document.createElement('div')
        div.className = params.className
        return div
    }

    const root = div({className: 'sliderValueRoot'})

    
    const sliderValueUpperContainer = div({className:'sliderValueUpperContainer'})
    root.appendChild(sliderValueUpperContainer)

    const textLabel = div({className: 'sliderValueTextLabel'})
    textLabel.textContent = params.label 
    sliderValueUpperContainer.appendChild(textLabel)

    const formatter = formatters[params.format]


    const valueLabel = div({className: 'sliderValueValueLabel'})
    updateLabel()
    sliderValueUpperContainer.appendChild(valueLabel)

    const sliderValueInnerContainer = div({className:'sliderValueInnerContainer'})
    root.appendChild(sliderValueInnerContainer)

    function updateLabel() {
        valueLabel.textContent = formatter(params.getVal())
    }
    
    const rangeElement = document.createElement('input')
    rangeElement.type = 'range'
    rangeElement.min = params.minVal as unknown as string
    rangeElement.max = params.maxVal as unknown as string
    updateInput()
    sliderValueInnerContainer.appendChild(rangeElement)

    function updateInput() {
        rangeElement.value = params.getVal() as unknown as string
    }

    rangeElement.oninput = () => {
        params.setVal(Number(rangeElement.value))
        updateLabel()
    }

    const minButton = new GenericButton('Min')
    sliderValueInnerContainer.appendChild(minButton.root)
    minButton.onClick = () => {
        params.setVal(params.minVal)
        updateInput()
        updateLabel()
    }
    const maxButton = new GenericButton('Max')
    sliderValueInnerContainer.appendChild(maxButton.root)
    maxButton.onClick = () => {
        params.setVal(params.maxVal)
        updateInput()
        updateLabel()
    }
    const zeroButton = new GenericButton('Zero')
    sliderValueInnerContainer.appendChild(zeroButton.root)
    zeroButton.onClick = () => {
        params.setVal(0)
        updateInput()
        updateLabel()
    }


    return {
        root,
        textLabel,
        rangeElement,
    }
}

export class SliderValue {
    readonly params: SliderValueParams

    readonly view: SliderValueView
     

    constructor(params: SliderValueParams) {
        this.params = params

        this.view = createView(params)
    }
}