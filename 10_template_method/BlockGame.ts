import { BlockTemplate } from "./BlockTemplate.ts";

export class BlockGame extends BlockTemplate {
    getTitle(): string {
        return "BLOCK GAME"
    }
    getEndTitle(): string {
        return "Finish Block Game";
    }
    getWidth(): number {
        return 10;
    }
    getHeight(): number {
        return 10
    }
    getCharacter(): string {
        return "O"
    }
}
