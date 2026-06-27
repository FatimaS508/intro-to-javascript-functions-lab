const maxOfTwoNumbers = (x, y) => {
  if (x >= y) {
    return x;
  } else {
    return y;
  }
}

console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));

//ex2
const IsAdult=(number)=>{
    if(number>=18){
        return 'Adult';
    }else{
        return 'minor';
    }
}

console.log('Exercise 2 Result:',IsAdult('20'))

//ex3
function isCharAVowel(char){
    if(char== 'a' || char== 'e' || char == 'i' || char == 'o' || char == 'u'){
        return true;
    }else{
        return false;
    }

}
console.log('Exercise 3 Result:', isCharAVowel("a"));

//ex4
function generateEmail(name, domain){
    return name + '@' +domain;
}
console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));

//ex5 
function greetUser(name, time){
    return `Good ${time}, ${name}`
}

console.log(greetUser('sam','morning'))

//ex6
function maxOfThree(num1,num2,num3){
    return Math.max(num1,num2,num3)
}
console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));

//ex7
function calculateTip(Amount, tip){
    return Amount *(tip/100)
}
console.log('Exercise 7 Result:', calculateTip(50, 20));

//ex8
function convertTemperature(temp,scale){
    if (scale=== 'C'){
        return (temp *9 / 5)+32 //convert
    }else if(scale==='F'){
        return (temp -32)*5 /9
    }else{
        return 'error';
    }
}
console.log('Exercise 8 Result:', convertTemperature(32, "C"));
console.log('Exercise 8 Result:', convertTemperature(32, "F"));


//ex9
function basicCalculator(num1,num2,operation){
    if(operation==='add'){
        return num1+num2
    }else if(operation ==='subtract'){
        return num1-num2
    }else if(operation === 'multiply'){
        return num1*num2
    }else{
        return num1/num2
    }
}
console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));





