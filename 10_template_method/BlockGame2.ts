import { BlockTemplate } from "./BlockTemplate.ts";

export class BlockGame2 extends BlockTemplate {

    getTitle(): string {
        return "BLOCK GAME"
    }
    getEndTitle(): string {
        return "Finish Block Game";
    }
    getWidth(): number {
        return 20;
    }
    getHeight(): number {
        return 20
    }
    getCharacter(): string {
        return "X"
    }
}
