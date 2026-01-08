let response:any = "42";

//forceful type assertion . methods hint
let  numericLength:number = (response as string).length

type Book ={
    name:string
}

let bookString = '{"name":"One ISland"}' 
let bookObject =JSON.parse(bookString) as Book

console.log(bookObject);
//type assertion
const inputElements = document.getElementById("username") as HTMLInputElement

let value:any
value="chai"
value=[1,2,3]
value=2.5
value.toUpperCase()

let newValue:unknown
newValue="chai"
newValue=[1,2,3]
newValue=2.5
// newValue.toUpperCase()
if(typeof newValue === "string"){
         newValue.toUpperCase()
}


try {
    
} catch (error) {
    if(error instanceof Error){
        console.log(error.message)
    } 
    console.log(error)
}



const data:unknown="chai"
const strData:string = data as string

type Role = "admin"| "user"

//type never
function redirectBasedonRole(role:Role): void {
 if(role==="admin"){
    console.log("Redirection to admin dashborad..")
    return
 }
 if(role==="user"){
    console.log("Redirection to user dashborad..")
    return
 }

 role;
}


//server listeniig
function neverReturn():never{
    while(true){}
}