import test from "node:test"
import assert from "node:assert/strict"
import { Zoo } from "./server/zoo.js"
import { Dog } from "./server/dog.js"
import { Cat } from "./server/cat.js"
import console from "node:console"





const zoo = new Zoo()

const dog = new Dog("Dogi")
const cat = new Cat("mithi")


dog.eat(150)

zoo.addAnimal(dog)
zoo.addAnimal(cat)



test("test function Animal eat", () => { assert.equal(dog.getEnergy(), 100) })
test("test function speak in Dog", () => { assert.equal(dog.speak(),"Woof!")})
test("test function speak in cat", () => { assert.equal(cat.speak(),"Meow!")})


test("test function addAnimal", () => { assert.throws(()=> zoo.addAnimal("sdg"))})


test("test function speak in cat", () => { assert.deepEqual(zoo.makeAllSpeak(), ["Woof!", "Meow!"])})
