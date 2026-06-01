import { type Animal } from './Animal.ts'
import { AquaticAnimal } from './AquaticAnimal.ts'

export class Shark extends AquaticAnimal {
    getName(): string {
        return "Shark"
    }
    isAquatic(): boolean {
        return true
    }
    isTerrestrial(): boolean {
        return false
    }
}