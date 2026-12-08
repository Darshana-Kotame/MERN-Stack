const num1Elmt = document.getElementById("num1")
const num2Elmt = document.getElementById("num2")
const resultElmt = document.getElementById("result")

function addition(){
   let  n1 = Number(num1Elmt.value)
   let  n2 = Number(num2Elmt.value)
    let add = n1 + n2 
    console.log(add)
    resultElmt.textContent = add
}


function subtract(){
    let n1=Number(num1Elmt.value)
    let n2=Number(num2Elmt.value)
    let sub =n1 - n2
    console.log(sub)
    resultElmt.textContent = sub
}

const multiply = () =>{
    let n1 = Number(num1Elmt.value)
    let n2 = Number(num2Elmt.value)
    let mul = n1 * n2
    console.log(mul)
    resultElmt.textContent = mul
}

function division(){
    let n1=Number(num1Elmt.value)
    let n2=Number(num2Elmt.value)
    let div =n1 / n2
    console.log(div)
    resultElmt.textContent = div
}

function modulus(){
    let n1=Number(num1Elmt.value)
    let n2=Number(num2Elmt.value)
    let mod =n1 % n2
    console.log(mod)
    resultElmt.textContent = mod
}

function square(){
    let n1=Number(num1Elmt.value)
    let n2=Number(num2Elmt.value)
    let sq =n1 * n1
    console.log(sq)
    resultElmt.textContent = sq
}