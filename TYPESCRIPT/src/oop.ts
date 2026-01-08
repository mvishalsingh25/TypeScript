// class Chai {
//     flavour : string;
//     price: number

//     // constructor (flavour: string, price: number){
//     //     this.flavour =flavour
//     //     this.price = price
//     // }
//     constructor (flavour: string){
//         this.flavour =flavour
//         console.log(this); //this is masalachai that refer to object 
        
//     }


// }

// const masalaChai = new Chai("Ginger")

// masalaChai.flavour = "massla"





 











class Chai {
    public flavour : string = "Masla"

    private secretIngredients = "Cardamon"

    reveal(){
        return this.secretIngredients 
    }

}


class Shop {
      protected shopName = "Chai corner"
}

class Branch extends  Shop {
    getName(){
        return this.shopName
    }
}


class Wallet {
    #balance = 100    //

    getBalance(){
        return this.#balance
    }
}

const w = new Wallet()
//  w.#bal  not with #

class Cup{
    readonly capacity: number = 250

    constructor(capacity: number){
        this.capacity = capacity
    }
}


class ModernChai {
    private _sugar = 2   //standard pratcice _

    get sugar(){
        return this._sugar
    }

    set sugar (value: number){
        if(value > 5) throw new Error ("Too sweet")
        this._sugar = value    
    }
}

const c = new ModernChai()
c.sugar = 3

//static

class EkChai {
    static shopname = "Chaicode caffe"

    constructor(public flavour: string){

    }
}

console.log(EkChai.shopname);


//abstract class

abstract class Drink {
    abstract make(): void  //derived must implem
}

class MyChai extends Drink {
    make(){
        console.log("Brewing chai");
        
    }
}


//composition
class Heater{
    heat(){}
}

class ChaiMaker {
    constructor (private heater: Heater){    }

    make(){
        this.heater.heat
    }
}