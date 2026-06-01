import { BlockTemplate } from "./BlockTemplate.ts";

export class BlockGame3 extends BlockTemplate {
    getTitle(): string {
        return "BLOCK GAME"
    }
    getEndTitle(): string {
        return "Finish Block Game";
    }
    getWidth(): number {
        return 30;
    }
    getHeight(): number {
        return 30
    }
    getCharacter(): string {
        return "M"
    }
}
