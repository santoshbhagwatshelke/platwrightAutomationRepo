//reverse String
let name : string = "Santosh"
let revName : string = "";
for(let i = name.length-1; i>=0; i--){
    revName = revName+name.charAt(i);
}
console.log(revName);
//To check the Palindromr
if(name === revName){
    console.log("its palindrop")
}
else{
    console.log("its not")
}

//Find the duplicate element from the Array
let num : number[] = [5,5,6,3,4,4,5,7,8,9,8,7,6]
let dupNum : number[] = [];
for(let i = 0;i<num.length;i++){
    for(let j = i+1;j<num.length;j++){
    if(num[i]==num[j]&&!dupNum.includes(num[i])){
        dupNum.push(num[i]);
    }
    }
}
console.log(dupNum)

// Second largest number from the Array
  let num1 : number[] = [55,68,80,82,45,40,40];
  let largest : number = 0;
  let secondlargest : number = 0;
  
  for(let i =0;i<num1.length;i++){
    if(num1[i]>largest){
        secondlargest = largest;
        largest = num1[i];
    }
  }
      console.log("largest number is: ", largest)
      console.log("second largest number is: ", secondlargest)


  