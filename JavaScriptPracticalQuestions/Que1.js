
let units=parseInt(prompt("Enter the Units Consumed"))

let res=0;

if(units<0){
  console.log("Please Enter Valid Units...")
}

else if(units<=100){
  res=units*2
}

else if(units>100 && units<=200){
  res=units*3
}

else{
  res=units*5
}

let surcharge=0;

if(units>1000){
 surcharge= res*5/100
}

let bill=res+surcharge

console.log("Units Consumed : ",units)
console.log("Units Charge : ",res)
console.log("Surcharge : ",surcharge)
console.log("Final Bill : ",bill)


