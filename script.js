// Chapter no: 35-38

// Qno: 1
function time(){
  var current=new Date();
  alert(current);
}
time()

// Qno: 2 
function greeting(){
  var firstName=prompt("Enter your first name.");
  var lastName=prompt("Enter your last name.");
  alert("Hello, "+firstName+" "+lastName);
}
greeting()

// Qno: 3 
function sum(){
  var firstNum=+prompt("Enter first number for addition.");
  var secondNum=+prompt("Enter second number for addition.");
  alert(firstNum+secondNum);
}
sum()

// Qno: 4 
function calculator(){
  var num1=+prompt("Enter first number to calculate.");
  var num2=+prompt("Enter second number to calculate.");
  var operator=prompt("Enter operator to calculate numbers.");
  if(operator==="-"){
    alert(num1-num2);
  }else if(operator==="*"){
    alert(num1*num2);
  }else if(operator==="%" && num2!=0){
    alert(num1%num2);
  }else{
    alert(num1+num2);
  }
}
calculator()

// Qno: 5 
function square(){
  var number=+prompt("Enter a number to compute it's square.");
  alert(number*number);
}
square()

// Qno:6 
function calculateFactorial(n){
  if(n<0){
    return "Factorial is not defined for negative numbers.";
  }
  
  var factorial=1;
  for(let i=1; i<=n; i++) {
    factorial*=i;
  }
  return factorial;
}

var askFactorial=+prompt("Enter a number to compute its factorial.");
askFactorial=parseInt(askFactorial);
var factorialResult=calculateFactorial(askFactorial);
alert("The factorial of " +askFactorial+" is: "+factorialResult);


// Qno: 7
function counting(){
  var start=+prompt("Enter a number to start a counting.");
  var end=+prompt("Enter a number to end a counting.");
  if(start<=end){
    for(let i=start; i<=end; i++){
    document.writeln(i+"<br />");
   }
  }else{
    alert("Error: Start number must be less than or equal to end number.");
  }
}
counting()

// Qno: 8
function calculateHypotenuse(){
  var base=+prompt("Enter a number that act as a base of a right angle triangle.");
  var perpendicular=+prompt("Enter a number that act as a perpendicular of a right angle triangle.");
  
  function  calculateSquare(value){
    return value*value
  }
  
  var baseSquare=calculateSquare(base);
  var perpendicularSquare=calculateSquare(perpendicular);
  var hypotenuse=baseSquare+perpendicularSquare;
  
  alert("The Hypotenuse of a right angle triangle is: "+hypotenuse);
}
calculateHypotenuse()

// Qno: 9
function calculateArea(width,height){
  var areaRectangle=width*height;
  return areaRectangle;
}
// Arguments as values
var area1=calculateArea(5,10);  // Passing values directly
console.log("The area of the rectangle (using values) is: " + area1);

// Arguments as variables
var rectangleWidth=8;
var rectangleHeight=12;
var area2=calculateArea(rectangleWidth,rectangleHeight);  // Passing variables
console.log("The area of the rectangle (using variables) is: " + area2);

// Qno:10
function palindrome(){
  var string=prompt("Enter a word to check weather it is a palindrome or not.");
  string=string.toLowerCase();
  var reverseString=string.split('').reverse().join('');
  if(string===reverseString){
    alert(string+" is a palindrome.");
  }else{
    alert(string+" is not a palindrome.");
  }
}
palindrome()

// Qno: 11
function uppercase(){
  var inputString=prompt("Enter a sentence to capitalize the first letter of each word.");
  
  function casechange(str){
    var words=str.split(' ');
    for(let i=0; i<words.length; i++){
    words[i]=words[i].charAt(0).toUpperCase()+words[i].slice(1).toLowerCase();
  }
    return words.join(' ');
  }
  
  var output=casechange(inputString);
  alert("Input: "+inputString+"\nOutput: " +output);
}
uppercase()

// Qno:12 
function longest(){
  var inputStr=prompt("Enter a sentence to find the longest word within the string.");
  
  function find(word){
    var forString=word.split(' ');
    var longestWord='';
    for(let i=0; i<forString.length; i++){
      if(forString[i].length>longestWord.length){
      longestWord=forString[i];
      }
    }
    return longestWord;
  }
  
  var output=find(inputStr);
  alert("Input: "+inputStr+"\nOutput: " +output);
}
longest()

// Qno: 13
function LetterOccurrence(){
  var checkStr=prompt("Enter a string.");
  var checkLetter=prompt("Enter a letter to count occurrence.");
  
  function countLetterOccurrence(letter){
    var count=0;
    for(let i=0; i<checkStr.length; i++){
      if(checkStr[i].toLowerCase()===letter.toLowerCase()){
      count++;
      }
    }
    return count;
  }
  
  var occurrence=countLetterOccurrence(checkLetter);
  alert("The letter "+checkLetter+" appears "+occurrence+" times in the string.");
}
LetterOccurrence()

// Qno: 14
// For Circumference of circle
function calcCircumference(radius){
  var circumference=2*Math.PI*radius;
  alert("The circumference is "+circumference);
}
// For Area of circle
function calcArea(radius){
  var area=Math.PI*radius*radius;
  alert("The area is "+area);
}

var radius=+prompt("Enter the radius of the circle.");
calcCircumference(radius)
calcArea(radius)