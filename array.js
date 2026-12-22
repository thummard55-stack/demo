/*create array and print it
let fruits = ["apple", "banana", "orange", "mango", "grapes"];

console.log(fruits); */

const { rejects } = require("node:assert");
const { error } = require("node:console");
const { resolve } = require("node:dns");
const { valid, compare } = require("semver");
const { message } = require("statuses");

/*create empty array and add elements to it
let num = [];
num[0] = 10;
num[1] = 20;
num[2] = 30;
num[3] = 40;
num[4] = 50;
console.log(num);
*/


/*use the array constructor to create an array
let colors = new Array(4);
console.log(colors); 
console.log(colors.length);
*/

/*access third element of the array
let num=[10, 20, 30, 40, 50];
num[2]=35;
console.log(num);*/

/*replace first and lat alement with x and y respactively
let array=['a', 'b', 'c', 'd'];
array[0]="x";
array[3]="y";
console.log(array);*/

/*use push ,pop,shift and unshift methods to add and remove elements from the array
const fruits = ["apple", "banana", "orange"];
fruits.push("mango");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.shift();
console.log(fruits);

fruits.unshift("kiwi");
console.log(fruits);*/

/*use the splice  method to remove the element from the midddle of the array
let fruits = ["apple", "banana", "orange", "mango", "grapes"];
fruits.splice(2, 1);
console.log(fruits);*/

/*use the slice method to copy the last three elements from the array
let num = [1,2,3,4,5,6];
let lastThree = num.slice(-3);
console.log(lastThree);
*/

/*use the map to create a new array that double the each number in
let numbers = [1, 2, 3, 4,];
let doubled = numbers.map(x => x * 2);
console.log(doubled);   */

/*using the filter to return only odd numbers from the array
let numbers = [ 5, 6,7, 8, 9,];
let oddNumbers = numbers.filter(x => x % 2 !== 0);
console.log(oddNumbers);*/

/*use the reduce the sum of all the numbers in the array
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue);
console.log(sum);*/

/*use find to locat the first number greater than 10 in the array
let numbers = [5, 12, 8, 130, 44];
let firstGreaterThanTen = numbers.find(x => x > 10);
console.log(firstGreaterThanTen);*/

/* use include to check if 9 is in the array
let numbers = [3,6,9,12,];
let includesNine = numbers.includes(9);
console.log(includesNine);*/

/*destructed first two elements from [100,200,300]into variables a and b
let numbers = [100, 200, 300];
let [a, b] = numbers;
console.log(a);
console.log(b);
*/  

/*use destructing with rest to assign the first element to head and rest to tail
let numbers = [1, 2, 3, 4, 5];
let [head, ...tail] = numbers;
console.log(head);
console.log(tail);*/

/*Access the element 42 from this nested array: [[1, 2], [3, 4], [5, [6, 42]]].
let nestedArray = [[1, 2], [3, 4], [5, [6, 42]]];
console.log(nestedArray[2][1][1]);*/

/*use call involk a function greet with an object {name:"mike"} as this
function greet() {
    console.log(`Hello, ${this.name}!`);
  } 

let person = { name: "Mike" };
greet.call(person);*/


/*  use apply involk the same greet function with arguments passed an array.
function greet(greeting ,punctuation) {
    console.log(greeting + ", " + this.name + punctuation);
  } 
  let person = { name: "Mike" };
greet.apply(person, ["Hello", "!"  ]);*/

/*use bind to craetea function bound to {city:"New York"} that logs a message using htis.city
function logCity() {
    console.log("city: " + this.city);
  }
  let cityObj = { city: "New York" };
  let boundLogCity = logCity.bind(cityObj);
  boundLogCity();
*/

/*craete an object with a method that uses this to log the object name
let obj = {
    name: "Alice",
    logName: function() {
        console.log("Name: " + this.name);
    }
};
obj.logName();
*/  

/*demostrate how this behaves differently in an arrow function inside an object method
let obj = { 
    name: "Alice",
    logName: () => {
        console.log("Name: " + obj.name);
    }
};
obj.logName();
 */

