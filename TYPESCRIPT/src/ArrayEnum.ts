const chaiFlavour:string[]=["masala","adrak"]

const rating:Array<number>=[4.5,5.3];

type Chai = {
    name:string;
    price:number
}

const menu:Chai[]=[
    {name:"masala",price:15},
    {name:"adrak",price:35}
]

const cities:readonly string[]=["Delhi","Jaipur"]
// cities.push("Pune")

const table  : number[][]=[
    [1,2,3],
    [4,5,6]
]

//tuples

let chaiTuple:[string,number];
chaiTuple=["Masala",20]

let userInfo:[string,number,boolean?]
userInfo = ["Vishal",100]

const location :readonly [number,number]=[28.99,53.32]
//named tuple
const chaiItems: [name:string, price:number]=
["Masala",25]


//enums

enum CupSize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = CupSize.LARGE

enum Status {
    PENDING =100,
    SERVED,//autom 101
    CANCELLED//102
}

enum ChaiType {
    MASALA = "masala",
    GINGER ="ginger"
}

function makeChai (type:ChaiType){
    console.log(`Making: ${type}`);
}

makeChai(ChaiType.GINGER)
// makeChai("masala") no

enum RandomEnum{
    ID=1,
    NAME= "chai"
}

//enum best practice all one types

const enum Sugars {
    LOW=1,
    MEDIUM=2,
    HIGH=3
}
const s = Sugars.HIGH

let t : [string,number] = ["chai",10]
t.push("extra")