// // chapter st 34to36
// // Q1.
// function showDateTime() {
//    var day = new Date();
//    console.log( day);   
// }
// showDateTime();
// // Q2.
// function greetUser() {
// var firstname = prompt("Enter your first name:");
// var lastname = prompt("Enter your last name:");
// var fullname = firstname + " " + lastname;
// console.log("Hello " + fullname + ", welcome!");
// }
// greetUser();

// // Q3.
// function addNumbers() {
//     var num1 = parseFloat(prompt("Enter the first number:"));
//     var num2 = parseFloat(prompt("Enter the second number:"));
//     var sum = num1 + num2;
//     console.log("The sum is: " + sum);
// }
// addNumbers();
// // Q4.
// function calculator() {
//     var num1 = parseFloat(prompt("Enter the first number:"));
//     var num2 = parseFloat(prompt("Enter the second number:"));
//     var operation = prompt("Enter the operation (+, -, *, /):");
//     var result;

//     switch (operation) {
//         case "+":
//             result = num1 + num2;
//             break;
//         case "-":
//             result = num1 - num2;
//             break;
//         case "*":
//             result = num1 * num2;
//             break;
//         case "/":
//             result = num1 / num2;
//             break;
//         default:
//             console.log("Invalid operation");
//             return;
//     }
//     console.log("The result is: " + result);
// }
// calculator();
// // Q5.
// function square(num) {
//     var result = num * num;
//     console.log("The square of " + num + " is: " + result);
//     return result;
// }
// square(8);
// // Q6.
// function factorial() {
//     var num = parseInt(prompt("Enter a number to calculate its factorial:"));
//     var result = 1;

//     for (var i = 1; i <= num; i++) {
//         result *= i;
//     }
//     console.log("The factorial of " + num + " is: " + result);
//     return result;
// }
// factorial();
// // Q7.
// function showcounting(){
// var start= Number(prompt("Enter the starting number:"));
// var end= Number(prompt("Enter the ending number:"));
// console.log("Counting from " + start + " to " + end + ":");
// for (var i = start; i <= end; i++) {
//     console.log(i);
// }
// }
// showcounting();


// Q8.


// function calculatehypotenuse() {
//     var base = parseFloat(+prompt("Enter the base of the triangle:"));
//     var perpendicular = parseFloat(+prompt("Enter the height of the triangle:"));

//     function square(num) {
//         return num * num;
//     }       

//     var hypotenuse = Math.sqrt(square(base) + square(perpendicular));
//     console.log("The hypotenuse is: " + hypotenuse);
// }
// calculatehypotenuse();


// Q9.
// 1.1
// function rectangleArea(width, height) {
//     var area = width * height;
//     console.log("The area of the rectangle is: " + area);
//     return area;
// }
// rectangleArea(7, 87)

// // 1.2
// function rectangleArea(width, height) { 
//     var area = width * height;
// console.log("Area of rectangle is: " + area);
//     return area;

// }

// var w = 7;
// var h = 9;
// var area = rectangleArea(w, h);

// Q10.

// function checkPalindrome() {
//     var str = prompt("Enter a word or phrase:");
//     var cleanStr = str.toLowerCase();
//     var reversed = cleanStr.split("").reverse().join("");

//     if (cleanStr === reversed) {
//         console.log(str + " is a palindrome ");
//     } else {
//         console.log(str + " is NOT a palindrome ");
//     }
// }

// checkPalindrome();
// // Q11.
// function capitalizeWords(str) {
//     var words = str.split(" ");  
//     for (var i = 0; i < words.length; i++) {
//         words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
//     }
//     var result = words.join(" ");
//     console.log(result);
//     return result;
// }


// capitalizeWords("the quick brown fox");  

// // Q12.



// function findLongestWord(str) {
//     var words = str.split(" ");
//     var longest = words[0];

//     for (var i = 1; i < words.length; i++) {
//         if (words[i].length > longest.length) {
//             longest = words[i];
//         }
//     }

//     console.log("Longest word: " + longest);
//     return longest;
// }


// findLongestWord("Web Development Tutorial");  



// // Q13.

// function countLetter(str, letter) {
//     var count = 0;

//     for (var i = 0; i < str.length; i++) {
//         if (str.charAt(i).toLowerCase() === letter.toLowerCase()) {
//             count++;
//         }
//     }

//     console.log("Letter '" + letter + "' occurs " + count + " times.");
//     return count;
// }

// countLetter("JavaScript is amazing", "a");  


// // Q14.


// function circleCalculator() {
//     var radius = Number(prompt("Enter the radius of the circle:"));

//     var circumference = 2 * Math.PI * radius;
//     var area = Math.PI * radius * radius;

//     console.log("The circumference is " + circumference);
//     console.log("The area is " + area);
// }

// circleCalculator();

// ch end 34 to 38

// ch st 38 to 42


// Q1.

// function power(a, b) {
//     var result = 1;
//     for (var i = 0; i < b; i++) {
//         result *= a;
//     }
//     console.log(a + " raised to " + b + " is: " + result);
//     return result;
// }


// power(2, 6);  

// // Q2.
// function isLeapYear(year) {
//     var condition = ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0));

//     switch (condition) {
//         case true:
//             console.log(year + " is a Leap Year ");
//             break;
//         default:
//             console.log(year + " is NOT a Leap Year ");
//     }
// }

