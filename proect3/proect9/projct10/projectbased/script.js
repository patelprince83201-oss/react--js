// all arrey method 

// 1 fine()

// // In JavaScript, the find() method is used to return the first element in an array that satisfies a given condition.
// let person =[ 
//     {name:"prince",age:32},
//     {name:"raja",age:22},
// ]

// let getdata =person.find(person=>person.age>20)
// console.log(getdata)


// let arr =[ 32,3,2,323,2,3,23,2];
// let reslut = arr.find(arr=>arr >=2);
// console.log(reslut)


//      2 = some();

//     //  check is any match in accoding the condition and 
// ans only bollen val like true or false

    // let arrr =[2,3,4,3,4,3];
    
    // let result = arrr.some(arrr=>arrr > 3);
    // console.log(result)


//     let data =[ 
//         {name:"prince",age:22},
//         {name :"raj",age:33},
//     ]

//     let res = data.some(data =>data.age >=30);
//     console.log(res) 

//     🔹 10. every() – Check If All Match accoding condition 

    // let arr=[2,6,4,8];
    // let res = arr.every(arr=>arr%2 === 0);
    // console.log(res)

//     let personage =[20,40,50,60];
//     let res2 = personage.every(personage=>personage > 20);
//     console.log(res2);


//     🔹 11. includes() – Check Value Exists or not 

    // let age =[ 33,22,34,2];
    // let check = age.includes(33);
    // console.log(check)

// 🔹 13. splice() – Remove/Insert
 
// let arr=[ 1,3,4,3,2,4];

// let select = arr.splice(2,2,22);   //index=2 , remove=2, add=22  in thired index  
// console.log(select)


// let arr =[1,2,3,6,4,5,4];

// let lineway = arr.splice(3,4`,4,5,6,7);
// console.log(lineway)


// 🔹 14. sort() – Sort Numbers


// let arr =[50,10,30,40,100,400,300,500];

// let data = arr.sort((a,b)=>{
//     return a-b;
// });
// console.log(data)


// let data = [ 3,4,3,2,4,24,5,3];
// let res = data.sort((a,b)=>{
//     return a -b
// })
// console.log(res)

// let data =[2,34,2,4,242,42,32,4224,24323424,2,43,22222222,4,2];
// let dicendng = data.sort((a,b)=>{
//     return b-a;

// })
// console.log(dicendng)


// 🔹 15. flat() – Flatten Array

// used to convert the nested arr in to the singal array

// let arr =[1,3,[3,23,2,3],[2,3,43]];   

//  let combine = arr.flat();
// console.log(combine)



// let data =[1,[2,[3,[4,[5,[6]]]]]];
// let res = data.flat(5);
// console.log(res)


// 🔹 16. join() – Convert to String

// use covert the arr inn to sigal String

// let arr=["x","*","*"];
// let data = arr.join("*");
// console.log(data)


// let sum =[1,2,3,4];
// let add = sum.join("+");
// console.log(add)

// let datasum = sum.reduce((currm,prev)=>{
//     return currm + prev;
// })   
// console.log( "sum of num",datasum)

// let arr =["prince","raja","meet"];
// let data = arr.join("");
// console.log(data )


// 🔹 17. toSorted() – Non-Mutating Sort

// used to sort the arr without chnage the origin arr


// let arr=[10,30,2,440];
// let tosort = arr.toSorted((a,b)=>{
//      return a-b
//     })
// console.log(tosort)
// console.log(arr)


// let data =[ "prince","meet","rajdeepatel"];
// let res = data.toSorted();
// console.log(res);






//  all string mehthod








// let str ="prince";
// console.log ("lentha",str.length)


// Character Access Methods
// 2. charAt()

// Use: Get character at index.

// let str = "i am raj";
// let char = str.charAt(3);
// console.log(char)

// let str = "             hello world";      // spaces count in a charAt method
// let find = str.charAt(13)
// console.log( find)


// 3. at()

