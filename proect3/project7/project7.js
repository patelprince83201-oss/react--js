
   

    let input = document.querySelector(".pass");
let btn = document.querySelector(".click");
let para = document.querySelector(".para")

btn.addEventListener("click", (e) => {
   
  if(input.value.length <= 8 && input.value.length >= 1){
    para.innerText = "login successfull";      
  }else{
  }
});










