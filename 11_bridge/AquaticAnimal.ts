import { type Animal } from "./Animal.ts";

export abstract class AquaticAnimal implements Animal {
    getName(): string {
        return "Aquatic"
    }

    isAquatic(): boolean {
        return true
    }

    isTerrestrial(): boolean {
        return false
    }
}