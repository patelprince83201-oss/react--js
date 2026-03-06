// arithamatic 

// let a = 3;      /*exponsiation ma word 3  ne 4 var maltipication karva  ma avase*/
// let b =4;

// console.log(a** b)    /*3*3*3*3 =81*/


// let a =10;
// let b = 33;

// console.log("divicion", a/b)



// let a  =5;
// let b  =2;

// let output = a%b;
// console.log(output)


// let a =10;
// a++;

// console.log(data)


    // let a =10;
    // a--;
    // console.log(a)


                                // assigement oprater 

// let a = 2;      2 ni value "a" ma ashani thay che 


// let a = 20;
//  let b = 10;

//  let plusequalto = a+=b;        /*20+10 =30*/ 
//  console.log(plusequalto)

// let a = 50;
// let b =39;

// let subqualto = a -= b;
// console.log(subqualto)


// let a= 10;
// let b = 30;

// let maltiplayequalto = a *= b;
// console.log( " maltiplayequalto :",maltiplayequalto )
// 

// let a = 10;
// let b =49;

// let divqualto = a /= b;
// console.log(divqualto)


// let a =2;

// let data =a**=4;
// console.log(data)



// let a = 10;
//  let b = 20;
//  let pasentagequalto = a %= b;
//  console.log(pasentagequalto)



// let a = 10;
//  a &&=  5;
//  console.log (a)
 

//     let a = 0 ;
//     a ||= 11;
// console.log ( a)

// let  n  ;
// n ??= 20;
// console.log(n)

                        //  comparition oparaters


// let a = 22 ;
// let b = 23;
//  let compered  = ( a== b);
//  console.log( compered)          /* retunrn a false or true ans*/


//  let  a = "3" ;
//  let b = 3;
 
//  let tripalequalto = ( a === b);
//  console.log('tripalequalto',tripalequalto )


// let n = 33;
// let b  = 3;

// let notequalto = ( n != b);    /* check kare che ke value sem che ke nay and che sem to flase app se naker  true*/
// console.log( notequalto)


// let n  = "33";
// let p =44;

// let comparition = ( n !== p);      /*!== is checek the  num is sem type as well as sem value or not*/
// console.log( comparition);


// let a = 20;
// let b = 2;

// let lesthen = a < b;         /*its check  20 aa 2 karta nana che*/
// console.log(lesthen)          /*flase*/


// let a = 50;
// let b =20;

// let grenterthen = b > a;    /*its check ke  20 a 50  karta mota che*/
// console.log( grenterthen)



// let a =10;
// let b =10;

// let lessthenquelt = a <= b;    /*<= aa be sem value ne compere karta true ape che jayre only < use karva thi be sem value ma flase male che*/
// console.log(lessthenquelt)

// let a = 20;
// let  b = 22;
// let gretnerthenequalto =a >= b ;
// console.log(gretnerthenequalto )


                            //  end the oppreters



// reall life exampals


// 1 . check student attendance


let student =[ "raj",'hetvang',"dimpal","mahima","areyan","prince"];
 
 for (let i=0;  i < student.length; i++){
    console.log (`${student[i]} roll.no ${i}`)
 }


// 2 . print the days  of  week

// let days =["monday","tusday","thasday","wenesday","frieday","seterday","sunday"];

// for( let i = 0; i< days.length; i++){

//     console.log(days[i],i)
// }


// while loop

//   let student =[ "raj",'hetvang',"dimpal","mahima","areyan","prince"];
// let i = 0;
//   while( i < student.length){
//     console.log(`${student[i]} roll.no : ${i}`)
//     i++;
//   } 


// let days =["monday","tusday","thasday","wenesday","frieday","seterday","sunday"];
// let i = 0;

// while ( i < days.length){
//     console.log (`day: ${days[i]} ${i} `);
//     i++;
// }


            // for of loop



// let days =["monday","tusday","thasday","wenesday","frieday","seterday","sunday"];

// let day = 0;

// for( day of days){
//     console.log (`${day}` )

// }


            // for in loop

