//    DSA BASS

// const { use } = require("react");




// let arr = [10,30,3];

// arr.push( 212 );
// console.log(arr)


// let arr =[10,20,30,40];

//     let index = 1;

//     arr.splice(index,1);
// //     console.log(arr)

// let arr =[10,20,40];

// arr.push(2);
// console.log(arr)


// str in DSA


// let str ="prince";

// for(let i =0; i<=str.length; i++){
//     console.log ( str[i])
    
// }


// let str =  "prince ";
// let revers = "";

// for(let i=str.length-1; i>=0; i--){
//     revers += str[i];

// }

// console.log(revers)


// let str = "prince"

// let count = 0;

// for( let data of str){
//     count ++;
// }
// console.log(str,"totel chareter is : ",count)



// // obrjct & map in DSA

// const map = new Map();
// map.set("name", "pricne ");
// map.get("age",22);

// console.log( map)


// const obj = new Map();
// obj.set(0,1)
// obj.set(1,2)
// obj.set(2,3)
// obj.set(3,4)
// console.log(obj)


// stake in js


// let Stack = [];

// Stack.push(20);
// Stack.push(30);
// Stack.push(40);

// // console.log(Stack)

// console.log("remove value is :",Stack.pop(  ))
// console.log("starting indexing to the last :",Stack[Stack.length-1])


// queue in   js


// let queue = [];

// queue.push(22);
// queue.push(2);
// queue.push(33);

// console.log("orignal",queue);
// console.log("frist value  remove:",queue.shift())
// console.log(queue)
// console.log("index one value",queue[1])




// link liist in js DSA


// function Node (value,next=null){
//  this.value =value;
//  this.next=next;

// }

// function linklist() {
//     this.head=null;
//     this.length = 0;

    
// }

// linklist.prototype.addItem=function(value){
//     const node = new Node(value);
//     if(this.head === null){
//         this.head = node;
//     }else{
//     let currnode =  this.head;
//     while(currnode.next !== null){
//         currnode  = currnode.next;

//     } 
//     currnode.next =node;  
//     }
//         this.length++;
// };


// linklist.prototype.addtohead =function( value){
//        const node = new Node(value);
//        if(this.head === null){
//         this.head = node;

//        }else{
//         node.next = this.head;
//         this.head =node;
//        }
//        this.length++;

// }

// const mylinklist = new linklist();
// mylinklist.addItem(2)
// mylinklist.addItem(3)
// mylinklist.addtohead(1)

// console.log(mylinklist)



// var a=10;
// a= 33;
// console.log(a);

// let x = 10;

// function show() {
//   console.log(x); 
// }
// show()


// function test() {
//   var a = 5;
//   console.log(a )
// }
// test()


// var a;
// console.log(a);
// a = 10;


// {
//   // TDZ starts here
//   console.log(x); // ❌ error

//   let x = 5;      // TDZ ends here
//   console.log(x); // ✅ 5
// }


// let a = "10";

// if(a === 10){
//     console.log(a)
// }


// let age = 2;
//  let reslut = (age > 33) ?"adsult" :"child"
//  console.log(reslut) 



// spread opraters


// let arr = [1,2,3,2,3,2,3];

// let data =  [...arr];
// console.log(data)




// this  is the rest opratoer


// function sum(...num) {
//     return num.reduce((a,b)=>a+b);
// }
// console.log(sum(1,2,1,22))

// let [frist, ...rest]=[1,2,3,2,3];
// console.log(frist);
// console.log(rest)


// let day = 3;

// switch(day){
//     case 1:
//         console.log('monday');
//         break;
//     case 2:
//         console.log("tuesday");
//         break;
//         case 3:
//             console.log("wenesday");
//             break;
//             default:
//                 console.log( "invalied date")
// }


// let n = 10;
// for(let i=1; i<=n; i++){
//     if(i===5){
//         continue;
//     }
//     console.log(i)
// }


// function name(sirname) {

//     console.log("prince" , sirname)         /* fun declertion*/

    
// }

