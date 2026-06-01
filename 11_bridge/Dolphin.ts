import { type Animal } from './Animal.ts'
import { AquaticAnimal } from './AquaticAnimal.ts'

export class Dolphin extends AquaticAnimal {
    getName(): string {
        return "Dolphin"
    }
    isAquatic(): boolean {
        return true
    }
    isTerrestrial(): boolean {
        return false
    }
}