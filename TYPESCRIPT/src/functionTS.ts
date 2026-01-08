function makeChai (type:string, cups:number){
    console.log(`Making ${cups} cups of ${type}`);
}


makeChai("Masala",3)

function getChaiPrice():number{
    return 3
}

function makeOrder(order: string){
    if(!order) return null
    return order
}

function logChai():void{
    console.log("Chai is ready");
}

// function orderChai(type?:string){
    
// }
//default value
function orderChai(type:string="Masla"){

}

function createChai(order:{
    type:string;
    sugar:number;
    size:"small"|"large"
}):number{
 return 4
}



