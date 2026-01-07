import { Animal } from "./animal.js";



export class Dog extends Animal{

    constructor(name){
        super(name)
    }

    speak(){
        return "Woof!"
    }
}




