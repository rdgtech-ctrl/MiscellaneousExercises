console.log("Scrip.js initializing")

//ceil() in js rounds a number upward to the nearest greater or equal integer
//floor() in js rounds a number downward to the nearest smaller or equal integer


// let boxes = document.getElementsByClassName("box")let boxes = document.querySelector(".container").children
console.log(boxes)

function getRandomColor(){
    let val1 = Math.ceil(Math.random()*255);
    let val2 = Math.ceil(Math.random()*255);
    let val3 = Math.ceil(Math.random()*255);
    return `rgb(${val1},${val2},${val3})`
}
Array.from(boxes).forEach(e =>{
    e.style.backgroundColor = getRandomColor()
    e.style.backgroundColor = getRandomColor()
})
//Math.random() Generates a random decimal between 0(inclusive) and 1(exclusive)
//Every random number which is generated is then multiplied by 255

