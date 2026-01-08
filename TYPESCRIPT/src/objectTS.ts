const chai = {
    name:"masala",
    price:20,
    isHot:true
}

// {
//     name:string;
//     price:number;
//      isHot:bool
// }

let tea: {
    name:string;
    price:number;
    isHot:boolean
}

tea={
    name:"Ginger",
    price:25,
    isHot:true
}

//reusBLE
type Tea ={
    name:string;
    price:number;
    ingredients:string[]
}

const adrakChai :Tea ={
    name:"Adrak chai",
    price:25,
    ingredients:["ginger","tealeaves"]
}

//duck type  //jada de rhe to koi issue nhi
type Cup = {size:string}
let smallCup : Cup={size:"200ml"}

let bigCup = {size:"500ml",material:"steel"}

smallCup=bigCup

type Brew = {brewTime: number}
const coffee = {brewTime:5,beans:"Arabica"}
const chaiBrew:Brew=coffee


//types split

type Item={name:string;quantity:number}
type Address = {street:string,pin:number}

type Order = {
    id:string;
    items:Item[];
    address:Address
}

type Chai ={
    name:string;
    price:number;
    isHot:boolean
}

const updateChai = (updates:Partial <Chai>)=>{
    console.log("u[dating chai with",updates)
}

updateChai({price:25})
updateChai({})

type ChaiOrder = {
    name?:string;
    quantity?:number
}

const placeOrder = (order: Required<ChaiOrder>)=>{
 console.log(order)
}

placeOrder({
    name:"Masalachai",
    quantity:2
})


type chai = {
    name:string;
    price:number;
    isHot:boolean;
    ingredients:string[]
}

type basicchaiInfo = Pick<chai, "name"| "price">;

const chaiInfo : basicchaiInfo={
    name:"lemon tea",
    price:30
}

type CahiNew = {
     name:string;
    price:number;
    isHot:boolean;
    secretingredients:string
}

//skip
type PublicChai = Omit<Chai, "secretingredients">;