//   acces then nagitiv char also

// let str = "perince";

// for(let i=str.length-1; i>=0; i--){
//     console.log( str.at(i));
// }


// let str = " rajdeep";
// let deta = str.at(-4);
// console.log(deta);

// let str ="prince";
// let data =str.at(2);
// console.log(data)


// 4. charCodeAt()

// Use: Get Unicode of character.


// let str = "prince";
// let unni = str.charCodeAt(4);
// console.log( "unicode",unni)

// let str = "meet";
// let unicode = str.charCodeAt(2)
// console.log(unicode)


// codePointAt()  = is used to get unicode to the declered value is emogis and spiacisal char 



// 🔹 Alternative Way (Modern Method)

// You can also use bracket notation:  but its not acces the nagitiv char 


// you can acces  nagitiv value but waetting the 
// let str1 ="prince";
// let char1 = str1[str1.length -2];         //  extra sentace
// console.log(char1)
 

// let str ="prince";
// let char = str[3];
// console.log(char)


// 6. includes()

// Use: Check if string contains value.
 
// let str = " prince, 'meet'";
// let cehck = str.includes( "meet",1);
// console.log(cehck)


// let data =[2,3,34,2,4];
// let chckonce = data.includes(34,2);        // 34 a idecx 2 uper ceh ke nay aa check kare che
// console.log(chckonce)


// 7. startsWith()

// use : str start with thw spical value or not and vache ni value ni check kare che in idex appvo padse

// let str = "princepatel";
// let check = str.startsWith("prince",0)     // 0 index uoer che ke nay prince a check kare
// console.log( check)


// let data ="datawas loss";
// let check = data.startsWith("loss",8);        // 8 index uper  che ke a nay 
// console.log(check)



// 8. endswith();


// let str ="data was losss";
// let checkend = str.endsWith("losss");     last thi check kartu ave
// console.log(checkend)


// let  data ="1213";
// let find = data.endsWith("12",2);        check the middel vale witha difine index 
// console.log(find)


// 9. indexOf();

// check the index ke ky thi chalu thay che 

// let str = "prince";
// let finde = str.indexOf("c");     // 2 index uper c cher  che ke nay a check kare and nathi to agadna je index uper c hoy a output ape 
// console.log(finde)

// let arr =[ 2,2,42,43,2,4];
// let str = arr.indexOf(42,2);         // 2 index uper che 42 
// console.log (str)


// 10.lastindexof()


// check last index of the value  retun in a index

// let str = "prince";
// let dta = str.lastIndexOf("c");
// console.log(dta)


// let arr =[2,3,2,3,2];
// console.log(arr.lastIndexOf(2))



// 11. search() 

// use : search for a match using regular expression and return index of the first match
// 🔹 What is the Use?

// Regular expressions are used to:
// ✅ Search text
// ✅ Match patterns
// ✅ Validate data (email, phone number, etc.)
// ✅ Replace text
// ✅ Case-insensitive search




// 🔹 Simple Meaning
// /text/ → Search for this pattern
// /text/i → Search ignoring case


// let str = "prince";
// let find = str.search(/c/);
// console.log(find)



// Regular Expression(/c/)


// let str = "java is the best ";
// let data = str.search(/is/);
// console.log(data)


// let str =" CASE"
// let check = str.search(/CASE/);
// console.log( check)


// let name ="cat";
// let str = name .search(/t/i);
// console.log( str )

// 12. slice()


// let str ="princepatel";
// console.log (str.slice(0,6))

// let str ="prince";
// console.log(str.slice(-3))


// 13. substring()

//   it can not accpet nagitiv value 
// let  data ="prince";
// console.log(data.substring(2,4))

// let str = "data";
// console.log(str.toString(1,3)) 



// 14. substr 

// it count to the nagitv value aslo

// let str = "prince";

// console.log(str.substr(2))


// 15 . replce("oldvalue" , "newval");


