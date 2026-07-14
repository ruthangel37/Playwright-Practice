//Arthemetic Operators
export function arthemeticOperators(a:number){

console.log(a) //500

a+=100
console.log(a) //600 - Add

a-=100
console.log(a) //500 -Sub

a*=100
console.log(a) //50,000 -multiplication

a/=10
console.log(a) //5000 - division

a%=10
console.log(a) //0 - modular
}
arthemeticOperators(500)
//--------------------End Arthematic Operations examples

//Boolean Operators Logic Starts Here
//let a: boolean = true;
//let b: boolean = true;

export async function booleanAndOperator(a: boolean, b: boolean)  {
    console.log("testing")
    console.log("AND :", a && b);
}

export async function booleanOrOperator(a: boolean, b: boolean) {
    console.log("OR  :", a || b);
}

export async function booleanNotOperator(a: boolean) {
    console.log("NOT :", !a);
}

//booleanAndOperator(a, b);
//booleanOrOperator(a, b);
//booleanNotOperator(a);