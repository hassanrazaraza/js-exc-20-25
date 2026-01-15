var firstName = prompt("Enter first name");
var lastName = prompt("Enter last name");
var fullName = firstName + " " + lastName;
alert("Hello " + fullName);

var mobile = prompt("Enter your favorite mobile phone model");
document.write("Length of input: " + mobile.length + "<br>");

var word1 = "Pakistani";
document.write("Index of n: " + word1.indexOf("n") + "<br>");

var word2 = "Hello World";
document.write("Last index of l: " + word2.lastIndexOf("l") + "<br>");

document.write("Character at index 3: " + word1.charAt(3) + "<br>");

var firstName2 = prompt("Enter first name");
var lastName2 = prompt("Enter last name");
var fullName2 = firstName2.concat(" ", lastName2);
alert("Hello " + fullName2);

var city = "Hyderabad";
document.write(city.replace("Hyder", "Islam") + "<br>");

var message =
  "Ali and Sami are best friends. They play cricket and football together.";
document.write(message.replace(/and/g, "&") + "<br>");

var strNum = "472";
var num = Number(strNum);
document.write(strNum + " " + typeof strNum + "<br>");
document.write(num + " " + typeof num + "<br>");

var url = prompt("Enter URL");
var domain = url.replace("www.", "");
document.write(domain + "<br>");

var input1 = prompt("Enter text");
document.write(input1.toUpperCase() + "<br>");

var input2 = prompt("Enter text");
document.write(input2.toLowerCase() + "<br>");

var input3 = prompt("Enter text");
var words = input3.toLowerCase().split(" ");
var titleCase = "";
for (var i = 0; i < words.length; i++) {
  titleCase += words[i].charAt(0).toUpperCase() + words[i].slice(1) + " ";
}
document.write(titleCase + "<br>");

var num2 = 35.36;
var result = num2.toString().replace(".", "");
document.write(result + "<br>");

var a = "3";
var b = "3";
var x = a + b;
document.write(x + "<br>");

var y = a - b;
document.write(y + "<br>");

var username = prompt("Enter username");
var isValid = true;
for (var i = 0; i < username.length; i++) {
  var code = username.charCodeAt(i);
  if (code === 33 || code === 44 || code === 46 || code === 64) {
    isValid = false;
  }
}
if (!isValid) {
  alert("Enter valid username");
}

var bakery = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("Enter item").toLowerCase();
var found = false;
for (var i = 0; i < bakery.length; i++) {
  if (bakery[i] === search) {
    found = true;
  }
}
if (found) {
  alert("Item found");
} else {
  alert("Item not found");
}

var strA = prompt("Enter first string");
var strB = prompt("Enter second string");
if (strA > strB) {
  document.write(strA + " is greater<br>");
} else if (strA < strB) {
  document.write(strB + " is greater<br>");
} else {
  document.write("Both are equal<br>");
}

var password = prompt("Enter password");
var hasAlpha = false;
var hasNum = false;
var startsWithNum =
  password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57;
for (var i = 0; i < password.length; i++) {
  var c = password.charCodeAt(i);
  if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) {
    hasAlpha = true;
  }
  if (c >= 48 && c <= 57) {
    hasNum = true;
  }
}
if (password.length < 6 || !hasAlpha || !hasNum || startsWithNum) {
  alert("Enter valid password");
}

var university = "University of Karachi";
var uniArr = university.split("");
for (var i = 0; i < uniArr.length; i++) {
  document.write(uniArr[i] + "<br>");
}

var userInput = prompt("Enter text");
document.write(
  "Last character: " + userInput.charAt(userInput.length - 1) + "<br>"
);

var sentence = "The quick brown fox jumps over the lazy dog";
var count = sentence.toLowerCase().split("the").length - 1;
document.write(count + "<br>");

var str = "Pakistan";
var vowels = 0;
var consonants = 0;
for (var i = 0; i < str.length; i++) {
  var ch = str[i].toLowerCase();
  if ("aeiou".indexOf(ch) !== -1) {
    vowels++;
  } else {
    consonants++;
  }
}
document.write("Vowels: " + vowels + "<br>");
document.write("Consonants: " + consonants + "<br>");
