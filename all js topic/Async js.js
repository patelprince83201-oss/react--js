


           //  # Phase 4 — Advanced JavaScript + ## ES6+ (VERY IMPORTANT)



        //(1) stetimeout

        //use : stetimeout is a js Function.run a code for some spacifie delay

        // setTimeout(() => {
            
        //     function sum(a,b) {
        //         return a+b;
        //     }
        //     let res = sum(34,55)
        //     console.log('sum is :',res)
        // }, 2000);


                      //(2)  setInterval

    //(1)

// let data = setInterval(()=>{
//     console.log("hello")
// },500)


    //(2)

// setInterval(() => {
//     console.log(new Date().toLocaleTimeString())    //time mate 
// }, 1000);

     //(3)

// let count = 0;
// setInterval(()=>{
//     count++;
//     console.log(`coundown : ${count}`)
// }, 500)


        //(4)

// setInterval(()=>{

//     console.log("hello");

//    setTimeout(()=>{
//              console.log("prince");
//    },1000)

// },500)     


                          //* callback



// function greet(name) {

//     console.log(`name is : ${name}`)
    
// }

// function passname(printname) {
//      printname(name)
// }

// greet('prince')

       //(2)

// setTimeout(()=>{
//     console.log("hello ")
// })


        //(3)

// let array = [20,30,40];
//   let data = array.reduce((res,curr)=>{
//     return res + curr;
// })
//     console.log(data)

         //(4);

// function add(a,b) {
//     console.log(a+b);
    
// }

// function sub(a,b) {
//     console.log(a-b)
// }

// function final(a,b,opration) {
//     opration(a, b)
// }

// final(10,4,add)
// final(50,10,sub)   


                      //callback hell (probelm)


// function  detils (name,nextname) {
//     setTimeout(() => {
//         console.log(`student : ${name}`);
//         if(nextname){
//             nextname()
//         }
//     }, 1000);
    
// }

// detils("prince",()=>{
//     detils('raj')
// });



             //(2)



// function userids (userid,nextuserid) {
//     setTimeout(()=>{
//         console.log(`user id is :${userid} `);
//         if(nextuserid){
//             nextuserid()
//         }
//     },1000)

// }

// userids(1 ,()=>{
//     userids(2,()=>{
//         userids(3)
//     })
// });



                      //promise;

        

// function  detils (name,nextname) {

//     return new Promise((res,rej)=>{
      
//          setTimeout(() => {
//         console.log(`student : ${name}`);
//         res(200);
//         if(nextname){
//             nextname()
//         }
//     }, 1000);
    
//     })
   
// }


//  detils("prince").then((res)=>{ 
//         console.log(res)
// detils("rajmani").then((res)=>{
//                 console.log(res)

// })
// //  })

    
            //(2)  user name get thay pachi j pass get thay jo user name na male to pass ni get na tahy
            
// function instagremid(udername) {
//     return new Promise((res,rej)=>{
//         setTimeout(() => {
//             console.log(`username is ${udername}`);
//         res('get the user name ')
//         }, 2000);
//     })
    
// }


// function instapass(userpass) {
//     return new Promise((res,rej)=>{
//         setTimeout(() => {
//             console.log(`userpass is ${userpass}`);
//         res('get the user pass  ')
//         }, 4000);
//     })
    
// }

// let p1 = instagremid("prince");
// let p2 = instapass(2131);

// p1.then((res)=>{
//     console.log(res)
// })

// p2.then((res)=>{
//     console.log(res)
// })



                       // async / await 


        //(1)


// function  detils (name,nextname) {

//     return new Promise((res,rej)=>{
      
//          setTimeout(() => {
//         console.log(`student : ${name}`);
//         res(200);
//         if(nextname){
//             nextname()
//         }
//     }, 1000);
    
//     })
   
// }

// const res = async ()=>{
//         console .log("calling student1 name ...")
//   await detils("prince")
//           console .log("calling student2 name ...")
//     await detils("meet")

//     console.log('fecha the all requried data')

// }
// res()

      //(2)

// function realdata(dataid) {
       
