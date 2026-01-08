type ChaiOrder = {
    type:string; 
    sugar:number;
    strong:boolean
};


function makeChai(order:ChaiOrder){
    console.log(order)
}


function serveChai(order:{type:string;sugar:number;strong:boolean}){
    console.log(order)
}


type TeaRecipe = {
    water:number;
    milk:number
}

class MasalaChai implements TeaRecipe{
    water=100;
    milk=50;
}

interface CupSize {
      size:"small"|"large"
} 

class Chai implements CupSize{
    size: "small" | "large"="large";
}


// type Response = {ok:true} | {ok: false}

// class myRes implements Response{
//     ok:boolean = true;
// }

type TeaType = "masala"| "ginger"|"lemon"

function orderChai(t:TeaType){
    console.log(t)
}


type BaseChai = {teaLeaves:number}
type Extra =  {masala:number}

type masalaChai = BaseChai & Extra

const cup : masalaChai={
    teaLeaves:2,
    masala:1
}

type User = {
    username:string;
    bio?:string
}
const user1:User={
    username:"Visha"
}
const user2:User={
    username:"Visha",
    bio:"ai.com"
}

type Config = {
    readonly appName: string,
    version:number
}
const cfg:Config = {
    appName:"Mastaerji",
    version:1
}

// cfg.appName=