// let str ="pricne";
// let change = str.replace("prince","rajdep");
// console.log(change)


// let str1 = "mansipatel";
// let  data = str1.replace("mansipatel","mansiprincepatel")
// console.log(data)

// let data ="kaushika harsh prince harsh meet"
// let remove = data.replace(/harsh/g,"jaimin")       //  g= globel, jay jay harsh che tay tay jaimin kari appse
// console.log(remove)


// 16. replaceall()

// let str ="prince data prince";
// let allrpelce =str.replaceAll("prince","daat1");
// console.log(allrpelce)



// 19. trim()

// remove the space botha side

// let str ="    prince   ";
// console.log(str.trim())



// 20. trimEnd( )

// let str ="prince   ";
// console.log(str.trimEnd( ))

// 21 . 20. trimStart()

// let str ="      pince";
// console.log(str.trimStart());




// 22. padStart()

// add a numebr to the start

// let carditnum ="3235";
// let  hide = carditnum.padStart("7","*");           //total lentha and sun add karvu che aa 
// console.log("credit card num",hide)


// 23. padend();


// add the element of  the end

// let mobilenun  ="8320160";

// let hiding =mobilenun.padEnd("10","*")
// console.log(hiding)


// 24. split()

// convert str in to arr


// let str ="prince patel,rajdeep,mansi";
// let change =str.split(",")
// console.log(change)


// let str ="hello";
// let change =str.split("");
// console.log(change)

// let str ="prince,meet,rajdeep, dipak";
// let data = str.split(",",3);                        //split onlye 3 chareters
// console.log(data )


// 25. concapt


// let str ="prince";

// let join = str.concat("","meet ")
// console.log( join)



// let groom ="prince";
// let  bride =" mansi";

// let join = bride.concat(groom);
// console.log(join)



// 26. repeat()
 

// repert string to maltipal times

// let str="prince ";
// console.log(str.repeat(10))


// let hidesing ="*";
// let str = hidesing.repeat(5);
// console.log(str)



// 27. localeCompare()

// Use: Compare strings.

//  nathi avadtu



// function name(params) {
    
// };
// console .log(typeof name)



// class mydya {

// };

// console .log(typeof mydya)


// let str =" prnice"
// console.log( typeof str)


//  async function name(params) {
    
// }

// console.log(typeof name)

// let promise = new Promise((res,rej)=>{
//     res("pass");
// })
// console.log(promise)


//                            whit out using  new peomise  sentnces  


// async function name(params) {
//     return  prince ;
    
// }

// const res = name();
// console.log(res) 




// async function myname(params) {

//     console.log("prince");
//     return "pass"
    
// }

// const res = myname();
// console.log(res)

// console.log ( 5 == " 5 ");
// console.log ( 5 === "5")



// console.log(100/"price")    //nan



// let a ;                          //undifine
// console.log(a)       

// let age = null;                     //null
// console.log( age)       



// function hello(params) {
//     console.log("hello fri")
// }
// hello()

// function data(data) {
// console.log(data )    
// }
// data(1232 )


// function name(name) {
//     console.log( "hello"+ " " + name)
// }
// name( "prince")



// function prince(name) {
//     console.log("hello" +" "+ name)
// }

// function input(callback) {
//     const name ="meet"
//     callback(name)
    
// }

// input(prince)


// let arr =[10,30 ,3];            //callback
// arr.forEach((data )=>{
//     console.log(data)
// })



// function add(a,b,callback) {
//   let resuult = a + b;
//     callback(resuult)
    
// }

// add(10,30,(val)=>{
//     console.log( val)
// })


// let arr =[ 10,20,30];
// let add = arr.push(40);          //add element
// console.log(arr)

// let arr2 = [ 10,20,30,40,44];
// let drmeove =arr2.pop();              // remove ele
// console.log(arr2)

    

// const person ={ 
//     name :"prince",
//     age : 22,
//     data (){
//         console.log(212);

//     }
// }