//         return new Promise ((res,rej)=>{

//             setTimeout(() => {
//                 console.log(`data is ${dataid}`); 
//             res('successfully get the data')
//             }, 700);

//         })
        
// }

// const res = async()=>{
//         await realdata(`data one : ${5000}`);
//         await realdata(`data two : ${2000}`);
// }

  
                      //  fetch api


  //(1)

// let body = document.querySelector('body');

// let img = document.createElement("img");
// img.alt="cat img";
// img.classList="imgstyle"
// body.append(img)


//  async function fechingdata(params) {
//         let response = await fetch('https://api.thecatapi.com/v1/images/search');
//         const realres = await response.json();
//          img.src=(realres[0].url)
// }

// fechingdata()


//(2)

//  async function data() {

// let resposne =  await fetch("https://jsonplaceholder.typicode.com/posts?utm_source=chatgpt.com");
// const realdata = await resposne.json();

//  for(let real of realdata){
//         let body = document.querySelector("body");

//  const para = document.createElement("p");
//  para.innerText=real.title;
//  body.appendChild(para)
//  }
        
// }
// data()

             
                       // try/catch blocks

// use : hendal the runtime error.wihout stoping the code excution


//(1)

//  async function data() {

// try{

// let resposne =  await fetch("https://jsonplaceholder.typicode.com/posts?utm_source=chatgpt.com");
// const realdata = await resposne.json();

//  for(let real of realdata){
//         let body = document.querySelector("body");

//  const para = document.createElement("p");
//  para.innerText=real.title;
//  body.appendChild(para)
//  }
//  }catch(e){
//         throw new Error(e.message);      
        
// }finally{
//         console.log('finally is done')
// }
        
// }
//   data()
// console.log('hello ')


  //(2)

   
//    try{
//           let divide = 10 /0;
//   console.log(divide)
//    }catch(e){
//         console .log(e.message)
//    }finally{
//         console.log('its done')
//    }

     //(3)

// function usernum(a,b) {

//   if ( b === 0){
//        throw new Error("num can not divide by zero");
       
//   }
//   return a / b        
// }

// try{
//         console.log(usernum(10 ,0));
// }catch(e){
//         console.log(e.meassage);
// }finally{
//         console.log("check the res")
// }


 //(4)   

//  function myfun(params) {

//         let  x= document.querySelector(".inpu").value;

//         try{
        
//         if(x == "")throw ("plese enter the valide input"); 
//         if(isNaN(x)) throw ('please enter the number');
//         if(x < 5) throw("please enter the number greater then 5")
//         if(x > 25) throw("please enter the number lees then 25");
//         else{
//                 let para =document.querySelector(".para")
//                 para.innerText="number is :" + x;
                
//         }
// }catch(e){
//         console.log(e);
// }finally{
//         console.log('input data')
// }

//  }


                     //* throw


// use : throw no use apade tyare kariye chi jayre apade erro ne customize karvi hoy 


        //(1)

// try {
//   throw new Error("Invalid input");   //customize erro
// } catch (err) {
//   console.log(err.message);
// }


       //(2)

//  function myfun(params) {

//         let  x= document.querySelector(".inpu").value;

//         try{
        
//         if(x == "")throw ("plese enter the valide input");    //castomise errors
//         if(isNaN(x)) throw ('please enter the number');
//         if(x < 5) throw("please enter the number greater then 5")
//         if(x > 25) throw("please enter the number lees then 25");
//         else{
//                 let para =document.querySelector(".para")
//                 para.innerText="number is :" + x;
                
//         }
// }catch(e){
//         console.log(e);
// }finally{
//         console.log('input data')
// }

 //}



                             // * finally

        //use : try block error btave ya to excute kare pn bane time finally block run thase j

        //(1)
// function data(a,b) {

//  return a /b ;
        
// }

// try{
//         console.log( data(1090,20))
// }catch(e){
//         console.log(e)
// }finally{
//         console.log("data divition proccess")    //all ways excuted
// }



let a = 10;                   //defult export 
export default a;


export let array = [20,30,40];         //named export  