/*write a constroctor function that set this.name and logs it using a method
function Person(name) {
    this.name = name;   
    this.logName = function() {
        console.log("Name: " + this.name);
    };
}
let person1 = new Person("Alice");
person1.logName();
*/


//Error handling
/*write a function that uses a try...catch block to parse a json string and log an error if the json is invalid
function parseJSON(jsonString) {
    try {   
        let obj = JSON.parse(jsonString);
        console.log("Parsed object:", obj);

    } catch (error) {
        console.error("Invalid JSON string:", error.message);
    }
}
let jsonString = '{"name": "Alice", "age": 30}';
parseJSON(jsonString);
*/

/*Create a try...catch block to handle a division by zero operation and log a custom error message.
function divide(a, b) {
    try {
        if (b === 0) {
            throw new Error("Denominator cannot be zero.");
        }
        return a / b;
    } catch (error) {
        console.error("Error:", error.message);
    }
}
console.log(divide(10, 2)); 
console.log(divide(10, 0)); 
*/


/*Write a function that attempts to access a property of an undefined object inside a try...catch block and logs the error.
function accessUndefinedProperty() {
    try {
        let obj;
        console.log(obj.property); 
    }

    catch (error) {
        console.error("Error:", error.message);
    }

}
accessUndefinedProperty();
*/

/*Use a try...catch block to handle an array index out-of-bounds error and return a default value if the error occurs.
function getArrayElement(arr, index, defaultValue) {
    try {
        if (index < 0 || index >= arr.length) {
            throw new Error("Index out of bounds.");
        }
        return arr[index];
    } catch (error) {
        console.error("Error:", error.message);
        return defaultValue;
    }

}
let myArray = [10, 20, 30];
console.log(getArrayElement(myArray, 1, "Default Value")); 
console.log(getArrayElement(myArray, 5, "Default Value"));
*/

/*Create a try...catch block to catch an error from a function that performs a risky mathematical operation (e.g., Math.sqrt(-1)).
function riskyOperation() {
    try {
        let result = Math.sqrt(-1); 
        if (isNaN(result)) {
            throw new Error("Cannot compute square root of a negative number.");
        }
        console.log("Result:", result);
    } catch (error) {
        console.error("Error:", error.message);
    }

}
riskyOperation();
*/

/*Create a Promise that resolves with a message after a 2-second delay and log the result using .then.
const delayedPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise resolved after 2 seconds.");
    }, 2000);
});

delayedPromise.then((message) => {
    console.log(message);
});*/

/*write a function taht throw an error if the input is not positive number
function checkPositiveNumber(num) {
    if (typeof num !== 'number' || num <= 0) {
        throw new Error("Input must be a positive number.");
    }
    return num;
}
console.log(checkPositiveNumber(5));
console.log(checkPositiveNumber(-3));
*/

/*create a function that uses throw to reject the input longer than 10 character and handle the error with try...catch
function checkStringLength(str) {
    try {
        if (str.length > 10) {
            throw new Error("Input string is too long. Maximum length is 10 characters.");
        }
        console.log("Input string is valid:", str);
    } catch (error) {
        console.error("Error:", error.message);
    }
}
checkStringLength("Hello");
checkStringLength("This string is definitely too long");*/

/*rite the function that throw a custom error if the user age is less then 18 and logs the error message
function checkUserAge(age) {
    try {
        if (age<18){
            throw new Error("user is underange.age must be 18 or older.");

        }
        console.log("user age is valid:",age)

    }catch(error){
        console.error("Error:",error.message)

    }

    }
    console.log(checkUserAge(20));
    console.log(checkUserAge(15));
*/

/*Use throw to create an error in a function that validates a username (e.g., must contain only letters and numbers).
function validateUsername(username) {
    try {
        const usernameRegex = /^[a-zA-Z0-9]+$/;
        if (!usernameRegex.test(username)) {
            throw new Error("Username must contain only letters and numbers.");
        }
        console.log("Username is valid:", username);
    } catch (error) {
        console.error("Error:", error.message);
    }
}
console.log(validateUsername("User123"));
console.log(validateUsername("User_123"));*/

