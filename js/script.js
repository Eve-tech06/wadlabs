//let age = 20;
//var course = "BBIT";
//const university = "strathmore";

//Redeclare
//let age = 40;
//var course = "ICS";
//const university = "strathmore";

//if(true){
   // let time = "11:30";
   // var day = "4th";
   // const year = 2026;
//}
//console.log(time);
//console.log(day);
//console.log(year);

//function definition
/**
 * A function that calculates the area of a rectangle
 * @param {int} height
 * @param {int} width
 * @returns {int} area
 */
function calculateArea(height, width){
    if(height == null){
        console.error('height missing!')
}else if(width == null){
    console.error('height missing')
}else{   
    area = height * width
}
    return area
}
    //console.log("function calculateArea")
   //alert("Function called/executed");

//return a value is NOT printing out
//execution-called
console.log(calculateArea(20,3))//one output 60
console.log(calculateArea(20))// one output width missing
console.log(calculateArea())//height missing or??

//function expression
const add = function(number_1, number_2){
    return number_1 + number_2
}
console.log( add(4,2) )

//arrow functions
const multiply = (x, y) => x * y;
console.log(multiply)