// person.name2 ="eajdeep";
// person.age2 =" 21"

// delete person . age2;

// console .log (typeof person)



//  helo()
// function helo(params) {
//     console.log("hello beys")       // fully hosted
// }

// let x ;
// console.log(x);             // not hosted
// x = 22;


                                 //    what is coluser


// function myname(name) {

//     function res () {
//         console .log(name);
        
//     }

//     return res;
// }
// const data =myname("prince" )
// data()



// function adder(num) {
    
//     function add(b) {
//         console.log( num + b)
        
//     }
//     return add;
// }
// let res = adder(4);


// res( 10)


//                                         partical use
   

//                                         \click btn make the diffent size of the text

// let h1 = document.querySelector("#h1");
// let btn = document.querySelector("#btn ")


// function makesize(size) {
//     function chnagesize() {
//         h1.style.fontSize=`${size}px`
//     }

//     return chnagesize
// }
 
// let  size70 = makesize(70);
// let  size470 = makesize(470);

// btn.addEventListener('click',size470 )

//                                                   //c hnage the color  
//  let h1 = document.querySelector("#h1");
// let btn = document.querySelector("#btn ")

// function defficolor(color) {
//     function chnagecolor() {
//         h1.style.color=`${color}`
        
//     }
//     return chnagecolor
// }

// let pinkcolor = defficolor("pink");
// let redcolor = defficolor("red");
// let vovetcolor = defficolor("violet")

// btn.addEventListener('click',vovetcolor)    

//                                              make counter 


//   function makecount() {

//     let count = 1;

//     function incremnet() {
//         console.log("count:",count++ )
        
//     }
//      return incremnet;
//   }

//   let counted = makecount();
//   counted()
//     counted()
//       counted()
//         counted()
//           counted()




// filter method
// let arr = [ 20,30,50,40,60,33];
// let  filtwerdata = arr.filter( arr => arr%2 === 0);
// console.log(filtwerdata)


// let price =[ 10,30,300 ,20,3000 ,20000,4000];
// let select = price.filter((val)=>val > 300)
// console.log(select)


// map method     

// use : sem as forecha loop but dont chnag the origanl arr

// let arr =["prince","deep","raj"];

// let maltipal2 = arr.map((val) =>val.toUpperCase() )
// console.log(maltipal2)


// const data =[30,40,33,220,40];

// let find = data.map((index)=>index);
// console.log(find)


// forEach

// use : forecha loop are use to the select  or Targetthe all array Element

// let price =[10,30,40,30];
// let data= price.forEach((num)=>{
//     if( num > 30){
//         console .log(num)
//     }
// })  


//  what is dom = document Object modle

// let btn  = document.querySelector(".chnage");
// let btn2 = document.querySelector("#btn")
// let body = document.querySelector("body")
// btn.addEventListener('click',()=>{
//     body.style.backgroundColor="coral";
    
// })

// btn2.addEventListener('click', ()=>{
//     body.style.backgroundColor="white"
// })



// p===2 ;

// console.log(window)'



// What is the difference between synchronous and asynchronous JavaScript?


// synchronous


// use : code excuted  line by line

// console.log("hello");
// console.log(" i am")
// console.log(" prince patel")


// asynchronous

// code excuted the conditon like using setTimeout ect...



// p==2 using  asynchronousjs ans also clouser

// function makecount() {
//     let count =1 ;
//     function increment(params) {
//         console.log(count++)
//     }
//     return increment;
// }

// let counted = makecount();
// counted();
// counted();
// setTimeout(() => {
//     counted();
//     counted();
// }, 2000);

// counted();



                                // What is a Promise?

// let  data = new  Promise ((res,rej)=>{
//     console.log(12121);
//     res("200")
// })
// console.log(data)


                        //  What is async/await?


// let data = new Promise(( res,rej)=>{
//     console.log ( 12212);
//     res (200 );
// })


