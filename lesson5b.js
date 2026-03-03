// Arrow functions with  parameters 

// Example 1 
const greeting = (name) =>{
    console.log("Hello "+ name)
}

// call the function 
greeting("Achwiti")
greeting("Mbugua")


// Example 2 
const myCounty = (county) =>{
    console.log("My county is " + county)
} 

// call the function 
myCounty("Nairobi")
myCounty("Machakos")


// Example 3 
const addition = (num1, num2) =>{
    let answer = num1 + num2
    console.log("The sum is "+answer)
}

// call the function 
addition(50,100)


// Example 4 
const subtraction =(num1,num2) =>{
    let answer = num2 - num1
    console.log("The difference is "+ answer)
}

// call the function
subtraction(40,160)

// Example  5 
const exponent =(num1) =>{
    let answer = num1**3
    console.log("The cube root is "+ answer)
} 
// call the function 
exponent(9)


// Assign 1 
const trafficlight = (light) =>{
    if (light == "red"){
        console.log("you can cross");
    }
    else if(light == "yellow") {
        console.log("Be cautious while cross");
    }
    else if ( light== "green"){
        console.log("Do not cross the road ");
    }
    else {
        console.log("error")
    }
} 

// call the function 
trafficlight("green")