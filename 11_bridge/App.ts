import { type Animal } from "./Animal.ts";
import { AquaticAnimal } from "./AquaticAnimal.ts";
import { Cat } from "./Cat.ts";
import { Dog } from "./Dog.ts";
import { Dolphin } from "./Dolphin.ts";
import { Shark } from "./Shark.ts";
import { TerrestrialAnimal } from "./TerrestrialAnimal.ts";

const animals: Animal[] = [
    new Dog(),
    new Shark(),
    new Cat(),
    new Dolphin(),
]

// Normal Approach
// animals.forEach((item: Animal) => {
//     if (item.isAquatic()) {
//         console.info(`${item.getName()} is a aquatic`)
//     } else if (item.isTerrestrial()) {
//         console.info(`${item.getName()} is a terrestrial`)
//         if(item instanceof Dog) {
//             console.info(`${item.getName()} is a terrestrial and has ${item.getFeet()} feet`)
//         } else {

//         }
//     }
// })


// Bridge Approach
animals.forEach((item: Animal) => {
    if (item instanceof AquaticAnimal) {
        console.info(`${item.getName()} is a aquatic`)
    } else if (item instanceof TerrestrialAnimal) {
        console.info(`${item.getName()} is a terrestrial and has ${item.getFeet()} feet`)

    }
})