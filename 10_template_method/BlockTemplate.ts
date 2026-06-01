export abstract class BlockTemplate {
    start(): void {
        for (let i = 0; i < this.getHeight(); i++) {
            let text = ""
            for (let j = 0; j < this.getWidth(); j++) {
                text += this.getCharacter();
            }
            console.info(`${text}\r`);
        }
    }

    abstract getTitle(): string;
    abstract getEndTitle(): string;
    abstract getWidth(): number;
    abstract getHeight(): number;
    abstract getCharacter(): string;
}