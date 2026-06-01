import { type Animal } from "./Animal.ts";

export abstract class TerrestrialAnimal implements Animal {
    abstract getName(): string

    isAquatic(): boolean {
        return false
    }

    isTerrestrial(): boolean {
        return true
    }

    abstract getFeet() : number
}