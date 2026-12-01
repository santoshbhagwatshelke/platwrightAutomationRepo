// export class reverseDtring {
//      ReverseString(name: string): string{
//     let revName : string = "";
//    for(let i = name.length-1; i>=0; i--){
//       revName = revName + name.charAt(i)
//    }
        
// return revName;
//    }
     
// }








let names :string[] = ["santosh", "ashish", "mahesh", "raj", "santosh", "ashish"];
let dupnames : string[] =[];

for(let i = 0; i<names.length;i++){
   for(let j = i+1; j<names.length;j++){
      if(names[i]===names[j] && !dupnames.includes(names[i]) ){
         dupnames.push(names[i]);
      }
   }

}
console.log(dupnames);