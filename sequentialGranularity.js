const temporalCode = 20240628; 
let number = temporalCode; 
let count = 0;           

while (number !== 0) {
  number = Math.floor(number / 10);  
  count++;  
}

if (count >= 2) {
  console.log("Security Level: Omega");
} else {
  console.log("Security Level: Sigma");
}