// let days ={
//      day1 : 'monday',
//      day2 : "tusday",
//      day3 : "thusday",
//      day4 : "wenesday",
//      day5:"friday",
//      day6:"seterday", 
// }

// for(let day in days){
//     console.log( day, days[day])
// }

                //   reat 1
// let shopingbill =[100,500,300,4000,300];

//     let totelbil = shopingbill.reduce((res,curr)=>{
//         return res + curr;
//     })
//     console.log(` totel beil : ${totelbil}`)
 

            //   reat 2
// let shopingbill =[100,500,300,4000,300];
// let totel =0;

// for( let i =0; i<shopingbill.length; i++){
//     totel = totel + shopingbill[i];
// }
// console.log(`your beil : ${totel}`)

// setTimeout(() => {
//     console.log("Thank you for the shopping ","please visit agean.")
// }, 1000 );


// let marks =[60,70,40,40,30,40];

//  for(let i=0; i<marks.length; i++){
//     if( marks[i] >= 50){
//         console.log("stdent",i,"pass");
//     }else{
//         console.log("stdent",i,"fail");
//     }
//  }

// let employe = [ "prince", "mansi","jaydeep"]
// let salery = 35000;

// for(let i = 0; i<= employe.length; i++){
//     console.log (`emaploye name: ${employe[i]} salery : ${salery}`)
// }


// for ( let  bettry=100; bettry >=0; bettry -= 10 ){
//     console.log( "Bettry :",bettry + "%");
// }

//  for(let level = 1 ; level  <= 7 ; level++){
//     console.log(` GAME LEVEL : ${level}`)
//  }

//  for(let traficcounter=1;  traficcounter <= 125; traficcounter++){
//     console.log("traficcounter : ",traficcounter)
//  }
 
            //   while loop



// let totelbeil = [ 400,300,243,333,999];

// let totel = 0 ;
// let i = 0;

// while ( i < totelbeil.length){
//     totel = totel + totelbeil[i ]
//     i++;
// }
// console.log( "youe  totel beil",totel)


// let marks =[30,60,50,60,70];
// let i = 0;

// while (  i < marks.length){
//     if( marks[i] > 50){
//         console .log(`${marks[i]}  pass  `)
//     }else{
//         console.log (`${marks[i]}  fail  `)
//     }
//     i++;
// }



                                            // function reallife based



//     console.log("making tea processce")
//     setTimeout(() => {
//         function makingtea(params) {
//     console .log("step 1:","bloed whater")
//     console.log ("step 2:","add prson ccoding add tea")
//     console.log("step 3:",'add a milke')
//     console.log( "step 4:",'add zinzer pest')
//     console.log('complted and drink it')
    
// }
// makingtea()
//     }, 1000);      



// function countthebileamount (price,quntity){
//     return price * quntity;
// }

// let amount  = countthebileamount(50,5);
// console.log("countthebileamount :",amount)


// function voting( age) {
//     if(age > 18 && age < 90){
//         console.log(`your age is ${age}. you can vote`)
//     }else{
//         console.log(`your age is ${age}. you can not vote `)
//     }
    
// }

// let reslut = voting(99);
// console.log (reslut)



// function widtadwro(belence ,amount) {
//     if( amount <= belence){
//     return `your amount : ${amount} Withdrawal successful`
//     }else{
//         return " amount is lesten belence"
//     }   
// }

// let ATM  = widtadwro(50000,400000);
// console.log(ATM)


// function angalonepassword(pass) {
//     if( pass === "angal1@.come"){
//         console.log ("ragister your account")
//     }else{
//         console.log("some  thig wrong")
//     }
    
// }

// let chekcpass = angalonepassword("angal1@.come");
// console.log (chekcpass)


                                        // Object real ilf exampal

                                




//     let person1 ={
//     firstname : "rajdeep",
//     lastname : "patel",
//     age:33,
//     post:"PSI ",

// }


// let person2 ={
//      firstname : "mahenama",
//     lastname : "rana",
//     age:22,
//     post:"constebel "
// } 

// console.log (person1)
// console.log(person2)