// name( "patel")                          //fun expresstion



// const data =((sirname)=>{
//   console.log('prince',sirname)
// })

// data("patel")



// function data(name,callback) {

//         console.log("hello",name);
//         callback();
    
// }

// function saybye() {
//     console.log("goodbye..")
    
// }

// data("prince", saybye)





// high-order fun



// function addd(a ,b,callback) {
//     let reslut = a -b;
//     callback(reslut)

    
// }

// addd(2000,40 ,(reslut)=>{
 
//    console.log(reslut)
// })


// let arr =[10,20,30,30,40];

// let sum = 0;
// arr .forEach((val)=>{
//       sum += val ;
//    })
// // console.log( sum )



// //  ex of callback ignor and return a fun


// function add(a,b,callback) {
//      let reslut = a + b ;
//      callback(reslut);                //call callback fun

//      return ()=>{
//         console.log(reslut)
//      }
    
// }

// let returnreslt = add(2,4,()=>{})       //empty callback fun
// returnreslt()



// what id IIFE



// (function () {

//    console.log(" i am inmidetly invoke function expertion")
   
// })();



// (()=>{
//    console.log( " i am ES6")
// })();

   



// rection fun



// function hello (n) {
//    if(n === 0)return;
//    console.log("hello world");
//    hello(n-1);
   
// }

// hello(4);


// function num(n) {
//    if(n === 0)return;
//    console.log(n)
//    num(n-1);
// }

// num(10)




// function sum(n ) {

//    if(n === 1)return 1;

//    return n + sum(n-1);     5 + sum(5-1) = 5 +X 4 =9
   
// }

// console.log(sum(5))



// function name(n) {

//    if(n === 0)return;

//    console.log("hello word");
//    name(n-1);
   
// }

// name(5)

// function num(n) {

//    if ( n === 0) return;
   
//    num( n-1);
// console.log(n)
   
// }

// num(10)

//   sum of all num

// function sum(n) {

//    if ( n === 1)return 1;

//    return n+sum(n-1);
   
// }

// console.log( sum(5 ))



// sum of factorial

// function facto(n) {

//    if ( n === 1)return n;

//    return n * facto( n-1)
   
// }

// console.log(facto(5))


// let n = 10 ;
// let first = 0,sec =1;

// process.stdout.write(first +"" +sec+"")

// for(let i=1; i <=n-2; n++){
//    let thired = first + sec;
//    first = sec;
//    sec = thired;
//   process.stdout.write(thired+"");

// }



// febonachi 
// function febo(n,first,sec) {
//    if(n === 0) return;
//    let thired = first+sec;
//    process.stdout.write(thired);
//    febo(n-1,sec,thired)

// }

// let n = 10;
// process.stdout.write(0 + " "+1+"")
// febo(n-2,0,1);



//  deffult parametors 


// function sunm(a,b) {
// return a + b ;   
// // }
// console.log(sum(22,))        //one vaue mssing  that,s way ans is nan =not a number


// this key word us


// const  data ={
//     name :"rahi panchal",

//     work(){
//         console.log( "shoftwere engi");
//     },

//     personname(){
//         console.log( this.name)
//     }
// };

// data.personname();
// data.work( );


// function person(name) {
//     this.name=name;
    
// }
// const p1 =  new person("prince")
// console.log (p1)


                                // array exampales

                
// the arr is the squnce of the chaaters in a one vairabels


// let arr =[ 10,20,30,203];
// arr.push(222);             //last charter add
// arr.unshift(202)           //first charter add
// arr.shift()                // delete first ele
// arr.pop();                    //dele last ele
// console.log(arr.toString())      //convert in to  arr to str

// let data =arr.slice(0,2);          //return onlly index of 0,1 and 2
// console.log(data)

// let delet = arr.splice(2,1,33);       //(1 is  kay thi chalu karvu, 2 is ketala element remove karva , 3 change karine su add karvu)
// console.log(delet)



            //  map method

// let arr =[22,33,32];

// let a = arr.map( (val )=>{

