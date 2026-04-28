// ============================================
// JavaScript String Methods - Complete Guide
// ============================================

// 1. toUpperCase()
// Definition: Converts all letters to uppercase
// Syntax: string.toUpperCase()
// Use: Case-insensitive comparison, formatting text

let username = "john_doe123";
let uppercaseUsername = username.toUpperCase();
console.log("toUpperCase() Example:");
console.log("Original:", username);      // john_doe123
console.log("Uppercase:", uppercaseUsername); // JOHN_DOE123
console.log("");

// Common Mistake: Forgetting strings are immutable!
// WRONG: username.toUpperCase(); console.log(username); // Still "john_doe123"
// RIGHT: username = username.toUpperCase();

// Practice: Convert "user@example.com" to uppercase
let email = "user@example.com";
console.log("Practice 1 - Email uppercase:", email.toUpperCase());
console.log("");


// 2. toLowerCase()
// Definition: Converts all letters to lowercase
// Syntax: string.toLowerCase()
// Use: Normalizing user input, case-insensitive checks

let greeting = "HELLO WORLD";
let lowercaseGreeting = greeting.toLowerCase();
console.log("toLowerCase() Example:");
console.log("Original:", greeting);         // HELLO WORLD
console.log("Lowercase:", lowercaseGreeting); // hello world
console.log("");

// Practice: Convert "ADMIN@COMPANY.COM" to lowercase
let adminEmail = "ADMIN@COMPANY.COM";
console.log("Practice 2 - Admin email lowercase:", adminEmail.toLowerCase());
console.log("");


// 3. trim()
// Definition: Removes whitespace from both ends of a string
// Syntax: string.trim()
// Use: Cleaning user input, removing accidental spaces

let messyName = "   John Doe   ";
let cleanName = messyName.trim();
console.log("trim() Example:");
console.log("Original (with spaces):", JSON.stringify(messyName)); // "   John Doe   "
console.log("Trimmed:", JSON.stringify(cleanName));               // "John Doe"
console.log("");

// Common Mistake: trim() only removes from START and END, not middle!
// "  John   Doe  ".trim() gives "John   Doe" (middle spaces remain)

// Practice: Trim "   password123   " and store in variable
let passwordInput = "   password123   ";
let trimmedPassword = passwordInput.trim();
console.log("Practice 3 - Trimmed password:", JSON.stringify(trimmedPassword));
console.log("");


// 4. slice()
// Definition: Extracts a section of a string and returns it as new string
// Syntax: string.slice(startIndex, endIndex)
// Use: Getting substrings, extracting parts of text

let fruit = "Apple, Banana, Cherry";
let extracted = fruit.slice(7, 13);
console.log("slice() Example:");
console.log("Original:", fruit);        // Apple, Banana, Cherry
console.log("Slice(7, 13):", extracted); // Banana
console.log("");

// Negative indices count from end
let lastFive = fruit.slice(-6);
console.log("Slice(-6):", lastFive); // Cherry
console.log("");

// Practice: Extract "Banana" from "Apple, Banana, Cherry" using slice
// Already done above! Try different indices
let firstWord = fruit.slice(0, 5);
console.log("Practice 4 - First word:", firstWord); // Apple
console.log("");


// 5. substring()
// Definition: Returns the part of string between start and end indices
// Syntax: string.substring(startIndex, endIndex)
// Use: Similar to slice() but swaps reversed indices, doesn't accept negatives

let text = "JavaScript is fun";
let part = text.substring(0, 10);
console.log("substring() Example:");
console.log("Original:", text);       // JavaScript is fun
console.log("Substring(0, 10):", part); // JavaScript
console.log("");

// If start > end, substring() swaps them automatically
let swapped = text.substring(4, 0);
console.log("Substring(4, 0):", swapped); // Java (indices swapped)
console.log("");

// Practice: Get "is" from "JavaScript is fun"
let isWord = text.substring(11, 13);
console.log("Practice 5 - Extract 'is':", isWord);
console.log("");


// 6. replace()
// Definition: Searches for a value and returns new string with replacement
// Syntax: string.replace(searchValue, newValue)
// Use: Find-and-replace, updating text, fixing typos

let sentence = "I love cats. Cats are cute.";
let newSentence = sentence.replace("cats", "dogs");
console.log("replace() Example:");
console.log("Original:", sentence);            // I love cats. Cats are cute.
console.log("Replace first 'cats':", newSentence); // I love dogs. Cats are cute.
console.log("");

// replace() only replaces FIRST occurrence
let allDogs = sentence.replace(/cats/gi, "dogs"); // Using regex for global+case-insensitive
console.log("Replace all 'cats' (regex):", allDogs);
console.log("");