// async function getdata(params) {
//     let slove =   await(data);
//     console.log( "ststus : ",slove)
// }
// getdata()



// async function getdata(params) {

//     let body = document.querySelector("body")
    
//     let response =  await fetch("https://api.thecatapi.com/v1/images/search?limit=10");
//     console.log (response);
//     let gedata = await response.json( );
 
//     body.innerText=gedata[2].url,"picture id";
//     body.style.display="flex"
//     body.style.justifyContent="center" ;

// }

// getdata()

  

                                    //  call ,apply & bind function


            // 1 . call


            // ex =1

// function getname() {

//     console.log("person name is :", this.fname + " " + this.lname + "  age is :" + this.age  );
    
// }

// let person ={ 
//      fname:"prince",
//      lname:"patel",
//      age : 33,   
// }

// getname.call(person);



// function totalselary() {

// console.log("selery is :", this.selery);    
// }

//  let personselery ={
//     selery : 20000,

//  }

//  totalselary.call(personselery)


            // ex=2;

        // "

// function userreport(city,city1,city2) {
//     console.log("user name is:",this.username + " "+ "age is:",this.age+" ","lived in a :",city +" "+city1+" "+city2)
    
// }

// let userdata ={
//     username:"prince",
//     age : 22,   

// }

// userreport.call(userdata,"ahemdabad","mumbai","delhi")


// let person ={
//     fname :"prince",
//     lname : 'patel',
//     age:22,
//     deggre : 'master of compter sic',

//     getdetalis (){
//         console.log ("person name :"+this.fname+" "+this.lname+" age is :"+this.age+" deggre : "+ this.deggre)
//     }

// }

// let person2 ={
//     fname :"raj",
//     lname : 'patel',
//     age:22,
//     deggre : 'master of application sic',


// }
// person.getdetalis.call(person2)



                            //   2. apply function

//   advantage :  not pass the maltipal argument like ahemda, mumbai ectt..
//    use to convet the city name into the array and array name declered inside to the function called


// function userreport(city,city1,city2) {
//     console.log("user name is:",this.username + " "+ "age is:",this.age+" ","lived in a :",city +" "+city1+" "+city2)
    
// }

// let userdata ={
//     username:"prince",
//     age : 22,   

// }

// let storedcity =["delhi","mumbai","ahmedabad"]               // make the array

// userreport.apply(userdata,storedcity)



                                            // 3. bind

                        
        // way diff= becouse its the return te val 


    // function getname(city) {
    //     console.log( "name is :", this.name + " age is:"+ this.age)
        
    // }


    // let person ={
    //     name:"patel prince", 
    //     age: 22,
    // }

    // let stredreturnval = getname.bind(person)
    // stredreturnval( )


                             // revers str 


// let str = "prince";
// for(let i= str.length-1; i>=0; i--){
//     console.log(str[i])
// }


// let str ="pricnce";
// let rev = str.split("").reverse("").join("");           //usign method
// console.log(rev)




                        //  duplicats


// let arr =[10,30,40,20,10,40];

// let dupalicats = arr.filter((item,index)=>arr.indexOf(item) !== index);
// console.log("find the duplicats values",dupalicats);

// let removetheduplicats = arr.filter((item,index)=>arr.indexOf(item)===index);
// console.log("remmove duplicats val",removetheduplicats)



                            //Explain shallow copy vs deep copy.


    // 1 . shallow copy        
    // used : ued to assgine  one obj to other obj

    // problem : koi obj na under bejo obje che and under na obje ni value ne modify karvi che to aa update nay 
    // thay and tahse to bane obj ma thse je obj1  and obj2 

    //  two diffrent method to usedcopy the copy the Object to the other obj
  

    //  let obj1 ={
    //     name:"prince",
    //     age :22,
    //  }


    //  let obj2 = Object.assign({},obj1);       // method1 to assgine the one obje to unother obj 

    //       let obj2 = {...obj1}                     // method2 to assgine the one obje to unother obj 
               
    //       obj2 .name="raj"
    // obj2.age = 32,

    //  console.log(obj1)
    //       console.log(obj2)



                                      // probelm code

             // location mare chnager karvu che khali obj1 nu but obj na uner obj hova thi
             //  location bane nu change thay che aa problem ave che shallow copy ma