// let carblueprint = { 
//     carname : "swift ",
//     color :"black,blue,red",
//     avarage : '30avag',

//    carname(name){
//         this.name =name;
//    }
// }
// console.log(carblueprint)

// carblueprint.carname("tata")


// let mansi = {
//      prince (){
//         console.log("data sic")
//      }

// }
// console.log(mansi)


// let shoppingcartslist ={
//     items :["banann","bateka","lichi","painapeal"],

//     toteltems() {
//          return this.items .length
//     }
// }
// console.log(shoppingcartslist.length);

      
// let ios  ={
//    name:"Apple",
//    prossejer:'ios',

//    call(){     
//       console .log("emargence calling...")
//    }

// }

// console .log(ios)


                              //   for of loop



                              // let dailyrutine = ["gym","study","waking"];

// for ( daily of dailyrutine){
//    console.log ( daily)
// }



// let name = "raju";

// for(let nam of name ){
//    console.log(nam)
// // }


// let num =[10,20,30,40];

// let sum =0;

// for(let number of num){
//     sum += number;
// }
// console.log(sum)


// let student =[
//    {name:"prince",marks:50},
//    {name : "meet",marks:60},
//    {name: "raj",marks:100}
// ];

// for(let studen of  student ){
// console.log(studen.name, studen.marks);
// }


                                    // function  


// function hello(a,b) {
//     return a +b;

    
// }

// let sum = hello(3,4);
// console.log("sum of numbers ",sum)



// function vote(age) {
//     if(age>= 18){
//         return `you can vote `
//     }else{
//         return `you can't vote`
//     }
    
// }

// let result =vote(22);
// console.log( result)


// function fullname(name = " patel prince") {
//     console.log("name is :"+name)
// }

// fullname( )


// let note  =((age)=>{
//     if(age >= 20){
//         console.log("your age is up to ",age)
//     }else{
//         console.log ("your age is less then ",age)
//     }

// })

// let  data = note( 2);
// console.log(data)


// let check =((balece,amount )=>{
//     if( balece >= amount){
//         console.log(" sucessfull")
//     }else{
//         console.log('try again')
//     }
// })

// let enteramuount = check(50000,30000)
// console .log(enteramuount)


// function outer(params) {
//     return function inner(params) {
//          console.log("helloo inner function how are you")
//     }
// }

// console.log(outer()())



// function finishTask(callback) {
//   console.log("Task done");
//   callback();
// }

// finishTask(()=>{
//     console.log("new task ..")
// // })


//  function totoalmarks (marks) {
//     let sum  = 0;
//     for(let mark of marks){
//          sum  += mark;
//     }
//     return sum
    
//  }
//  console.log(totoalmarks([10,10,30,10,301,30]))



// function info(user) {
//     return  `name is ${user.name} age is${user.age}`
    
// }

// console.log(info({name:"prince",age:33}))



//  course()
//  function course(params) {
//     console.log('data sicentice ')
// //  }


//                                 // classes

// class  car  {
//     constructor (name,age){
//         this.name=name;
//         this.age = age ;
//         this.speed = 0;
//     }

//     drivemode (){
//         this.speed += 20;
//         console.log ("spperd :",this.speed);
//         console.log("automatically drive")
//     }
// }

// let car1 = new car ("mebac","black");
// console.log (car1)
// car1.drivemode()
// car1.drivemode()




//  class student {
//     constructor (name,marks){
//         this.name =name;
//         this.marks = marks ;
//     }

//     ispass(){
//        return this.marks >= 50;

//     }
//  }

//  let s1 = new student("PRINCE",60);
// console.log(s1.ispass());



// class vihecal {
//     start(){
//         console.log("vihecal was saeterd ")
//     }
// }

// class bike extends vihecal {
//     ride(){
//         console.log('can you ride?')
//     }
// }
 
// let bike1 = new bike();
// console.log( bike1.start())



// class ditels {
//     constructor( name) {
//         this.name = name;
//     }
// }

// class person  extends ditels{
//     constructor(name,department,age) {
//         super( name );
//         this.age=age;
//         this .department= department;
//     }
// }