// Practice: Replace "Hello" with "Hi" in "Hello, Hello, Hello!"
let repeated = "Hello, Hello, Hello!";
let oneReplacement = repeated.replace("Hello", "Hi");
console.log("Practice 6 - Replace first only:", oneReplacement); // Hi, Hello, Hello!
console.log("");


// 7. includes()
// Definition: Checks if string contains specified text, returns true/false
// Syntax: string.includes(searchValue, position)
// Use: Validation, searching, conditional checks

let message = "Welcome to our website";
let hasWelcome = message.includes("Welcome");
let hasGoodbye = message.includes("Goodbye");
console.log("includes() Example:");
console.log("String:", message);
console.log("Includes 'Welcome'?", hasWelcome);   // true
console.log("Includes 'Goodbye'?", hasGoodbye);   // false
console.log("");

// Case-sensitive
let caseTest = "Hello".includes("hello"); // false
console.log("'Hello'.includes('hello')?", caseTest);
console.log("");

// Practice: Check if "user@domain.com" contains "@"
let email2 = "user@domain.com";
let hasAtSymbol = email2.includes("@");
console.log("Practice 7 - Has '@'?", hasAtSymbol); // true
console.log("");


// 8. indexOf()
// Definition: Returns index (position) of first occurrence of text, or -1 if not found
// Syntax: string.indexOf(searchValue, startPosition)
// Use: Finding position, validating format, extracting substrings

let phrase = "Find the word cat in this sentence";
let position = phrase.indexOf("cat");
console.log("indexOf() Example:");
console.log("String:", phrase);
console.log("Index of 'cat':", position); // 10
console.log("");

// Returns -1 if not found
let notFound = phrase.indexOf("dog");
console.log("Index of 'dog':", notFound); // -1
console.log("");

// From a specific starting position
let secondE = phrase.indexOf("e", 11); // Search for 'e' starting at index 11
console.log("Second 'e' after index 11:", secondE);
console.log("");

// Practice: Find index of "@" in "contact@example.com"
let email3 = "contact@example.com";
let atIndex = email3.indexOf("@");
console.log("Practice 8 - Index of '@':", atIndex);
console.log("");


// 9. split()
// Definition: Splits string into array using separator
// Syntax: string.split(separator, limit)
// Use: Parsing CSV, breaking sentences into words, tokenizing

let csv = "apple,banana,cherry";
let fruitsArray = csv.split(",");
console.log("split() Example:");
console.log("Original:", csv);
console.log("Split by comma:", fruitsArray); // ['apple', 'banana', 'cherry']
console.log("");

// Split into characters (empty string separator)
let chars = "hello".split("");
console.log("Split 'hello' into characters:", chars); // ['h','e','l','l','o']
console.log("");

// Limit parameter - only get first 2 items
let limited = csv.split(",", 2);
console.log("Split with limit 2:", limited); // ['apple', 'banana']
console.log("");

// Practice: Split "red,green,blue,yellow" into array and get first color
let colors = "red,green,blue,yellow";
let colorsArray = colors.split(",");
console.log("Practice 9 - All colors:", colorsArray);
console.log("First color:", colorsArray[0]);
console.log("");


// 10. concat()
// Definition: Joins two or more strings together
// Syntax: string.concat(string2, string3, ...)
// Use: Building dynamic strings, combining text parts

let firstName = "John";
let lastName = "Doe";
let fullName = firstName.concat(" ", lastName);
console.log("concat() Example:");
console.log("First:", firstName);
console.log("Last:", lastName);
console.log("Full name:", fullName); // John Doe
console.log("");

// Multiple concatenations
let result = "Hello".concat(", ", "world", "!");
console.log("Multiple concat:", result); // Hello, world!
console.log("");

// Modern alternative: template literals or + operator
let modernName = `${firstName} ${lastName}`;
console.log("Template literal:", modernName);
console.log("");

// Practice: Concat "file" + ".txt" = "file.txt"
let baseName = "file";
let extension = ".txt";
let filename = baseName.concat(extension);
console.log("Practice 10 - Filename:", filename);
console.log("");


// ============================================
// SUMMARY
// ============================================
console.log("================ SUMMARY ================");
console.log("1. toUpperCase() - makes ALL CAPS");
console.log("2. toLowerCase() - makes all lowercase");
console.log("3. trim() - removes spaces from START and END");
console.log("4. slice() - extracts substring (accepts negatives)");
console.log("5. substring() - extracts substring (swaps if start > end)");
console.log("6. replace() - replaces first match (use regex for all)");
console.log("7. includes() - checks if contains (true/false)");
console.log("8. indexOf() - finds position (-1 if not found)");
console.log("9. split() - breaks into ARRAY");
console.log("10. concat() - joins strings together");
console.log("==========================================");
