// let a = 6

// function factorial(number) {
//     let arr = Array.from(Array(number + 1).keys())
//     let c = arr.slice(1,).reduce((a, b) => {
//         return a * b
//     })
//     return c
// }


// function factorial(number){
//     let arr= Array.from(Array(number+1).keys())
//     let c = arr.slice(1,).reduce((a,b)=>a*b)
// }

// let a = 6;
// function facFor(number){
//     let fac=1;
//     for (let index = 1; index <= number; index++) {
//         fac = fac * index
        
//     }
//     return fac
// }
// console.log("The factorial is: ",facFor(a))
//input is a valid number 
//It's not negative
//We handle any unexpected error using try...catch
let a = 6 

function facFor(number){
    if(typeof number !== "number" || isNaN(number))
        throw new Error("Input must be a valid number")

    if (number<0)
        throw new Error("Factorial is not defined for neative numbers")

    let fac = 1 
    for (let index = 1; index < number; index++) {
        fac = fac*index
    
    return fac    
    }
}
try{
    console.log("The factorial is :",facFor(a))
}catch(err){
    console.log('Error:',err.message)
}