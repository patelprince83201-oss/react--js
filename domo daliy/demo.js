// // let input = document.querySelector(".input")
// // console.log(input)

// // let buttons = document.querySelectorAll(".buttons");
// // console.log(buttons)

// // let string ="";
// // let arr = Array.from(buttons);
// // arr.forEach(button =>{
// //     button.addEventListener('click',(e)=>{
// //         if(e.target.innerHTML =="="){
// //             string= eval(string)
// //             input.value=string;
// //         }else if(e.target.innerHTML =='AC'){
// //             string="";
// //           input.value="";

// //         }else{
            
// //         string += e.target.innerHTML;
// //         input.value=string
// //         }
        
        
// //     });
// // }) ;



// let buttons = document.querySelectorAll(".buttons");

// let input = document.querySelector(".input");   


// let string ="";

// let arr= Array.from( buttons);
// arr.forEach(button =>{
//     button.addEventListener("click",(e)=>{
//         if(e.target.innerHTML=="="){
//             string=eval(string);
//             input.value=string;
//         }else if(e.target.innerHTML=="AC"){
//             string="";
//             input.value=string;
//         }else{
//             string += e.target.innerHTML;
//             input.value=string;
//         }


//     });
// });


// mycode

let string ="";

let buttons = document.querySelectorAll(".buttons");
let input = document.querySelector(".input")

Array.from(buttons).forEach((buttons)=>{
    buttons.addEventListener("click",(e)=>{
   if(e.target.innerHTML== "="){
     string =eval(string);
    // let input = document.querySelector(".input").value=string;
    input.value=string;
   }else if(e.target.innerHTML=="AC"){
     string=""
     input.value=string;
   }else{
     string += e.target.innerHTML;
     input.value=string;

   }
    })

})













// let arr= Array.from(buttons);
// arr.forEach(button =>{
//     buttons.addEventListener("click",(e)=>{
//         if(e.target.innerHTML == "="){
//             string=eval(string);
//             input.value=string;

//         }else if(e.target.innerHTML== "AC"){
//             string=""
//             input.value=string;

//         }else{
//             string= string+e.innerHTML;
//             input.value=string;
//         }
//     })
// });