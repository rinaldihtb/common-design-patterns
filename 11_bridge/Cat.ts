import { type Animal } from './Animal.ts'
import { TerrestrialAnimal } from './TerrestrialAnimal.ts'

export class Cat extends TerrestrialAnimal {
    getName(): string {
        return "Cat"
    }
    getFeet(): number {
        return 4
    }
}