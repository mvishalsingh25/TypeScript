let subs:number | string='1M'

let apiRequestStatus:'pending'|'success'|'error'='pending'

apiRequestStatus='success'

const orders=['12','20','42']

//any so use :string
// let currentorder;
let currentorder:string|undefined;

for(let order of orders){
 if(order==='28'){
    currentorder=order
    break
 }
 currentorder="11"
}


// currentorder=34

console.log(currentorder)