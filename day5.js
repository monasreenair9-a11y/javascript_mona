//conditional statements
//Question 1
console.log("MAX BW THREE NUMBERS")
let a=50,b=35,c=90
if (a>>b & a>>c){
    console.log(a,"is the maximum number")
}
else if (b>>c & b>>a){
    console.log(b,"is the maximum number")
}
else{
    console.log(c,"is maximum number")
}

//question 3
console.log("EVEN OR ODD")
console.log("Number is even or odd")
let aa=99
console.log(aa)
if (aa%2===0){
    console.log("even")
}
else{
    console.log("odd")
}

//question 2
console.log("LEAP YEAR")
year=2024
if (year%400==0|year%4==0){
    console.log(year,"is leap year")
}
else if(year %100 != 0){
    console.log(year,"is not a leap year")
}
else{
    console.log("not a leap year")
}

//question 4
console.log("ALPHABETS, NUMBERS AND SPECIAL CHARACTERS")
let m='&'

if (m>='A' && m<='Z' |m>='a' && m<='z'){
    console.log(m, "is a Alphabet")
}
else if (m>=0 && m<=9){
    console.log(m, "is a Number")
}
else{
    console.log(m,"is a special character")
}
//question 5
console.log("Triangle")
let a1=80,b1=60,c1=60
if (a1+b1+c1===180){
    console.log("its a triangle")
}
else {
    console.log("not a triangle")
}