/*Write a function that throws an error if an array is empty and catches it to return a default message.
function checkArrayNotEmpty(arr) {
    try {
        if (arr.length === 0) {
            throw new Error("Array is empty.");
        }
        console.log("Array is not empty:", arr);
    } catch (error) {
        console.error("Error:", error.message);
        return "Default message: The array is empty.";
    }
}
console.log(checkArrayNotEmpty([1, 2, 3]));
console.log(checkArrayNotEmpty([]));
*/

/*Create a function that throws a new Error object with a custom message and catches it to log the message.
function throwCustomError() {
    try {
        throw new Error("This is a custom error message.");
    } catch (error) {
        console.error("Error:", error.message);
    }
}
throwCustomError();*/

/*rite a function that throws a TypeError if the input is not a string and handles it with try...catch.
function checkStringInput(input) {
    try {
        if (typeof input !== 'string') {
            throw new TypeError("Input must be a string.");
        }
        console.log("Input is a valid string:", input);
    } catch (error) {
        console.error("Error:", error.message);
    }
}
    console.log(checkStringInput("Hello"));
    console.log(checkStringInput(123));
*/

/*Use a RangeError in a function that checks if a number is within a valid range (e.g., 1 to 100) and catches the error.
function checkNumberInRange(num) {
    try {
        if (num < 1 || num > 100) {
            throw new RangeError("Number must be between 1 and 100.");
        }
        console.log("Number is within the valid range:", num);
    } catch (error) {
        console.error("Error:", error.message);
    }
}
    console.log(checkNumberInRange(50));
    console.log(checkNumberInRange(150));
*/


/*Create a custom error class (e.g., ValidationError) and throw it in a function that validates an email address.
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        throw new ValidationError("Invalid email address!");
    }

    return "Email address is valid.";
}


try {
    console.log(validateEmail("meeet@gmail.com"));
    console.log(validateEmail("invalid-email"));
} catch (error) {
    if (error instanceof ValidationError) {
        console.log(`${error.name}: ${error.message}`);
    } else {
        console.log("Unexpected error:", error);
    }
}
*/

/*Write a function that throws a ReferenceError by accessing an undefined variable and catches it to log its name and message.
function handleReferenceError() {
    try {
       
        console.log(undefinedVariable);
    } catch (error) {
        console.log("Error Name:", error.name);
        console.log("Error Message:", error.message);
    }
}


handleReferenceError();*/

/*Write a function that uses a try...catch block to parse a JSON string, throws a custom SyntaxError if invalid, and logs the error details.

class CustomSyntaxError extends SyntaxError {
    constructor(message) {
        super(message);
        this.name = "CustomSyntaxError";
    }
}

function parseJSON(jsonString) {
    try {
        const result = JSON.parse(jsonString);
        console.log("Parsed JSON:", result);
        return result;

    } catch (error) {
        throw new CustomSyntaxError("Invalid JSON string: " + error.message);
    }
}


try {
    parseJSON('{"name": "John", "age": 25}');
    parseJSON('{"name": "John", "age": }');
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}
*/

/*Create a function that validates user input (e.g., must be a number between 0 and 10), throws a RangeError if invalid, and catches it to return a default value.
function validateInput(input) {
    try {
        if (typeof input !== "number" || input < 0 || input > 10) {
            throw new RangeError("Input must be a number between 0 and 10.");
        }

        console.log("Valid input:", input);
        return input;

    } catch (error) {
        if (error instanceof RangeError) {
            console.log("Error Name:", error.name);
            console.log("Error Message:", error.message);
            return 5; 
        }

        throw error;
    }
}


console.log(validateInput(7));   
console.log(validateInput(15));  
console.log(validateInput(-2)); 
console.log(validateInput("abc")); 
*/

