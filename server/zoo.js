import { Animal } from "./animal.js"

export class Zoo {

    #animal

    constructor() {
        this.#animal = []
    }

    addAnimal(animal) {

        if (animal instanceof Animal) {
            this.#animal.push(animal)
            console.log("animal add successfully");

            return true
        }
        throw new Error("Instent is not Animal");
    }

    makeAllSpeak() {
        const speakList = []

        this.#animal.forEach((a) => speakList.push(a.speak()))

        return speakList
    }
}



