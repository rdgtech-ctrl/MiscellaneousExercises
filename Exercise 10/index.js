/*Create a business name generator by combining list of adjectives and shop name and another word

Adjectives:
Crazy
Amazing
Fire

Shop Name:
Engine 
Foods 
Garments

Another Word:
Bros 
Limited 
Hub

take one word one by one from these criteria Adjectives, Shop Nmae and Another Word and create a new name for business

No use of arrays
only function and string are allowed
*/
//Function :getAdjective(index)
function getAdjective(index){
    if(index===0) return "Crazy";
    if(index==1) return "Amazing";
    if(index==2) return "Fire";
    return "";
}
//This function returns an adjective based on the index passed
//If you pass 0 it returns "Carzy" for 1 it returns "Amazing",for 2 it returns "Fire" If the index is not 0,1 or 2 it returns an empty string
function getShopName(index){
    if (index===0) return "Engine";
    if (index===1) return "Foods";
    if (index ===2) return "Garments";
    return "";
}
//similar to getAdjective, but this function returns a shop-related word
function getAnotherWord(index){
    if (index === 0) return "Bros";
    if (index===1) return "Limited";
    if (index===2) return "Hub";
    return "";
}
//This returns a suffix word commonly used in business names
function generateBusinessNames(){
    for (let i=0; i<3;i++){
        let name = getAdjective(i) + ' ' + getShopName(i) + ' ' + getAnotherWord(i);
        console.log(name);
    }
}
//i = i+1 is i++
//ye phle value return karta h phir 1 add jod ta
//This function generates 3 business names using a loop from 0 to 2 ;
//For each i it fetches one word from each function:adjective,shop name,another word
//Combines them into a single string(with spaces) and prints the result using console.log
generateBusinessNames();