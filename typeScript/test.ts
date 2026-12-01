

// function addition ( a: number, b: number): number{
//     return a+b;
// }
// function addition ( a: number, b: number, c: number): number{
//     return a+b+c;
// }

// // function addition(a: number, b: number, c: number):number {
// //     if(c){
// //         return a+b+c;
// //     }
// //     return a+b;
// // }
// console.log(addition(5,7));

// let name : string = "Typescript";


function reverseString( name: string): void{
let reversName : string = "";
for(let i: number= name.length-1; i>=0; i--){
    reversName += name.charAt(i);
}
console.log(reversName);
}
reverseString("Ashish");


