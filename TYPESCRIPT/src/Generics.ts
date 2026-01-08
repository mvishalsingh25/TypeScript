//Generics mainly liraries and framwork making

function wrapInArray<T>(item: T): T[]{
    return [item]
}


wrapInArray("masala")
wrapInArray(213)
wrapInArray({flavor: "Ginger"})


function pair<A,B>(a: A, b: B): [A,B]{
    return [a,b]
}

pair("masala",20)
pair("masala",{flavour:"Ginger"})


interface Box<T>{
    content:T
}

const numberbox: Box<number>= {content:10}
const numberboxCup: Box<string>= {content:"10"}

// Partial<T>
//api responses , form state in that used generics

interface ApiPromise<T>{
    status:number,
    data:T
}

const res:ApiPromise<{flavor:string}>={
    status:200,
    data:{flavor:"Masala"}
}


