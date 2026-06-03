 

                     // # Phase 3 — DOM & Browser

         
       // 1.document.querySelector
  

       //(1)
// let heding = document.querySelector('h1');
// heding.innerText =  heding.innerText + 'my name is patel prince'

   //(2)
// let btn = document.querySelectorAll('.btn');
// console.log(btn);

// btn[0].addEventListener("click",()=>{
//     console.log('hello')
// })

// btn[1].addEventListener("click",()=>{
//     console.log('kam cho maja ma !!')
// })
 

        //(2) document.querySelector


// const dataview = (()=>{

//         let h1 = document.getElementById('h1');  //getelementbyid ma # lagava ni jaur nathi
// console.log(h1.innerText);
// h1.style.backgroundColor="blue"
// h1.style.color='white'
    

// })
// dataview()
      


               //(3) createElement

// let body = document.querySelector('body');

// let h1 = document.createElement('h1');
// h1.innerHTML="<b>java script are sloveing every probelm</b>";
// body.appendChild(h1)
// console.log(h1)

     
// const div = document.createElement("div");
// let body = document.querySelector('body');

// div.className = "container";
// div.innerText='big container';
// body.append(div)


                        //(4) appendChild

//use : koi div che ana under clide tarike koi propty nakhavi hoy to ano use thay

// let div = document.querySelector('.stop');
// let para = document.createElement('p');

// para.innerText="this is para";
// div.appendChild(para)

// para.style.display='flex';
// para.style.justifyContent="center";
// para.style.paddingTop="10rem"

//(2)

   //use : create div create h1.h1 disply inside the div ele

// let div = document.createElement('div');
// let body = document.querySelector('body');

// div.classList="data";
// body.append(div)
// console.log(div)

// let h1 = document.createElement('h1');
// h1.innerText="inside the heding tag";
// div.appendChild(h1)












                       //Event




   //1=click

// let  btn = document.createElement('button');
// let body = document.querySelector("body")
// btn.innerText="click";
// body.append(btn);

// btn.addEventListener("click",function(){
//         let h1 = document.createElement("h1");
//         h1.innerText="btn was clicked";
//         body.append(h1);
//          h1.style.color ='green'

// })

    //2 input

//      let body = document.querySelector("body")

//     let input = document.createElement('input');
//     input.type="text";
//     input.placeholder="Enter your name"
//     body.append(input); 

//     input.addEventListener("input",(e)=>{
//         console.log(e.target.value)
//     })



      //3  change
    

   //use : exmpal user input ma jayre lakhe che tayre change nay thay pn chnage event a  jayre te stop thai ne side ma ya to enter press karse tayre chnage thase

//         let body = document.querySelector("body")

//     let input = document.createElement('input');
//     input.type="text";
//     input.placeholder="Enter your name"
//     body.append(input); 

//     input.addEventListener("change",(e)=>{
//         console.log(e.target.value)
//     })

     //(2)

// const select = document.getElementById("country");

// select.addEventListener("change", (e) => {
//     console.log("Selected:", e.target.value);
// });


                  //(3) submit

    //use : The "submit" event is used with a <form>, not directly with an <input>.
     
// let data = document.querySelector('.submition');

// data.addEventListener("submit",(e)=>{
//         e.preventDefault();          // aa use karva thi form ne malti time submit karavi sakay 
//         console.log('form submited ')
// })



                       //(4)keydown

   //use : koi key ne click karo tyere ana per event target thay.

      //(1)

// let data = document.querySelector("input");

// data.addEventListener("keydown",(e)=>{

//         // console.log(e.key);           //one on one key give me like: enter,p,backspce..
//         console.log(e.code )             //give me code and key like : keyD,keyE ect..
//         // console.log(e.ctrlKey )      //give me return true or false if clicke the right key then retun true.right key is ctrlkey in a keybord
//         // console.log(e.shiftKey)      // some as a ctrlkey 

// })


     //(2)


// let data = document.querySelector("input");

// data.addEventListener("keydown",(e)=>{

//       if(e.key === "Enter"){
//         console.log("you are on the enter")
//       }else if(e.key === "shift"){
//         console.log("you are click on shift")
//       }else{ 
//         console .log('you are click on worng key')
//       }

// })