//     return val * val

// })
// console.log(a)


        // filter method



// let marks = [ 60,70,68,77,90,30,20,32];

//  let result = marks.filter((val)=>{
//     if( val  <= 35){
//         console.log ( val, "file ")
//     }else{
//             console.log ( val, "passs ")

//     }
//  })



        // reduse method


// const belance = [1,2,3,4,5];

// let sumofbelance = belance.reduce((res,curr)=>{
//           return (res + curr)
// })
// console.log(sumofbelance)



// let marks =[50,60,80,90,99,60,88];

// let aveg = marks.reduce((res,curr)=>{
//     return res + curr % marks.length;
// })
// console.log("total marks avge is :",aveg+"%")



// diffent between map and forecha


//  * map = map method it's chanage the elemnt and retun to the new array;

                                            // ex

// let  ele =[ 20,30,50];

// let map = ele.map((val )=>{
//     console.log( val * 2)

// })



// * forecha = the forecha method it is the change the element  in a sema array

                                        // ex


// let arr =[10,30,20,40];
 

// arr.forEach((val) => {
//   console.log(val*2 );
// });


//    how to remove dupilicats inn arr


// let arr = [1, 2, 2, 3, 4, 4, 5];

// let uniqueArr = arr.filter((val, index) => {
//   return arr.indexOf(val) === index;
// });

// console.log(uniqueArr);


// 40. What is array destructuring?


// 1 exampa inter changing element

// let a =[1];
// let b = [ 22];

//  [a,b]=[b,a];
//  console.log( "a is :",a,"b is :",b)


// 2 exmapal print elemnet 

// let arr = [ 1,2,3]
// let [ a,b,c]= arr
// console .log( a,b,c)

// 3 exmapal  skip one ele

// let arr = [ 10,20,40];

// let[a,,c]=arr
// console.log(a,c)


//  4 exmapl defult val

// let arr =[ 22,];
// let[a,b=33]=arr             //  b=33 is the defult val
// console.log(a,b)


// 5 examapl using ...rest opratos

// let arr =[1,2,3,4,5,6];

// let[a,b,...rest]=arr
// console.log(a,b,rest)



// 41. Difference between slice and splice

 //slice

// let arr=[10,20,340,40];
// let data =arr.slice(1,3)
// console.log( data)


//splice
// let arr =[ 10,30,50,60];
// let data = arr.splice(1,2,444,555);
// console.log("delet ele :",data)
// console.log("after changing ele :",arr)  



//      0bject 


// let data ={
//         name:'prince',
//         age:22,
// }
// console.log(data)


// object method's are just like a function


// let data ={
//         name:"prince",
//         age:22,
//         sirname:'patel',
//         eat(sirname,name){
//                 console.log(sirname);
//                 console.log(name)
//         },
        
        
// }

// console.log(data)


// const data  ={
//         name:"prince",

//         intro(){
//                 console.log (`hy my name is ${this.name}. how are you!`)
//         }

// };
// data.intro();   


// const dog ={
//          name:"beby"
// }

// dog.eat=function (){
//         console.log( "eat beby food")
// };

// dog.eat();




// const banckaccount ={
//         belance : 20000,

//         diposit (amount){
//               this.belance += amount
                

//         },
//         withdrow(amount){
//                 this.belance -= amount;
//         }
// }

// banckaccount.diposit(1000);
// banckaccount.withdrow(25000)
// console.log(banckaccount.belance)


// function data ( name,sirname){
//         this.name =name;
//         this.sirname =sirname;

// }

// data.prototype.sayhello= function() {
//         console.log(`hello ${this.name} ${this.sirname  }.`)
        
// }

// let d1 = new data("prince","patel");
// console.log(d1)


// dot notation & breket notation


// const  data ={
//         name:"prince",
// }
// console.log(data.name);        // dot notation
// console.log(data["name"])       //breaket notations


// const  data ={
//         name :"prince",
//         age :'22',
// }

// let userage = "age"
// console.log("age is :",data[userage])
// let username ="name";
// console.log("name is :",data[userage])



