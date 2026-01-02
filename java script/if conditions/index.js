const seatAvailable = document.getElementById("seatAvailable");
 const ageAbove50 = document.getElementById("ageAbove50");
 const hasAadharcard = document.getElementById("hasAadhar");
 const checkButton = document.getElementById("checkStatus");
 const passengerStatus = document.getElementById("status");
 
 checkButton.addEventListener("click", function () {
   let isSeatAvailable = seatAvailable.checked;
   let isAgeAbove50 = ageAbove50.checked;
   let hasAadharCard = hasAadharcard.checked;
   console.log(isSeatAvailable,isAgeAbove50,hasAadharCard);
   let feedback
   if (isSeatAvailable){
       console.log("seat is available");
       feedback=" seat is available";

       if(isAgeAbove50 ){
       console.log("aged above 50");
       feedback=feedback+" aged above 50";

       if(hasAadharCard){
       console.log("has Aadhar card");
       feedback=feedback+" has Aadhar card";
       alert("Please come inside the bus");




      }else{
       console.log("but you  don't have aadhar card");
       feedback=feedback + " but you don't have Aadhar card";

       }   
   }else {
       console.log("but your age is below 50");
       feedback=feedback + " but your age is below 50 years ";

       
   }
   }else {
       console.log("seat is not available");
       feedback = "seat is not available";
   
   }
   passengerStatus.textContent = feedback;
   
  });
