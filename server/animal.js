export class Animal{

    #energy

    constructor(name){
        this.name = name,
        this.#energy = 100
    }

    getEnergy(){
        return this.#energy
    }

    eat(amount){
        if(typeof amount === `number` && amount >= 0){
            if(this.#energy + amount <= 100){
                this.#energy += amount
            }
            return true
        }
        throw new Error("amount isn't postive number")
    }

    speak(){
        return `...`
    }

}




