// Username Formatter

//Step 1: Create a variable with extra spaces
let username = "  Joshua C Owuor  ";

//Step 2: Print the original value
console.log("Original username:", `"${username}"`);

//Step 3: Clean the username using .trim()
let cleanusername = username.trim()
console.log("Cleaned username:", `"${cleanusername}"`);

// Step 4: Print the cleaned version in uppercase
console.log("Uppercase username:", cleanusername.toUpperCase());

// Step 5: Print the cleaned version in lowercase
console.log("Lowercase username:", cleanusername.toLowerCase());
