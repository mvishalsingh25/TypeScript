interface Chai {
     flavour: string
     price: number
     milk? : boolean
}

const masala : Chai = {
    flavour : "madala",
    price: 30
}

interface Shop {
    readonly id: number
    name : string
}

const s : Shop = { id: 1,name:"chai code caffe"}
//s.id = 2

interface DiscountCalculator{
    (price: number ): number
} //definition

const apply50 : DiscountCalculator = (p) => p *0.5



interface TeaMachine{
    start():void
    stop(): void
}

const machine: TeaMachine = {
     start(){ },
     stop(){ }
}

//index signatures //ususally programmers void
interface ChaiRatings {
    [flavor: string]: number
}

const ratings: ChaiRatings = {
    masala: 4.5,
    // ginger:"4.5"// no work
}



interface User {
    name: string
}

interface User {
    age:number
}

const u : User = {
    name: "Hitesh",
    age:42
}

interface A {a: string}
interface B {b:string}

interface C extends A , B {}






