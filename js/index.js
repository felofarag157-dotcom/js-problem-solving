//////////Question-1//////////
/*
var userName = window.prompt("enter your name")
var age =  Number(window.prompt("enter your age"))
var year = 2026 - age
console.log("Hello " + userName + "! you are " + age +" years old and you were born around " + year );
*/




//////////Question-2//////////
/*
var egp = Number(window.prompt("enter currency"))
var usd = egp / 47.22
var eur = egp / 54.35
var gbp = egp / 61.95
console.log(egp +" EGP = $"+usd+" USD, €"+eur +" EUR, £"+gbp);*/





//////////Question-3//////////
/*
var number = Number(window.prompt("enter your number"))
if(number%2==0){
    console.log(number +" is even");
}else{
    console.log(number +" is odd");
}
*/





//////////Question-4//////////
/*
 var hour = Number(window.prompt("enter your hour"))
 if(hour>=0 && hour<=11){
    console.log("Good morning !");
 }else if( hour>=12 && hour<=17){
    console.log("Good afternoon !");
 } else{
    console.log("Good evening !");
 }
*/





//////////Question-5//////////
/*
var score1 = Number(window.prompt("enter your score1"))
var score2 = Number(window.prompt("enter your score2"))
var score3 = Number(window.prompt("enter your score3"))

function get_avg(score1,score2,score3){
    (score1+ score2+ score3)/3
    return (score1+ score2+ score3) / 3;

}
 var average = get_avg(score1,score2,score3)
if(average>=50){
    console.log("Average: "+average+", Status: pass");
    
} else{
    console.log("Average: "+average+", Status: fail");
}
*/





//////////Question-6//////////
/*
var num1 = Number(window.prompt("enter your number1"))
var num2 = Number(window.prompt("enter your number2"))
var operator = window.prompt("enter your operator")
var result
switch (operator) {
    case '+':
        result = num1 + num2
        console.log(`${num1} + ${num2} = ${result}`);
        break;

         case '-':
        result = num1 - num2
        console.log(`${num1} - ${num2} = ${result}`);
        break;

         case '*':
        result = num1 * num2
        console.log(`${num1} * ${num2} = ${result}`);
        break;

        case '/':
        result = num1 / num2
        console.log(`${num1} / ${num2} = ${result}`);
        break;

    default:
        console.log("invalid operator");
        
        break;
}
*/





//////////Question-7//////////

/*
var number = Number(window.prompt("enter your number"))

for(var i=1 ; i<=10 ; i++){
    console.log(`${number} x ${i} = ${number*i}`);
}
*/





//////////Question-8//////////
/*
for(var i=1 ; i<=10 ; i++){
    if(i%2==0){
    console.log(i);
    }
}
*/





//////////Question-9//////////
/*
var factorial=1
for(var i=5 ; i>=1 ; i--){
    factorial *= i
}
console.log(factorial);
*/





//////////Question-10//////////
/*
var n=1
while(n*n <= 50){
    n++
}
console.log(n);
*/





//////////Question-11//////////
 /*
var num1 = Number(window.prompt("enter your number1"))
var num2 = Number(window.prompt("enter your number2"))

num1 = num1+num2
num2 = num1-num2
num1 = num1-num2
console.log(`after swapping : num1 = ${num1} , num2 =  ${num2}`);
*/





//////////Question-12//////////
/*

var age =  Number(window.prompt("enter your age"))
var ticket = window.prompt("do you have a ticket")
if(age >= 18 || ticket=="yes"){
    console.log("access granted: true");
}else{
    console.log("access granted : false");
    
}
*/





//////////Question-13//////////
/*
var num1 = Number(window.prompt("enter your number1"))
var num2 = Number(window.prompt("enter your number2"))
var num3 = Number(window.prompt("enter your number3"))

if(num1 >= num2 && num1 >= num3){
    console.log("largest number is : " + num1);
}else if(num2 >= num1 && num2 >= num3){
    console.log("largest number is : " + num2);
}else{
     console.log("largest number is : " + num3);
}
 */





//////////Question-14//////////
/*
 var hours = Number(window.prompt("enter your hours worked"))
 var rate =  Number(window.prompt("enter your hourly rate"))
 var regular
 var overtime
 var total

 if(hours>40){
    regular = 40 * rate
    overtime = (hours - 40) * (rate * 1.5)
 }else{
    regular = hours * rate
    overtime = 0
 }
 total = regular + overtime
 console.log(`regular: $${regular}, overtime: $${overtime}, total: $${total}`);
 */





//////////Question-15//////////
/*
 var weight = Number(window.prompt("enter your weight"))
 var height = Number(window.prompt("enter your height"))
 var BMI = weight / (height * height)
 if(BMI<=18.5){
    console.log(`BMI: ${BMI} - underweight`);
 }else if(BMI>18.5 && BMI<=24.9){
    console.log(`BMI: ${BMI} - normal weight`);
 }else{
    console.log(`BMI: ${BMI} - overweight`);
 }
*/





//////////Question-16//////////
/*
var amount = Number(window.prompt("enter amount"))
var tax = amount * 0.10
var discount = 0

if (amount > 100) {
    discount = amount * 0.05
}
var finalPrice = amount + tax - discount;
console.log(`subtotal: $${amount}, tax: $${tax}, discount: $${discount}, finalPrice: $${finalPrice}`);
*/





//////////Question-17//////////
/*
var operation = Number(window.prompt("Enter operation: 1-Balance, 2-Withdraw, 3-Deposit"));
var amount = Number(window.prompt("Enter amount"));
var currentBalance = Number(window.prompt("Enter current balance"));
switch (operation) {
case 1:
    console.log("Your balance is: $" + currentBalance);
    break;

case 2:
    currentBalance = currentBalance - amount;
    console.log(`Withdrew $ ${amount} . New balance: $ ${currentBalance} `);
    break;

case 3:
    currentBalance = currentBalance + amount;
    console.log(`Deposited $ ${amount} . New balance: $ ${currentBalance} `);
    break;

default:
    console.log("Invalid operation");
}
*/





//////////Question-18//////////
/*
 for (var i = 1; i <= 100; i++) {

if (i % 3 == 0 && i % 5 == 0) {
    console.log("FizzBuzz");
}
else if (i % 3 == 0) {
    console.log("Fizz");
}
else if (i % 5 == 0) {
    console.log("Buzz");
}
else {
    console.log(i);
  }
 }
*/





//////////Question-19//////////
 /*
var rows = Number(window.prompt("Enter number of rows"));

for (var i = 1; i <= rows; i++) {

var stars = "";

for (var j = 1; j <= i; j++) {
    stars += "*";
}

console.log(stars);
}
*/





//////////Question-20//////////

 /*
var num = prompt("Enter a number");
var sum = 0;

for (var i = 0; i < num.length; i++) {
    sum += Number(num[i]);
}
console.log("Sum of digits: " + sum)
*/