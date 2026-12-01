// class logicalProgram{


//    ReverseString(name: string): string{
//     let revName : string = "";
//    for(let i = name.length-1; i>=0; i--){
//       revName = revName + name.charAt(i)
//    }
//         let revNameUpperCase = revName.charAt(0).toUpperCase() + revName.slice(1,name.length);
//    return revNameUpperCase;
//    }
// }
// let obj = new logicalProgram();
// let a = obj.ReverseString("Santoshh");
// console.log(a);










let name:string = "Santosh";
let revName:string = "";
for(let i = name.length-1; i>=0; i--){
    revName = revName + name.charAt(i);
}
let revName1 = revName.charAt(0).toUpperCase()+revName.slice(1,revName.length)
revName1.charAt(revName1.length-1).toLowerCase()+revName1.slice(0,revName1.length-1)
console.log(revName1);
// if(name === revName){
//     console.log("its palindrom");

// }
// else{
//         console.log("its not");

// }



let numbers : number[] = [4,5,6,7,6,5,4,5,7,8];

let dupNumbers : number[];

for(let i = 0; i< numbers.length;i++){
    for(let j = i+1; j< numbers.length;j++){
        if(numbers[i] === numbers[j]){
            console.log(numbers[i])
            break;
        }
    }
}

























