import { type Animal } from './Animal.ts'
import { TerrestrialAnimal } from './TerrestrialAnimal.ts'

export class Dog extends TerrestrialAnimal {
    getName(): string {
        return "Dog"
    }
    isAquatic(): boolean {
        return false
    }
    isTerrestrial(): boolean {
        return true
    }
    getFeet(): number {
        return 4
    }
}