// let  p1 =new person ("prince","front end devloper",33);
// console.log(p1)



// class sum  {
//     add(a,b){
//         return a + b;   
//     }
// }

// let addnum =  new sum();
// console.log(addnum.add(2,4))
       

                            //    callback
        


// function data(name,callback) {
//     console.log("hello"  , name);
//     callback();
    
// }

// function goodby (){
//     console.log('goodbyyy frinds')
// }

// data( "prince",goodby)



// let data = ((name,callback)=>{
   
//     console.log("hello mr.", name);
     
//   callback();  
// })

// let endofparty =(()=>{

//     console.log("good by my all members.have a good day ")
// })

//  data( "prince ",endofparty);
  


// function calculet (a,b,callback){
//     let data = a +b; 
//     callback (data)
// }

// calculet(5,3,(res)=>{
//     console.log ("reslut is ",res)
// })


// function checkresult(mark,ispass,isfail) {
//     if(mark  >= 40){
//         ispass();
//     }else{
//         isfail();
//     }
// }

// checkresult(78 ,
//     ()=>{
//         console.log(`you pass`)
//     },
//     ()=>{
//         console.log(`you fail `)
//     }
// );


// let num = [20,10,12,22];

// num.forEach((num)=>{
//   console.log (num*2)
// })


// function orderfood(food,callback) {
//     console.log("odring ",food)
//     callback();
// }

// orderfood("pizza",(()=>{
//     console.log(`food deliverd on time`)
// }));


// console.log("start the game");

// setTimeout(() => {
//     console.log ("monitariing the game and game was end after the 2 sec")
// }, 2000);

// setTimeout(() => {
//     console.log('end the game')
// }, 4000);



                    //   restat acoding to book

    // tarnari oparater

// let age = prompt("enter the num");
// let voting = age > 18  ? "can vote" : "can not vote"
// console.log(voting)

//  let num = prompt("enter the num");
//  let check = num %2 === 0 ? "even" : "odd";
//  console.log(check)

//  let marks  = prompt("enter the marks");
//  let check = marks >= 40 ? "pass" : "fail"
//  console.log(check)


// let logine = prompt("enter the logine");
// logine = true;

// let     messs = logine ? "login sucessful" : "try  agine";
// console.log (messs)

// function check(age) {
//     let cekck2 = age > 18 ? "adult" : 'chlid'
//     console.log( cekck2 )
    
// }

// let agedef = check(93);
// console.log(agedef)


// let marks  =  10;

// let grade = marks >= 60 ? "A":
//             marks >= 40 ? "b":
//             marks >= 20 ? "c": "fail"
        
// console.log ( grade)

                                // string

// function logine (password) {
//     return password.length  >= 8;

    
// }
// console.log(logine("prince12"))


// function  uppercase(str) {
//     console.log( str.toLowerCase())
    
// }
// let stradd = uppercase("PRINCE");
// console.log(stradd)


// function emalienter(email) {
//     return email.includes("@");
// }
// console.log (emalienter("pricne@1212"))


// function reversting (str ) {
//     let  reversed = "";
//     for( let char of str ){
//         reversed = char +  reversed;
//     }
//     return reversed; 

    
// }

// console.log(reversting("hello"))

// let name = prompt("enetr the name");
// let funname = "chat gpt"
// let relye = `hello my name is ${funname}.how can you hlep you`
// console.log(relye)

// let data ="    hello  bhai oo   ";

// let cut = data.trim();
// console.log(cut)


// let pass = "mynameisprince";
// let maked = "*".repeat(pass.length);
// console.log(maked)


  

                                // array


// let shoping = ["laptop","trimer","datafile"];
// shoping.pop();
// shoping.push("moblie");
// console.log(shoping)


// let marks = [40,60,60,77,80];

// let check = marks.reduce((res ,curr)=>{{
//         return res + curr;
// }

// })
// console.log("totel:",check);

// let result = check >= 250 ? "pass" : "fail";
// console.log (result)


// let employename = ["jone","manish","raj"];