/*Write a function that attempts to fetch data (simulated with a function) using try...catch, throws a custom error if the data is null, and logs the error message.

class DataError extends Error {
    constructor(message) {
        super(message);
        this.name = "DataError";
    }
}


function fetchData() {
    return null;
}


function getData() {
    try {
        const data = fetchData();

        if (data === null) {
            throw new DataError("Data not found!");
        }

        console.log("Fetched Data:", data);
        return data;

    } catch (error) {
        console.log("Error Name:", error.name);
        console.log("Error Message:", error.message);
    }
}


getData();
*/

/*Use a try...catch block to handle an async function that throws a TypeError for invalid input and logs the error’s stack trace.

async function validateInput(input) {
    if (typeof input !== "string") {
        throw new TypeError("Input must be a string!");
    }

    return `Valid input: ${input}`;
}


async function handleError() {
    try {
        const result = await validateInput(123);
        console.log(result);

    } catch (error) {
        console.log("Error Name:", error.name);
        console.log("Error Message:", error.message);
        console.log("Stack Trace:", error.stack);
    }
}


handleError();*/

/*Create a function that processes an array, throws a custom error class if the array contains non-numbers, and catches it to log the error’s name and message.

class InvalidArrayError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidArrayError";
    }
}


function processArray(arr) {
    try {
        for (let item of arr) {
            if (typeof item !== "number") {
                throw new InvalidArrayError(
                    "Array contains non-numeric values!"
                );
            }
        }

       
        const result = arr.map(num => num * 2);
        console.log("Processed Array:", result);
        return result;

    } catch (error) {
        console.log("Error Name:", error.name);
        console.log("Error Message:", error.message);
    }
}

processArray([1, 2, 3, 4]);
processArray([1, "hello", 3, 4]);
*/


//Asynchronous 
/*Write a function that accepts a callback and invokes it after a 1-second delay with a message.
function delaymessage(callback){
    setTimeout(()=>{callback("hello, this message display after 1-second");},1000);
}

function displaymessage(message){
    console.log(message);
}

delaymessage(displaymessage);*/

/*Create a function that processes an array of numbers, passing each number to a callback to triple it and return the new array.

function processArray(arr, callback) {
    const result = [];

    for (let num of arr) {
        result.push(callback(num));
    }

    return result;
}


function triple(num) {
    return num * 3;
}


const numbers = [1, 2, 3, 4, 5];

const newArray = processArray(numbers, triple);

console.log("Original Array:", numbers);
console.log("Tripled Array:", newArray);*/

/*Write a callback-based function to simulate fetching user data (e.g., { id: 1, name: "User1" }) after a delay.

function fetchuserdata(callbakc){
    setTimeout(()=>{const user={
        id:1,
        name:"user1"
    };
    callbakc(user);
    },2000);
}

function displayuser(user){
    console.log("user data:",user);
}

fetchuserdata(displayuser);*/

/*Create a chain of three callback functions that execute in sequence, each adding a message to the previous result.

function first(callback){
    let result= "hello";
    callback(result);
}

function second(message,callback){
    let result = message + " world";
    callback(result);
    
}

function third(message,callback){
    let result = message+ " !";
    callback(result);

}

first (function(result1){
    console.log("first",result1);

    second(result1,function(result2){
        console.log("second",result2);
   

    third(result2,function(result3){
        console.log("third",result3);
    });
    });
});
*/

/*Simulate a file read operation with a callback that handles errors (e.g., return an error for invalid files).
function readFile(filename, callback) {
    setTimeout(() => {
        if (filename !== "data.txt") {
            callback(new Error("File not found!"), null);
        } else {
            const content = "Hello! This is sample file content.";
            callback(null, content);
        }
    }, 1000);
}

function handleFile(error, data) {
    if (error) {
        console.log("Error:", error.message);
    } else {
        console.log("File Content:", data);
    }
}


readFile("data.txt", handleFile);
readFile("invalid.txt", handleFile);*/

//Promise Method

/*Create a Promise that resolves with a message after a 2-second delay and log the result using .then.
const mypromise = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("promise resolved after 2 second.");
    },2000);

});
mypromise.then((message)=>{
    console.log(message);
});
*/

