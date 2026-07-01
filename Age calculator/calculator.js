
const button = document.getElementById("buttons")

function calculateAge(){
   const input = document.getElementById("inputen").value;
   const inputen = new Date(input) ;
   let todayDate = new Date();
   let age = todayDate.getFullYear()- inputen.getFullYear();
   const monthDiff = todayDate.getMonth-inputen.getMonth ();
   let par = document.getElementById("par");
   par.textContent = age;
   return;
};