// const data ={ 
//         name :"prince",
//         age : 22,
//         city:"ahemdabad"
// }

// let {name,age,city} = data;
// console.log("name is :",name,"age is :",age,"city is :",city)



                                //      Object.freeze is userd to freeze to any object ist immutabel

// const   data ={ 
//         name : "prince",
//         age : 22,
// }

// Object.freeze(data);

// data.name="raj";


// console.log(data)



// const person = {
//   name: "Prince",
//   address: {
//     city: "Delhi"
//   }
// };

// Object.freeze(person)                       // freeze
// person.moblienum ="33322232323";            //no add 
// delete person.name;                        //no delet

// person.address.city ="mumbai"                               // it can be changed becose its a fun val
// person.name="meet"                         //no chnage value
// console.log(person)





                                  //      Object.seal is userd to seal to any object and its mutabel



// const person = {
//   name: "Prince",
//   address: {
//     city: "Delhi"
//   }
// };


// Object.seal(person);
// person.name="meet"                       //modifying
// person.address.city="ahemdabad"          //modifying  

// person.moblienum ="33322232323";         // no modifying it
// delete person.name;                       //  no delete
// console.log( person)         



                                     // what is prototying in obj

                
// let data ={
//   name :'prince',                               //one obj
//   "age":"22",
//   eat (){
//     console.log("person can eat")
//   }
// }


// let account = {                                  //sec obj
//   belance:2121222,

// }


// data.__proto__ =account;                    // data mins objone property ne  inherit karese obj2 mins account ma

// account.__proto__={                          // sec obj a potano prototype banaviyo in obj fome
//   bankname :"hdfc pvt.limited",
//   accontnum:203023021,
// }



// ex =2


// let accont ={
//   belance:2000000,
//   accontnum:2212113,
//   accontpass(){
//     console.log("pass is 22112***")
//   }
// }


// let person  ={
//   username :"prince",
//   age :19,

// }


// person.__proto__={
//   accontdisabel :"desibel accont",
//   cretaenewaccont :"add a new accont"
// }

// accont.__proto__=person;
// console.log(accont)



//                   //access aa key elemnt
// let accont ={
//   belance:2000000,
//   accontnum:2212113,
//   accontpass(){
//     console.log("pass is 22112***")
//   }
// }

// for(let key in accont){
//   console.log(accont[key])
// }




                                               //  prototying chine in obj


                                        
// let p1={
//   name:'prince',
//   data:"212"
// }
// let p2={
//   name:'mett',

// }
// let p3={
//   name:"hitesh"

// }

// let p4={
//   name :"dipak"
// }

// p4.__proto__=p3
// p3.__proto__=p2
// p2.__proto__=p1


                                //      str in js



// let data ="prince";

// let uppercase= data.toUpperCase();
// console.log(uppercase)

// let lower = data.toLowerCase()
// console.log (lower)

// let length = data .length;
// console.log( length)

// let charAt = data.charAt(2);                     //origanal value retun kare 
// console.log(charAt)


// let charcodeAt = data.charCodeAt(2);                  //give the numiricaldata (uniqe code) code
// console.log(charcodeAt)


// let at = data.at(2);
// console.log(at)


  //✂️ Extracting Parts


//   let data2 = "meetpanchal";
//   let slicedata = data2.slice(0,4)
//   console.log(slicedata)

// let data2 = "meetpanchal";
//   let substr = data2.substring(0,4)
//   console.log(substr)



// let data2 = "meetpanchal";
//   let indexof = data2.indexOf("p")                //fine the value position
//   console.log(indexof)

// let data="prince";
// let repettimes = data.repeat(3);                     //repete the sem str in maltipal times
// console.log(repettimes)



// let data="        prince    ";
// let trim = data.trim();                                //remove  the extara space

// console.log(trim)




// let sirname="patel";                                    // value exstst then = true else false
// let exsist = sirname.includes("pa");
// console.log(exsist)



//* 52. What is template literal?


