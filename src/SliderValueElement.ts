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
    valueLabel: HTMLDivElement
    minButton: GenericButton
    maxButton: GenericButton
    zeroButton: GenericButton
    formatter: (val: number) => string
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

    const root = div({ className: 'sliderValueRoot' })

    const sliderValueUpperContainer = div({ className: 'sliderValueUpperContainer' })
    root.appendChild(sliderValueUpperContainer)

    const textLabel = div({ className: 'sliderValueTextLabel' })
    textLabel.textContent = params.label
    sliderValueUpperContainer.appendChild(textLabel)

    const formatter = formatters[params.format]

    const valueLabel = div({ className: 'sliderValueValueLabel' })
    sliderValueUpperContainer.appendChild(valueLabel)

    const sliderValueInnerContainer = div({ className: 'sliderValueInnerContainer' })
    root.appendChild(sliderValueInnerContainer)

    const rangeElement = document.createElement('input')
    rangeElement.type = 'range'
    rangeElement.min = params.minVal as unknown as string
    rangeElement.max = params.maxVal as unknown as string
    sliderValueInnerContainer.appendChild(rangeElement)

    const minButton = new GenericButton('Min')
    sliderValueInnerContainer.appendChild(minButton.root)

    const maxButton = new GenericButton('Max')
    sliderValueInnerContainer.appendChild(maxButton.root)

    const zeroButton = new GenericButton('Zero')
    sliderValueInnerContainer.appendChild(zeroButton.root)

    return {
        root,
        textLabel,
        rangeElement,
        valueLabel,
        minButton,
        maxButton,
        zeroButton,
        formatter,
    }
}

export class SliderValue {
    readonly params: SliderValueParams
    readonly view: SliderValueView

    constructor(params: SliderValueParams) {
        this.params = params

        this.view = createView(params)

        this.view.rangeElement.oninput = () => {
            params.setVal(Number(this.view.rangeElement.value))
            this.updateLabel()
        }
        this.view.minButton.onClick = () => {
            params.setVal(params.minVal)
            this.updateInput()
            this.updateLabel()
        }
        this.view.maxButton.onClick = () => {
            params.setVal(params.maxVal)
            this.updateInput()
            this.updateLabel()
        }
        this.view.zeroButton.onClick = () => {
            params.setVal(0)
            this.updateInput()
            this.updateLabel()
        }

        this.updateInput()
        this.updateLabel()
    }

    updateLabel() {
        this.view.valueLabel.textContent = this.view.formatter(this.params.getVal())
    }

    updateInput() {
        this.view.rangeElement.value = this.params.getVal() as unknown as string
    }

    refresh() {
        this.updateInput()
        this.updateLabel()
    }
}