console.log("Session 1")
console.log("9">"100");
console.log("console.log('9'>'100') is true cause as the numbers were inside the double quotes , characterwise comparission takes plse .Therefore 9>1 is True")
console.log(9>"100")
console.log("console.log(9>'100') is false cause as the numbers were inside the double quotes , characterwise comparission takes plse .Therefore 9>1 is False")
console.log("5"==5 && "5"===5)
console.log("console.log('5'==5 && '5'===5) is false as AND operator must have all true values")
console.log(null==0)
console.log("both are falsy values")
console.log(undefined==null)
//question 2
//a=+b assigns positive b to a

//question 3
let a=5;
console.log(a=="5");
console.log("console.log(a=='5'); gives true as == is loose equal")

//session 2
//question1
console.log(0 && "hello")
console.log("console.log(0 && 'hello') 0 is falsy value wheras hello is a truthy value therefore we got a falsy value i.e 0")
console.log("world"|| 0)
console.log("console.log('world'|| 0) worls is truthy value and 0 is a falsy value or gives true atleast 1 is true , therefore the op is world")
console.log(null||undefined&& "JS")
console.log("console.log(null||undefined&& 'JS') as falsy or underfined is undefined , undefined and truthy is undefined again . therefore op is undefined")
console.log(" "&&55&&[]&&"done")
console.log("console.log(' '&&55&&[]&&'done'), sall are truthy values , therefore done ia the op")

//question 2
console.log(true && false)
console.log("console.log(true && false) false is printed as && mustve all trues")

//session 3
//quesion 1
console.log("Question 1 in session 3")
let x=10
console.log(x+=5,"prints 15")
console.log(x-=3,"prints 12as 15-3 is 12")
console.log(x*2,"prints 12*2 is 24")

//quesion 3
console.log("Question 3 in session 3")
 let aa=4,b="6",c=2
 console.log(aa+b*c,"first, b*c is taken .i.e 12 and 12+4 gives 16")
 
//question 4
let a1=4,b1="6",c1=2   
console.log(((a1+b1)*c1),"a1+b1 is 46 and 46*c1 is 92")

//question 5
let a2=4,b2="6",c2=2
console.log(a2++ + --c2 + b2,"a2 ++ is ,--c is 1 nd b2 is '6' so 56")

