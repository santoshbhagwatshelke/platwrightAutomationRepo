import {addition} from "./math.ts"
console.log(addition(5,6))


//
try {
    let a = 10;
    let b = 0;

    console.log(a / b);

    console.log(a);
}
catch (error) {
    console.log("Something went wrong!");
    console.log(error.message);
}
finally{
    console.log("finally block exceted at any condition");
}
