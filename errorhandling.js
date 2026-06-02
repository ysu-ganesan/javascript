let a = new Map();

try{
    console.log(a[45]); 
}
catch(error){
    console.log("An error occurred: " + error.message);
    // throw new Error("Custom error message: ");
}