// employename.forEach((employename)=>{
// console.log(`user : ${employename}`)
// })


// let task =[];

// task.push="hellooo js !";
// task.push = "do you understand js ! and enjoye work with js";
// task.splice(0,1);

//  console.log(task)


// let price = [400,300,400,600];

// let discounted = price.map(price => price *0.9);
// console.log( discounted)
  


// let notifications = ["Email", "SMS", "Push"];

// if(notifications.length > 0){
//     console.log("You have new notification")
// }


// let data =[33,33,27,99,78,33];


// let remove =[...new Set(data)];
// console.log(remove)



// let arr = new Array(3);
// arr[0] = 100;
// arr[1]= 200;
// arr[2] = 300;
// arr.push(100);

// console.log(arr)


// let  arr= Array(5);

// for(let i =0; i<arr.length;  i++){
//     arr[i] = Number(prompt("enter the num"))
// }
// console.log(arr)
  
//    dsa

// method - 1
// let arr=[10,30,20,20,30,40];
// let max = arr[0];
// for(let i= 0; i< arr.length ; i++){
//     max = arr[i] + max;

// }
// console.log(max)

// method - 2
// let arr= [2,3,1,3,10];

// let max= arr.reduce((res,curr)=>{
//       return res + curr;
// });
// console.log(max)


// let str =[20,30,11 ];
// let revers =str.reverse();  
// console.log(revers)


// let arr =[2,3,24,4,3,1,2];
// let dpicate= [...new Set (arr) ]
// console.log(dpicate)



// // case:1
// let arr =  [ 3,4,34,3];
// let largestnum = arr.reduce((res,curr)=>{
//         return res > curr ? res : curr
// // })
// console.log(largestnum)



// let arr=[20,30,40,50,33];
// let max =arr[0];
// for(let i=0; i<arr.length; i++){
//     if (arr[i] > max){
//         max = arr[i]
//     }
// }
// console.log(max)


// let arr=[2,3,2,30,20,1];
// let min = arr[0];

// for(let i=0; i<arr.length; i++){
//     if(arr[i] < min){
//         min = arr[ i]
//     }
// }
// console .log(min)


// let arr = [1, 2, 3, 4, 5];


// for(let i= 0; i<= arr.length; i++){
//     if(i%2 === 0){
//         console .log(`${i} is even`)
//     }else{
//         console.log(`${i} is odd`)
//     }
// }


// let arr=[2,3,5,4,6];

// let asending = arr.sort((a,b)=>a-b);
// console.log(asending)
 

                            //    function

// function counter(beli1 ,beli2) {
//     return beli1 + beli2;
// }
// console.log(counter(6000,3000),"total belie")


// function logine(usdername ,pass) {
    
//     if(usdername === "admine"&&pass==="@admine"){
//         console.log("lgine sccessfully")
//     }else {
//         console.log(alert("some thig want worng"))
//     }
// }

// console.log(logine("admine","@admine"))


// let sumtonum =((a,b)=>{
//     return a+b;

// })
// console.log(sumtonum(10,50));


                        //   forecha loop

        
// let student  = ["ramji","lakhsmanji","hanumanji","sitaji"];

// student.forEach(function (name){
//     console.log(name +"is presnet")
// })


// let cart =[ 100,300,400];

// cart.forEach(function(price){
//     console .log( "item price "+price)
// })


// let user =[ "prince","raj","meet"];

// user.forEach( function(person){
//     console.log('message send to ',person)
// })


// let marks =[ 30,40,50,70];

// marks.forEach(function (score){
// if (score >= 50 ){
// console.log(score,"pass");
// }else {
//     console.log(score,'fail');
// }
// });
   



                        //  map method = sema as foreach loop but they are return new array

// let price =[ 100,400,300,600];

// let discunt = price.map(price => price + 5  );
// console.log(discunt)


// let num =[ 30,500,880];
// let numofsqure = num.map((val)=>{
//         return val *2;
// })
// console.log(numofsqure)


// let price = [400,660,700,555,999];

// let addingtexrate = price.map((textprice)=>{
//     console.log("price :",textprice)
//    console.log("including text price :",textprice + 30)
// })



