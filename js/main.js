
// =============== question 1 ======================

// var userName = window.prompt("Enter your name")

// var userAge = window.prompt("Enter your age")

// var yearOfBirth = 2026 - userAge

// console.log("hello ya "+ userName +"! you are " + userAge +" years old you born around " + yearOfBirth )




// =============== question 2 ======================


// var amountInEgy = prompt("Enter your amount")

// var amountInDollor = amountInEgy / 47.22

// var amountInEur = amountInEgy / 54.35

// var amountInGbp = amountInEgy / 61.95



// console.log(amountInEgy + " EGP = $" + amountInDollor.toFixed(2) + " USD, €" + amountInEur.toFixed(2) + " EUR, £" +amountInGbp.toFixed(2) + " GBP")



// =============== question 3 ======================

// var number = prompt("Enter Your Number")

// if( number %2 === 0){

//     console.log(number + " is an even number")

// }else{

//     console.log(number + " is an odd number")

// }




// =============== question 4 ======================

// var hour = prompt("Enter your hour")

// if( hour == 0 || hour <= 11){

//     console.log("Good morning!")

// }else if(hour == 12 || hour <= 17 ){

//     console.log("Good afternoon!")

// }else if(hour == 18 || hour <= 23 ){

//     console.log("Good evening!")

// }



// =============== question 5 ======================

// var score1 = Number(prompt("Enter Score 1"))

// var score2 = Number(prompt("Enter Score 2"))

// var score3 = Number(prompt("Enter Score 3"))


// var avg = (( score1 + score2 + score3) / 3).toFixed(2)

// if( avg >= 50){
//     console.log("Average = " + avg + " , Status = Pass")

// }else{
//     console.log("Average = " + avg + " , Status = Fail")

// }


// =============== question 6 ==================

// var number1 = Number(prompt("Enter your first number "))

// var number2 = Number(prompt("Enter your second number"))

// var operator = prompt("Enter your operator")


// switch ( operator ) {
//     case ("+"):
        
//         var result = console.log(number1 + number2)
//         break;

//     case ("-"):
        
//         var result = console.log(number1 - number2)
//         break;

//     case ("*"):
        
//         var result = console.log(number1 * number2)
//         break;

//     case ("/"):

//         if( number2 != 0){
//             console.log(number1 / number2);
            
//         }else{
//             console.log( مينفعش نقسم علي الصفر);
            
//         }
        
//         break;

//     default:
//         console.log("invaild operator");
        
//         break;
// }

//================== question 7 ==================

// var number = prompt("Enter Your Number")


// for( var i = 1 ; i <= 10  ; i++ ){

//  console.log( ` ${number} * ${i} =  ${number * i}`)
 
// }


// ==============question 8 ============

// var number = " "

// for( var i =2 ; i <=10 ; i += 2  ){

//     number += i

// }

// console.log(number)

// =============== question 9 ======================

// var number= 1

// for( var i = 5 ; i >=1 ; i--){


//     number *=i
// }
// console.log(number)

// =============== question 10 ======================

// var n = 1

// while( n * n < 50){

//     n++
// }

// console.log(n)

// =============== question 11 ======================

//  var num1= +prompt("Enter your first number");

//  var num2= +prompt("Enter your second number");

//  [num1 , num2] = [num2 , num1];

//  console.log(`"After swapping : num1= ${num1} , num2= ${num2}"` );


// =============== question 12 ======================


// var userAge = +prompt("Enter your age")

// var hasTicket = Boolean(prompt("has a ticket?") === "yes")

// if( userAge >=18 || hasTicket ){
 
//     console.log("Access granted: true")
// }else{

//     console.log("Access granted: false")

// }


// =============== question 13 ======================

// var a = +prompt("Enter your first number")

// var b = +prompt("Enter your second number")

// var c = +prompt("Enter your third number")

// if( a > b && a > c ){
//     console.log(`Largest number is: ${a}`)
// }else if( b > c){
//     console.log(`Largest number is: ${b}`)
// }else{
//     console.log(`Largest number is: ${c}`)
// }


// =============== question 14 ======================

// function salary()
// {
//     var hours = +prompt("Enter your hours:") 

// var rate = +prompt("Enter the rate:") 

// if(hours > 40){

//     var regularSalary = 40 * rate

// }else{

//     regularSalary = hours * rate
// }


// if( hours > 40 ){

//     var overTime = hours - 40

//     var overTimeSalary =  overTime * (rate *1.5)
    
//     console.log(`Regular = ${regularSalary}, Over Time = $ ${overTimeSalary}, total = $ ${regularSalary + overTimeSalary}`)
// }else{

//     overTimeSalary = 0

//     console.log(`Regular = ${regularSalary}, Over Time = $ 0 ,total = $ ${regularSalary + overTimeSalary}`)

// }

// }
// salary() 

// =============== question 15 ======================



// function getBmi(){ var weight = +prompt("Enter your weight:")


// var height = +prompt("Enter your height:")

// var bmi = (weight / (height ** 2)).toFixed(2)

// if(bmi< 18.5){
//     console.log( `BMI=${bmi} - Under weigth`)

// }else if( bmi >= 18.5 && bmi < 24.9){

//     console.log( `BMI=${bmi} - Normal weigth`)

// }else if( bmi >= 25 && bmi < 29.9){
//     console.log( `BMI=${bmi} - over weigth`)

// }else{
//     console.log( `BMI=${bmi} - Obese`)

// }
// }
// getBmi()


// =============== question 16 ======================

// var amount = +prompt("Enter your amount")

// var tax = amount * 0.1 

// if( amount > 100){
//     var dis = amount * 0.05
//     console.log(`Subtotal: $${amount} , Tax: $${tax} , Discount: $${dis} , final: $${amount + (tax - dis)} `)
// }else{
//     dis = 0
//     console.log(`Subtotal: $${amount} , Tax: ${tax} , Discount: $${dis} , final: $${amount + (tax - dis)} `)
// }


// =============== question 17 ======================

// var operation = +prompt("Enter numbrt of your operation (1:Balance, 2:Withdraw, 3:Deposit): ")


// var amount= +prompt("Enter your amount")

// var currentBalance = +prompt("Enter your Balance")

// switch (operation) {
//     case (1):
//        console.log(`Your balance is: $${currentBalance}`)
//         break;
//     case (2):
//         currentBalance -=  amount
//         console.log(`Withdrew $${amount}. New balance: $${currentBalance}`)
//         break;
//     case (3):
//         currentBalance +=  amount
//         console.log(`Withdrew $${amount}. New balance: $${currentBalance}`)
//         break;
        

//     default:
//         console.log("invaild operation")
//         break;
// }


// =============== question 18 ======================


// for( var i = 1 ; i <=100 ; i++){

//     var res = i

//     if( i % 3 ===0 && i % 5 ===0){
//         res = "FizzBizz"
//     }
//     else if( i %5 ===0 ){

//         res = "Bizz"

//     }else if(i %3 ===0 ){
//         res  = "Fizz"

//     }
    
//     console.log(res)
// }

// =============== question 19 ======================


// var rows = +prompt("Enter number of rows:")

// for (var i = 1 ; i <= rows  ; i++){

    
//     var shape =""

//     for( var star = 0 ; star < i ; star++){

//         shape += "*" ;
//     }

//     console.log(shape)
// }

// =============== question 20 ======================

// var num = prompt("Enter you numbers");

// var res =0 ;

// for( var i = 0 ; i < num.length ; i++){

//     res = res +  +num[i]


// }
// console.log(res)