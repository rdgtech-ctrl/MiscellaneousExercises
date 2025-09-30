function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
        //random generates random numbers which are floating point numbers from 0.123 till 15.999 exclusive of 16
        //floor convert these random floating numbers to the nearest integers
        //and this happens for 5 times
        //and color varible store these 5 integers concate with # which is the color variable itself 
    }
    return color;
}
//Select all box elements
let boxes = document.querySelectorAll('.box');
//Loop through each box and apply random colors
boxes.forEach(box => {
    box.style.backgroundColor = getRandomColor();
    box.style.color = getRandomColor();
});