// let name ="prince";
// let age = 22;
// let digiri  ="master of computer sicence";

// console.log(`my name is ${name}.I am ${ age} years old.  I study in ${digiri}.`)



// let a = 10;
// let b = 30;

// console.log(`Total sum is :${a+b}`)



        //  53. String immutability


        // mins ====   str immutability mins str ne modify kari sakay pn origanl str ne change na kari          sakay origal str am  ne  am j re cheh new str ma chnage thay che

        // let str ="prince";                        
        // let upper = str.toUpperCase();
        // console.log( upper)




                                        //   Asynchronous JavaScript





// function data(name,getnextname) {
       
//         setTimeout(() => {
//                 console.log('name is :',name);
//                 if(getnextname){
//                         getnextname()
//                 }

//         }, 500);
                
// }

// data("prince",()=>{
//         data("meet",()=>{
//                 data("raj",()=>{
//                         data("mansi") 
//                 })
//         })
// }) 


      

//       rollnum

// function numadd(rollnunm,nextrollnunm ) {

//         setTimeout(() => {

//                 console.log("rollnunm :",rollnunm)
//                 if(nextrollnunm){
//                         nextrollnunm();
//                 }
        
        
                
//         }, 1000);
        
// }


// numadd(1,()=>{
//         console.log( ' present')
//         numadd( 2,()=>{
//                         console.log( ' present')
//         numadd(3,()=>{
//                         console.log( ' present')
//                 numadd(4,()=>{
//                                 console.log( ' addsent')
//                  numadd(5,()=>{
//                         console.log('present')
//                  })

//                 })
//         })
//         })
// })



// function passwordchose(pass,nextpass) {

//         setTimeout(() => {
//                 console .log('pass is:',pass);
//                 if(nextpass ){
//                         nextpass()
//                 }

//         }, 1000);
        
// }
// console.log("one choice")
// passwordchose(121212,()=>{
//         console.log(" sec choic")

//         passwordchose(22232323,()=>{
//                 console.log(" thired choic")

//                 passwordchose("@!1213",()=>{
                
//                 console.log("pic any one pass and  enter them"),()=>{

//                 }

//                 })

//         })
// });



// function data(data, getnextdata) {
        
//         setTimeout(() => {
//                 console.log( "data is :", data);
//                 if(getnextdata){
//                         getnextdata();
//                 }
//         }, 1000);
// }

// console.log( 'calling data one ...')
// data("compay report 3000000",()=>{
//         console.log("calling data two...")
//         data("comapny employe data 330000 ",()=>{

//         })
// })



// function person(person,nextperson) {

//         setTimeout(() => {
                
//         console.log("google :",person);
//         if(nextperson){
//                 nextperson( )
//         }
//         }, 1000);
        
// }

// person("prince patel ",()=>{
//         person("meet ramani", ( )=>{
//                 person("devang dataa")
//         })
// })


                //     print feedback on the sceen


// function fooddelvery(food,taiming) {
        
//         setTimeout(() => {
//                 if ( taiming){
//                         taiming(food);
//                 }
                
//         }, 1000);
        
// }

// fooddelvery("pizza",(food )=>{
//         console.log(food," has arrived!")

//         setTimeout(() => {
//                 console.log(food,"has been deliverd");
//                 let respnse =prompt("give me your feedback")
//                 document.querySelector(".feedback").innerHTML="feedback :"+respnse;
//                                 document.querySelector("body").style.fontSize="1.2rem "

//         }, 4000); 

// })



// function myfiles(file, filedow) {
//         console.log("Downloading",file);

//         setTimeout(() => {
//                   if(filedow){
//                 filedow(file);
//         }
        
                
//         }, 2000);
      
// }

// myfiles("mvp.4",(file)=>{
//         console.log(file,"downloaded");
        
//         myfiles("zip.XML",(file)=>{
//                         console.log(file,"downloaded");
                        
//         console.log("downloading completed      ")

//         })

// })




                                        //  promise briflly understand