/*Write a Promise that rejects with an error if the input is not a number, and handle the error with .catch.


function checkNumber(input) {
    return new Promise(function(resolve, reject) {

        if (typeof input !== "number") {
            reject("Input must be a number!");
        } else {
            resolve("Valid number: " + input);
        }

    });
}

checkNumber("hello").then(function(result){
    console.log(result);
})
.catch(function(error){
console.log("error:",error.message);
});

checkNumber(25).then(function(result){
    console.log(result);
})
.catch(function(error){
console.log("error:",error.message);
});
*/

/*Chain multiple .then calls to perform sequential operations (e.g., add 10, then multiply by 2) on an initial Promise value.
const promise =new Promise((resolve,reject)=>{
    const number=5;
    resolve(number);
});

promise.then((value)=>{
    return value+10;
})
.then((value)=>{
    return value*2;
})
.then((value)=>{
    console.log("final value",value)
});*/

/*Use .finally to log a completion message regardless of whether a Promise resolves or rejects.

const promise = new Promise((resolve,reject)=>{
    const success=true;
    if(success){
        resolve("operation completed successfully");
    }
        else{
            reject("operation is failed");
        }
    
});

promise.then((value)=>{
     console.log(value);
})
.catch((error)=>{
    console.log("Error:",error);
})
.finally(function(){
    console.log("promise execution completed");
});*/

/*Use Promise.all to handle three Promises (e.g., resolving with numbers) and log their combined results.
const promise1=new Promise((resolve,reject)=>{
    resolve(10);
});

const promise2=new Promise((resolve,reject)=>{
    resolve(20);

});

const promisew3 = new Promise((resolve,reject)=>{
    resolve(30);
});

Promise.all([promise1,promise2,promisew3])
.then((value)=>{
    console.log("combined value:",value);
})
.catch((error)=>{
    console.log("Error",error)
});
*/

/*Write an async function that awaits a Promise resolving with a message after a 1-second delay and logs it.

const mypromise=new Promise((resolve,reject)=>{
    setTimeout(()=>{
    resolve("promise resolve successfully");
},1000);
});

async function displaymessage(){
const result = await mypromise;
console.log(result);
    
}
displaymessage();*/


/*Create an async function to fetch user data (simulated with a Promise) and log the result using await.
function fetchUserData() {
    return new Promise(function(resolve, reject) {

        setTimeout(function() {
            const user = {
                id: 1,
                name: "User1",
                age: 25
            };

            resolve(user);

        }, 1000);

    });
}
async function getUserData() {
    const result = await fetchUserData();

    console.log("User Data:", result);
}
getUserData();*/

/*Use await to chain two Promises sequentially, where the second Promise depends on the result of the first.
function firstpromise(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(10);

        },1000);
    });
}
 function secondpromise(value){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(value*2);
        },1000);
    });
 }


async function performoperation(){
    const result1= await firstpromise();
    console.log("fist promise:",result1);

    const result2=  await secondpromise(result1);
    console.log("second promise:",result2);
    
}


performoperation();
*/

/*Write an async function that fetches multiple pieces of data (using Promise.all and await) and logs the results.

function fetchuser(){
    return new Promise((resolve,rejects)=>{
        setTimeout(()=>{
            resolve({id:1, name:"user1"});
        },1000);
    });
}
function fetchproduct(){
    return new Promise((resolve,rejects)=>{
        setTimeout(()=>{
            resolve({id:101, name:"laptop"});
        },1500);
    });
}

function fetchorder(){
    return new Promise((resolve,rejects)=>{
        setTimeout(()=>{
            resolve({id:201, name:"mobile"});
        },2000);
    });

}

async function fetchall(){
    try{
        const result = await Promise.all([
            fetchuser(),
            fetchproduct(),
            fetchorder()
        ]);
        console.log("user data:",result[0]);
        console.log("product:",result[1]);
        console.log("order:",result[2]);
    }
    catch(error){
        console.log("Error:",error); 
            
        }
    };
    
    
    
fetchall();
*/


