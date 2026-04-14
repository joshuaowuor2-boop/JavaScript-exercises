// Mini Bio Generator

// Step 1: Create variables
let name = "Joshua C Owuor";
let age = 30;
let country = "Kenya";
let hobbies = ["reading", "singing"];

// Step 2: Combine them into a short bio
let bio = "Greetings, my name is " +name + " . " + 
"I am " + age +" years old and I live in " + country +" . " +
"My hobbies include:" + hobbies.join(", ") +". ";

// Step 3: Pring the bio
console.log(bio);