//     let obj1 ={
//         name :'prince',
//         age : 22,
//         addresha :{
//             lovation : "vastral nirat cross rode"
//         }
//     }


//     let obj2 = { ... obj1};
//     obj1.addresha.lovation="amarai vadi rabari coloni";
//     console.log(  obj1.addresha.lovation)
//     console.log(obj2.addresha.lovation)


                                       // //  2 .  deepcopy    


// used: it can aslo assgin the one obj to other


//   1 . method

// problem : ana thi deep copy thi jay che pn jo obj ma function delclrrd karvama ave to stringify function
// ne str ma conver nathi kari saktu


// let obj1 ={ 
//     name : "prince",
//     addresh:{ 
//         location:"radhika soc"
    // },

    // name(){
    //     console.log("prince")                  // function declered these jj nay
    // }
// }
    
// let obj2 = JSON.parse(JSON.stringify(obj1));      //one method to used the deepcopy of the data
// obj1.addresh.location="amaraivadi ";
// console.log(obj1);
// console.log( obj2)



                // method 2 : 

// probelm : koi j probem nathi full deep copy kare che obj ni  incuding function ni bi



    // nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnthiii  avadtu






                               9 // What is destructuring in JavaScript?


// use : arre na Elements ne a,b,c,ect... value assgine karva mate use thy che
                
// let arr = [ 3,4];
// let [a,b] = arr;
// console.log(a,b)


// let arr2 =[ 1,2,3,10,20,40,50,60];
// let [ a,b,c,d,...rest] = arr2;         //...rest no use karva thi decler karela elemnt print thse ne 
//                                        // baki badha Element rest na use the arr ma print thase
// console.log(a,b,c,d,rest)


// let {a,b}= { a:1,b:2};
// console.log(a,b)                   



                                            // spread oprater

        // use : conver arr in to the obj using {... arrname}

// const arr =[ 20,30,40];
// const data = {...arr};
// console.log(data)


// // sum of the arr using spread opraters

// function sum(v1,v2,v3) {

//     return v1 + v2 +v3;
    
// }

// console.log(sum(...arr))



// let obj1 ={
//     stuname :"prince",
//     class:12,
// }

// console.log({...obj1, stuname:"raj",class:"collage"})



// function add(a, b, c) {
//   return a + b + c;
// }

// const numbers = [1, 2, 3];

// console.log(add(...numbers)); // 6



// let arr  =[10,40,30];              // combainn and convet in to obj
// let arr2 =[100,400,300];

// console.log(...arr,...arr2)





                                        // error hendling in js;



    // let a = 10
    // let b = 30;

    // try{
    //         let div = a/b;
    //             console.log(div)

    // }

    // catch(error){
    //     console.log("error")
    // }
          
                                  //  p ==== 2


// setTimeout(() => {
//         console.log("mansi patel haking .... plese wait...")

// }, 1000);



// try{


//     masni()
//             console.log("mansi patel haking loding .... plese wait...")


// }
// catch(error){
//         console.log("error ")
// }

// setTimeout(() => {
//      console.log( "mansi patel mobile", " vivo v22", "+919664630178" ,"loding... ")
// }, 5000);

// setTimeout(() => {
//             console.log("vivoy22 is haked")

// }, 7000)


// let data = new Promise((res,rej)=>{
//     console.log ("data is:",323);
//     res(200);

// })

//  async function res() {
//     let res = await(data);
//     console.log("status is :",res);

    
// }
// res()


// let count = 0;
// while(count <= 10){
   
//     if(count%2=== 0){
//         console.log(`event number is ${count}`)
//     }
//     count++
// }