/*Create an async function that simulates loading a resource and returns its content after a delay.
async function loadResource() {

   
    const result = await new Promise(function(resolve, reject) {

        setTimeout(function() {
            resolve("Resource loaded successfully!");
        }, 2000);

    });

    return result;
}


loadResource()
.then(function(value) {
    console.log(value);
})
.catch(function(error) {
    console.log("Error:", error);
});
*/

/*Write an async function with a try-catch block to handle a Promise rejection and log the error message.
function getdata(){
    return new Promise((resolve,rejects)=>{
        rejects(new Error("failed to fetch data"));
    });
}

 async function fetchdata(){
try{
    let result = await getdata();
    
        console.log(result);
    }
    catch(error){
        console.log(error);
    }
    
}
    
fetchdata();*/

/*Create a Promise-based function that throws an error for invalid input and handle it using .catch.
function checkinput(num){
    return new Promise((resolve,rejects)=>{
        if(typeof num !== "number" || num <= 0){
            rejects(new Error("invalide input please enter a positive number"));
        }else{
            resolve("valide input:" + num);
        }
    });
}

checkinput(-5)
.then((result)=>{
    console.log(result);
})
.catch((error)=>{
    
    console.log(error.message);    
    
});

checkinput(10)
.then((result)=>{
    console.log(result);
})
.catch((error)=>{
    
    console.log(error.message);    
    
});
*/

/*Use try-catch in an async function to handle errors from multiple awaited Promises.

function getuser(){
    return new Promise((resolve,rejects)=>{
        setTimeout(()=>{
        resolve("user data fetch successfully");
    },1000);
    });
}

function getproduct(){
    return new Promise((resolve,rejects)=>{
        setTimeout(()=>{
        rejects(new Error("failed to fetch product"));
    },2000);
});
}

function getorder(){
    return new Promise((resolve,rejects)=>{
        setTimeout(()=>{
            resolve("order fetch successfully");
        },1500);
    });
}


async function fetchall(){
    try{
        let user = await getuser();
        console.log(user);
        let product = await getproduct();
        console.log(product);
        let order = await getorder();
        console.log(order);
    }
    catch(error){
        console.log("Error",error.message);
    }
}

fetchall();
*/

/*Write a callback-based function that passes an error to the callback if input is invalid, and handle it in the callback.
function checkinput(num,callback){
    if(typeof num !== "number" || num <=0){
        callback(new Error("invalide input! plaese enter positive number"));
    }else{
        callback(null, "valid input:" + num);
    }
}

function handleresult(error,result){

    if(error){
        console.log("error:",error.message);
    }else{
        console.log(result);
    }
}

checkinput(10,handleresult);
checkinput(-2,handleresult);
checkinput("hello",handleresult);
*/

/*Combine Promise.all with try-catch to handle errors from one or more failing Promises.
function promise1() {
    return new Promise((resolve, reject) => {
        resolve("Promise 1 completed");
    });
}

function promise2() {
    return new Promise((resolve, reject) => {
        reject(new Error("Promise 2 failed"));
    });
}

function promise3() {
    return new Promise((resolve, reject) => {
        resolve("Promise 3 completed");
    });
}

async function handlePromises() {
    try {
        const results = await Promise.all([
            promise1(),
            promise2(),
            promise3()
        ]);

        console.log("Results:", results);

    } catch (error) {
        console.log("Error:", error.message);
    }
}
handlePromises();
*/

/*Use setTimeout to log a message after a 3-second delay.
 setTimeout(()=>{
    console.log("this message appiar after 3 second");
 },3000);
*/

/*Create a function that uses setInterval to increment a counter every second and log it.
function startcounter(){
    let count=0;
    setInterval(()=>{
        count++;
        console.log("counter:",count);
    },1000);
}
startcounter();
*/

//Write a function that uses setTimeout to simulate a delayed API call returning data
function fetchdata() {
    console.log("fetching data...");
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 1,
                course: "javascript"
            });
        }, 1000);
    });
}
fetchdata().then((data) => {
    console.log("API Response:", data);
});

