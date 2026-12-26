let genderType = "female";

function printGender() {
let color = "brown";
 
  if (genderType.startsWith("female")) {

    let color = "red";
   
    console.log("Color inside if-block:", color);
  }

  console.log("Color outside if-block:", color); 
}

printGender();
console.log("Global genderType:", genderType);


console.log("\n--- After changing genderType to 'male' ---");
genderType = "male";
printGender();
console.log("Global genderType:", genderType);