// const getpromise =(()=>{
//        return new Promise((resolve,reject)=>{
//         console.log ("i am prince ");
//         // resolve("200 ");
//         reject('network error')

//        })
// })
// let responce = getpromise();
// responce.then((res  )=>{
//         console.log("status is  ",res)
// })

// responce.catch((error )=>{
//         console.log("error" ,error)
// })



// p======2

// function anysc( data) {
//         return  new Promise((resolve,reject)=>{
                
//                 setTimeout(() => {
//                         console.log( "data",data);
//                         resolve("200")
//                 }, 3000);
//         });     
        
// }



// function anysc2( data2) {
//         return  new Promise((resolve,reject)=>{
                
//                 setTimeout(() => {
//                         console.log( "data",data2);
//                         resolve("200")
//                 }, 3000);
//         });     
        
// }


// function anysc3( data3) {
//         return  new Promise((resolve,reject)=>{
                
//                 setTimeout(() => {
//                         console.log( "data",data3);
//                         resolve("200")
//                 }, 3000);
//         });     
        
// }


// console.log("feching data1...")
//   anysc(1).then((res )=>{
//         console.log("feching data2...");
//         anysc2(2).then((res)=>{
//                 console.log("feching  data3...");
//                 anysc3(3).then((res)=>{

//                 alert("completed fecging the data")

//                 })
//         });
      
   
// });



// function getdata(dataid) {
//         return new Promise ( ( resolve,reject)=>{
//                 setTimeout(() => {
//                         console.log ("dataa is :",dataid);
//                         resolve("suuces")
//                 }, 2000);

               

//         })
// }

// console.log ("feching data1...");
// getdata(1).then((res)=>{
//         console .log("frching data2...");
//         getdata(2).then((res)=>{
//                 console.log('faching data3...');
//                 getdata(3).then((res)=>{
//                       alert("compelt data feching")
//                 })
//         }); 

// })



// function person(name,age ) {

//         return new Promise((resolve,reject )=>{
//                 setTimeout(() => {
//                      console.log("name is :",name);
//                      console.log("age is :",age)
//                 resolve( "successful enter the name");
    
//                 }, 2000);
//         })
        
// }
//                 //       promise chine
// person("prince",22).then((res)=>{
//         console.log( " person 2 ",);
//          return person("rajdeep",44);
        
// }).then((res)=>{
//         console.log("person 3")
//        return person("meet",33);

// }).then((res)=>{
//         console.log(res)

// })


// p=====3                      asny awit


// normal fun ne  async ma convert kari u and async automatically return kare promise


// p======1

// async function hello() {
//         console.log("hello","prince"); 
// }

// p=======2



// function api (data) {
//         return new Promise((resolve,reject)=>{
//                 console.log("wather data",data);
//                 resolve(200)
//         })
        
// }

// async function wetwergetdata  () {
//     await api("ahemdabad 22d");
 
        
// }


// p=========3 


// function person(name,age) {
//         return new Promise((resolve,reject)=>{
//                 setTimeout(() => {
//                                                 console.log("name is:",name);

//                         console.log("age is:",age);
//                         resolve(200)
                                            

//                 }, 2000);
//         });
// }

// (async function   () {
//          await person("prince",22)  ;   
//          await person("rajdat",21);

        
// })();



// function phones(phoneid) {
//         return new Promise((resolve,reject)=>{
//                 setTimeout(() => {
//                         console.log("phoneid ",phoneid);
//                         resolve( 200)
                        
//                 }, 2000);
//         })
// }

//  (async function  id( ) {

//         console.log ("lanching data : 22-3-2025")
//         await phones("iphone12");
//         console.log("lanching  data : 22-7-2025")
//                         await phones("iphone14");
   
//         console.log("lanching  data : 1-2-2026")
//        await phones("iphone17")
// })();

// " https://api.thecatapi.com/v1/images/search";

 async function  data() {
        let response = await fetch(" https://api.thecatapi.com/v1/images/search");
console.log(response);
let output = response.json();
console.log(output)
// document.querySelector("body").innerText=; 
}

data ()