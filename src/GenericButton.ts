import './GenericButton.css'

export class GenericButton {
    readonly root: HTMLButtonElement
    onClick: () => void

    constructor(label: string) {
        this.onClick = () => {}

        const button = document.createElement('button')
        this.root = button
        button.innerText = label
        button.className = 'genericButton'
        button.onclick = () => {
            this.onClick()
        }
    }
}