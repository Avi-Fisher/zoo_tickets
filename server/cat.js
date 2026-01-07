import { Animal } from "./animal.js";



export class Cat extends Animal{

    constructor(name){
        super(name)
    }

    speak(){
        return "Meow!"
    }
}