// let name =["prince","raj","deep"];

// let uppercase = name.map((val)=>{
//         console.log(val.toString().toUpperCase())
// })


                            // filter method



// let marks = [ 30,60,40,50,49 ];

// let gift = marks.filter((val)=>{
// if(val >= 50){
//     console .log("greter then  50 :","vaue=", val)
// }else{ 
//     console.log("less then 50 :","value=",val)
// }
// })


// let even = [ 20,1 ,30,10,50];

// let evennum = even.filter((val)=>{
//    if(val%2 === 0){
//     console.log('even',val);

//    }else{ 
//     console.log( "odd",val)
//    }
// })


                            // dom(document Object model )


// let para =  document.querySelector(".p1");
// // para.innerText ='chalooooo...'
// // console.log( para)

// para.style.color="red";
// console.log(para)

// let btn = document.querySelector(".btn1");

// btn.addEventListener('click',()=>{
//     alert("you page color has been change");
//     btn.style.color="blue"
// })



// let para = document.querySelectorAll(".p2");

// para.forEach((para )=>{
//   para.style.color = "blue";
// })



// let para =  document.querySelector(".p1");

// let btn = document.querySelector(".btn1");


// btn.addEventListener('click',()=>{
//     para.innerText =" fail documents"
//     para.style.color="red"
// })

  

// function hide() {

// document.querySelector("#box").style.display = "none";
// document.querySelector("body").style.backgroundColor="red"
    
// }

// function show() {
//     document.querySelector("#box").style.display="block";
// document.querySelector("body").style.backgroundColor="pink "

// }


// function check() {
      
//       let name = document.getElementById("name").value;

//       if(name === ""){
//         document.query
//Selector("#error").innerHTML=alert("name is required")
//       }else {
//                 document.querySelector("#error").innerText="form submited"

//       }

// }


// let count = 0;
// function add() {
//     count ++;
//     document.querySelector("#count").innerText =count;
// }
// function minus (){
//     count --;
//     document.querySelector("#count").innerText=count;
// }



// let  para = document.createElement("p").innerText="prince";
// let body = document.querySelector("body");
// // body.remove()
// body.append(para)



// let  para = document.querySelector(".para").classList.add("set")


                            // events in js  6 diffrent type event

//  1 event click

// let btn1 = document.querySelector(".btn");
// btn1.addEventListener("click",function(){
//                 let name = 'prince';
//                 document.querySelector("body").innerText=name;
//             })

// 2 input event

// let data = document.querySelector(".name").addEventListener("input",function(){
//    document.querySelector(".output").innerText = this.value;
// })


// 3 mouseover event

// let para = document.querySelector("#hello").addEventListener("mouseover",function(){
//     this.style.color = "red";
//     this.style.fontSize="2rem"

// })

// 4 submit event

// document.getElementById("form").addEventListener("submit", function (e) {
//   e.preventDefault();
//   alert("Form submitted!");
// });


// 5 keydown event

// document.addEventListener("keydown",function(e){
//     console.log("key press :",e.key)
// })

// 6 change event

// let change = document.querySelector("#color").addEventListener("change",function(){
//     document.body.style.background= color.value;
   
// })



                     // remove the eventlister

// function hello (){
//     console.log(" helllo")
// }
// let btn = document.querySelector(".btn1")
// btn.addEventListener("click",hello);
// btn.removeEventListener("click",hello)




                                                //  classes


// class bankaccont {
//     constructor(owner,belens){
//         this.owner=owner;
//         this.belens=belens;
//     }

//     deposit(amount){
//         this.belens += amount;
//         console.log("New Belence :",this.belens)
//     }

//     widthro(amount){
//         this.belens -= amount;
//     console.log("Remaining balance:", this.belens);
//     }
// }

// let ac1  = new bankaccont ("prince",50000);
// ac1.widthro(10);
 

                //   import and export in react js


    // named method to export and import

    // export let a = 2000 ;


    //defult export & import ;

    // import data from "./project9.js"
    // console.log(data)


    