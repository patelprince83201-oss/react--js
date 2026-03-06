let boxes = document.querySelectorAll(".box")
let resetbtn = document.querySelector("#reset-btn");
let newgambtn = document.querySelector(".newbtn")
let msgcon = document.querySelector(".msg-con")
let msg = document.querySelector("#msg");

 let turno= true;   /*chech the turn o or x*/


 const winningpattens=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],

 ];

     const resetgame =()=>{
        turno= true;
        enabledbox();
        msgcon.classList.add("hide")
     }

 boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turno === true){
            box.innerText="o"
            turno=false;

            
        }else{
            box.innerText="x"
            turno=true;
        }
        box.disabled=true;
         /*&btn ko stop kardiya ak bar click karne ke bad voo value chnage nahi karsakte*/

         checkwinner();

    });
 });

 const disabledbox =()=>{
    for( box of boxes){
        box.disabled = true;
        }
 }

 const enabledbox =()=>{
    for( box of boxes){
        box.disabled = false;
        box.innerText=""
        }
 }

 const showwinner=(winnwr)=>{
  msg.innerText=`conguratulations, winnwer is ${winnwr}`
  msgcon.classList.remove("hide")
  disabledbox();
 };

 const checkwinner =()=>{
    for(let patten of winningpattens){

        let pos1val =boxes[patten[0]].innerText;
        let pos2val =boxes[patten[1]].innerText;
        let pos3val =boxes[patten[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log( "winnwr".pos1val)
                
                showwinner(pos1val);

            }
        }

        };
    };


    newgambtn.addEventListener("click",resetgame);
        resetbtn.addEventListener("click",resetgame)



 