// isLeapYear(2020);  

// // Q3.

// function calculateS(a, b, c) {
//     return (a + b + c) / 2;
// }

// function calculateArea(a, b, c) {
//     var S = calculateS(a, b, c);
//     var area = Math.sqrt(S * (S - a) * (S - b) * (S - c));

//     switch (true) {
//         case (area > 0):
//             console.log("Area of triangle is: " + area);
//             break;
//         default:
//             console.log("Invalid triangle sides ");
//     }

//     return area;
// }
// calculateArea(5, 6, 7);

// // Q4.


// function average(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3;
// }

// function percentage(m1, m2, m3, totalMarks) {
//     var obtained = m1 + m2 + m3;
//     return (obtained / totalMarks) * 100;
// }

// function mainFunction(m1, m2, m3, totalMarks) {
//     var avg = average(m1, m2, m3);
//     var perc = percentage(m1, m2, m3, totalMarks);

//     switch (true) {
//         case (avg >= 0):
//             console.log("Average Marks: " + avg);
//             console.log("Percentage: " + perc + "%");
//             break;
//         default:
//             console.log("Invalid input ");
//     }
// }
// mainFunction(85, 90, 78, 300);
// // Q5.


// function customIndexOf(str, char) {
//     for (var i = 0; i < str.length; i++) {
//         switch (str[i]) {
//             case char:
//                 return i; 
//         }
//     }
//     return -1; 
// }

// customIndexOf("hello", "e");
// console.log(customIndexOf("hello", "e")); 




// // Q6.



// function removeVowels(sentence) {
//     var result = "";

//     for (var i = 0; i < sentence.length; i++) {
//         switch (sentence[i].toLowerCase()) {
//             case "a":
//             case "e":
//             case "i":
//             case "o":
//             case "u":
                
//                 break;
//             default:
//                 result += sentence[i];
//         }
//     }

//     console.log("After removing vowels: " + result);
//     return result;
// }

// removeVowels("Hello World");


// // Q7.

// function countDoubleVowels(text) {
//     var count = 0;
//     text = text.toLowerCase();

//     for (var i = 0; i < text.length - 1; i++) {
//         var pair = text[i] + text[i + 1];

//         switch (pair) {
//             case "aa":
//             case "ae":
//             case "ai":
//             case "ao":
//             case "au":
//             case "ea":
//             case "ee":
//             case "ei":
//             case "eo":
//             case "eu":
//             case "ia":
//             case "ie":
//             case "ii":
//             case "io":
//             case "iu":
//             case "oa":
//             case "oe":
//             case "oi":
//             case "oo":
//             case "ou":
//             case "ua":
//             case "ue":
//             case "ui":
//             case "uo":
//                 count++;
//                 break;
//         }
//     }

//     console.log("Number of vowel pairs: " + count);
//     return count;
// }
// countDoubleVowels("Hello, I am learning JavaScript aaa banana ee.");




// Q8.


// function convertDistance() {
//     var km = Number(prompt("Enter distance between two cities (in km):"));
//     var choice = prompt(
//         "Choose unit to convert:\n1. Meters\n2. Feet\n3. Inches\n4. Centimeters"
//     );

//     switch (choice) {
//         case "1":
//             console.log("Distance in meters: " + (km * 1000));
//             break;
//         case "2":
//             console.log("Distance in feet: " + (km * 3280.84));
//             break;
//         case "3":
//             console.log("Distance in inches: " + (km * 39370.1));
//             break;
//         case "4":
//             console.log("Distance in centimeters: " + (km * 100000));
//             break;
//         default:
//             console.log("Invalid choice ");
//     }
// }

// convertDistance();





// Q9.


// function calculateOvertimePay() {
//     var hoursWorked = Number(prompt("Enter total hours worked:"));
//     var overtimeHours = hoursWorked - 40;
//     var overtimePay = 0;

//     switch (true) {
//         case (overtimeHours > 0):
//             overtimePay = overtimeHours * 12;
//             console.log("Overtime Pay: Rs. " + overtimePay);
//             break;
//         default:
//             console.log("No Overtime Pay (hours ≤ 40)");
//     }
// }

// calculateOvertimePay();



// // Q10.

// function withdrawCash() {
//     var amount = Number(prompt("Enter the amount to withdraw (in hundreds):"));
//     var totalAmount = amount * 100; 

//     var hundredNotes = 0, fiftyNotes = 0, tenNotes = 0;

//     switch (true) {
//         case (totalAmount >= 100):
//             hundredNotes = Math.floor(totalAmount / 100);
//             totalAmount = totalAmount % 100;
//         case (totalAmount >= 50):
//             fiftyNotes = Math.floor(totalAmount / 50);
//             totalAmount = totalAmount % 50;
//         case (totalAmount >= 10):
//             tenNotes = Math.floor(totalAmount / 10);
//             totalAmount = totalAmount % 10;
//     }

//     alert(
//         "Currency Notes:\n" +
//         "100 Notes: " + hundredNotes + "\n" +
//         "50 Notes: " + fiftyNotes + "\n" +
//         "10 Notes: " + tenNotes
//     );
// }

// withdrawCash();
















function alertUser() {
    Swal.fire({
  title: "wait just moment..",
  text: "mobile is still around?",
  icon: "question"
});
}

alertUser();





























// ch end 34to 38







































