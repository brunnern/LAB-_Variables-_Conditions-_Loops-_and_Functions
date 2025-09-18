function task_1(){
    // Task #1: Variables
    // a)
    let qtyID = document.querySelector("#qty");
    let qty = prompt("Please enter a number");
    console.log("Quantity input = "+qty);
    // b)
    let percent = prompt("Please enter the percentage");
    console.log("Percent input = "+percent);
    qty = parseInt(qty);
    percent = parseInt(percent);
    let result = qty * (percent/100);
    console.log("Result = "+qty+" x ("+percent+"/100) = "+result);
    qtyID.innerHTML = `Quantity: ${qty}<br>${percent}% of Quantity, ${qty}, is ${result}<br>`;
}

function task_2(){
    // Task #2: Variables & Conditionals
    let gradeID = document.querySelector("#grade");
    let grade = prompt("Enter a grade between 1 and 100");
    grade = parseInt(grade);
    console.log("Grade input = "+grade);
    letterIF = "";
    // if statement
    if (grade >= 91){
        letterIF = "A";
    }
    else if (grade >= 81){
        letterIF = "B";
    }
    else if (grade >=71){
        letterIF = "C";
    }
    else if (grade >= 61){
        letterIF = "D";
    }
    else if (grade <= 60){
        letterIF = "F";
    }
    else{
        alert("You didn't enter a number between 1 and 100");
    }
    console.log("IF = "+letterIF);
    // switch statement
    letterSW = "";
    switch (true){
        case grade > 90:
            letterSW = "A";
            break;
        case grade > 80:
            letterSW = "B";
            break;
        case grade > 70:
            letterSW = "C";
            break;
        case grade > 60:
            letterSW = "D";
            break;
        case grade <= 60:
            letterSW = "F";
            break;
        default:
            alert("You didn't enter a number between 1 and 100");
    }
    console.log("SWITCH = "+letterSW);
    // display results of IF & SWITCH statements
    gradeID.innerHTML = `The grade ${grade} is (a: IF)=${letterIF}, (b: SWITCH)=${letterSW}`;
}

function task_3(){
    // Task #3: Variables and loops
    let profName = prompt("Who are the lines for?");
    console.log("Professor name = "+profName);
    let inputLine = prompt("What is the line?");
    console.log("Line to write = "+inputLine);
    let numLines = prompt("How many lines?");
    console.log("Times the line will repeat = "+numLines);
    // for loop
    let linesF = "";
    for (countF = 1; countF <= numLines; countF++){
        // display output in console
        console.log(`${countF}: ${inputLine}`);
    }
}

function task_4(){
    // commented out for completion of Task #5
    // Task #4: Variables, Loops, DOM
    let profName = prompt("Who are the lines for?");
    console.log("Professor name = "+profName);
    let inputLine = prompt("What is the line?");
    console.log("Line to write = "+inputLine);
    let numLines = prompt("How many lines?");
    console.log("Times the line will repeat = "+numLines);
    let linesID = document.querySelector("#lines4");
    let profID = document.querySelector("#prof4");
    let countW = 1;
    let linesW = "";
    console.log("countW = "+countW);
    console.log("numLines = "+numLines);
    while (numLines >= countW){
        linesW += `${countW}: ${inputLine}<br>`;
        countW++;
    }
    profID.innerHTML = profName;
    linesID.innerHTML = linesW;
}

function task_5(){
    // Task #5: Variables, Loops, DOM, Function
    let profID = document.querySelector("#prof5");
    let profName = prompt("Who are the lines for?");
    console.log("Professor name = "+profName);
    let inputLine = prompt("What is the line?");
    console.log("Line to write = "+inputLine);
    let numLines = prompt("How many lines?");
    console.log("Times the line will repeat = "+numLines);
    const task5 = (numLines) => {
        let linesID = document.querySelector("#lines5");
        let countW = 1;
        let linesW = "";
        console.log("countW = "+countW);
        console.log("numLines = "+numLines);
        while (numLines >= countW){
            linesW += `${countW}: ${inputLine}<br>`;
            countW++;
        }
        linesID.innerHTML = linesW;
    }
    profID.innerHTML = profName;
    // call Task #5 function
    task5(numLines);
}

function task_6(){
    // Task #6: Variables, Loops, Functions
// Requirements:
//      - use a nested loop
//      - call a function from within a loop
//      - create function to display all the times tables from 1 to 12
let DELIMITER = 12;
let productStr = "";
let tablesID = document.querySelector("#tables");
let spaceID = document.querySelector("#space");
let count61 = 1;
let count62 = 1;
let count63 = 1;

const createTables = (factor,DELIMITER) => {
    let product = factor * DELIMITER;
    productStr += `${factor} X ${DELIMITER} = ${product}<br>`;
    tablesID.innerHTML = productStr;
}

const spacerFunc = () => {
    productStr += `<br>--------------------<br>`;
    tablesID.innerHTML = productStr;
}

const allTables = (DELIMITER) => {
    for (let factor3 = 3; count63 <= DELIMITER; count63++){
        for (let factor2 = 2; count62 <= DELIMITER; count62++){
            for (let factor1 = 1; count61 <= DELIMITER; count61++){
                createTables(factor1,count61);
                if (count61 >= DELIMITER){
                    spacerFunc();
                }
            }
            createTables(factor2,count62);
            if (count62 >= DELIMITER){
                spacerFunc();
            }
        }
        createTables(factor3,count63);
        if (count63 >= DELIMITER){
            spacerFunc();
        }
    }
}

allTables(DELIMITER);
}

// Task #7: Hoisting
// a) function
//      Hoisting with a function is when a function is called before the function is declared. 
        hoistFun ();
        function hoistFun(){
            console.log("This is a hoisted function.");
        }
//      It can run successfully but it's dangerous in practice.

// b) variable
//      Hoising with a variable is when a variable is called before the variable is declared. 
        console.log("Hoisted Variable = "+hoistVar);
        var hoistVar = "This is a hoisted variable.";
//      This returns as undefined.

// Explain how the ECMA standards resolved the issue of hoisting.
//      ES6 introduced "let" and "const" keywords to use in place of "var" to provide the option of avoiding hoisting.
//      Using "var" allowed variables to be automatically initialized with "undefined" at the top of the scope.