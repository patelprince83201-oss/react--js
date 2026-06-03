   
    

            //(# Phase 2 — Arrays & Objects (VERY IMPORTANT))


// let arry = [ 20,40,50];
// console.log(arry);

// let data = [10,20,30];
// let adddata = data.push(60,70);
// console.log(data)

// let sumnum = [ 1,2,3,4,5,5];
// let removelast = sumnum.pop();
// console.log(sumnum)

// let num = [ 20,30,40,50,60];
// let addfirstele = num.unshift(111);
// console.log(num)

// let num = [2,3,2,1,31,888];
// let removefristele = num.shift();
// console.log(num)

// let data = [ 2,3,4,5,6,7];
//  data.splice(2,2,22 )
// console.log(data)

// let data = [ 30,31,32,33,34];
// let selrct =data.slice(0 , 2);
// console.log(selrct)

// const student = [ 'prince','meet', 'raj'];
// const marks = [22,49,60];
// const present = [ 99, 0, 79];
// let join = student.concat(marks,present);
// console.log(join)


                               // imp methods

// let array = [ 30,40,50];
// array.forEach((e)=>{
//     console.log( e*2) 
// })
// console.log(array)


// let array =[ 20,320,3203,40];
// let dobel = array.map((item)=>{
//     return item*2;
// })
// console.log(dobel)

  
// let array = [ 30,20,50,10,50 ,60,9];    //use:find() is an array method in JavaScript used to get the first element that matches a condition.
// let bigdata = array.find((e)=>{
//       return e > 40 ;                   //ans :50 its retun only one
// })
// console.log(bigdata)


// let array= [ 20,30,40];           //Does at least one element satisfy the condition?”
// let small = array.some((e)=>{
//      return e >  10;                //ans: true
// })
// console.log(small)


// let array =[40,20,1,60,70];     //ckeck all element match acoding to condition if one elemnt not match then retun false

// let onlyeven = array.every ((e)=>{
//      return  e%2 === 0;               //flase becouse 1 is not even num
// })
// console .log(onlyeven)



// let marks = [90,88,70,56];    //its takes two parameter (res,curr)

// let reducestyle = marks.reduce((res,curr)=>{
//     return res + curr/4;
// })
// console .log(reducestyle)



                           //   (* sort)


// let ascendingorder = [10,90,30,503,522,11];
// let data = ascendingorder.sort((a,b)=>{
//     return a-b;                       //a-b karo to Ascending order ma deta set thay
// })
// console .log(data)


// let decendingorder = [10,90,30,503,522,11];
// let res = decendingorder.sort((a,b)=>{
//     return b -a ;                       //a-b karo to decendingorder order ma deta set thay
// })
// console .log(res)


// let student = [
//     {name :'prince',age:22},         use in a obj    
//     {name : 'meet',age:20},
// ];

// student.sort((a,b)=>{
//     return a.age - b.age;
// })
// console .log(student)


console.log(a);    
import a from "./Async js.js";           // defult ecport

import {array} from "./Async js.js";           //named export 
console.log(array);
