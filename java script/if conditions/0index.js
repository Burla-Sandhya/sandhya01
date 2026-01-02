/* let result=prompt("enter your total score?");
console.log(result);
if(result==25 ){
    console.log("Excellent");
}else if (result>=20){
    console.log("Good");
 }
 else{
    console.log("Average");
 } */
    let isSeatAvailable = prompt("Is seat available?");
    if (isSeatAvailable.toLowerCase()=="yes"){
        console.log("seat is available");
    let isAgeAbove50 = prompt("Is your age is above 50 years?");
        if(isAgeAbove50 == "yes"){
        console.log("age is above 50");
    let hasAadharcard=prompt("Do you have aadhar card");
        if(hasAadharcard =="yes"){
        console.log("has Aadhar card");
        alert("please come inside the bus");
        }else{
        console.log("but you  don't have aadhar card");
        }   
    }else {
        console.log("but your age is below 50");
    }
    }else {
        console.log("seat is not available");
    
    }
    
    
    