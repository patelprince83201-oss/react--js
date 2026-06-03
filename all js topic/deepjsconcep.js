
  


                    // # Phase 5 — Deep JavaScript Concepts

                     

                           // #scope and hostiong

    //(1)  globl scope

//use : the scope can accessed from anywhere in your code

    
// let name ="prince"           //function ni under bi name acess thay che karan ke let var = 10 globel che atale 
                               
// function studentname (){
//  console.log(`inside the function acces the name: ${name}`)
// }

// studentname()

// console.log(`globelly acces  : ${name}`)



                            //fucntion scope

      // use : Function scope no matlab e che ke je variable function ni andar declare karyo hoy, tene fakt e function ni andar j access kari sakay, function ni bahar nahi.

      //(1)

//       function name(stuname ) {
//         let marks = 90;
//         console.log(marks)
//         console.log(stuname)
       
//       }

//       name("prince")

        //( 2)

       //  function value() {

       //        let x = 20;
       //       setTimeout(() => {
       //        console.log(x)
       //       }, 1000);
       //  }
     
       //  value( )


       //(3)

//  function test (params) {
//   if(true){

//       var a =10;    //var use kari u che atale if na block ni bar bi ane access male che pn fuction na bar nay male     

//  }
//      console.log(a)
// }
//  test()


                         //block scope

     //(1)

//      function name(params) {
//         let studnet = "raj"          // access successfully
//         console.log(studnet)
//      }
//      name()

//      console.log(student)             //vartiabel is not deffine 


     //(2)

//    if(true){
//        let a = 10;
//        let calling = "prince patel";

//        console.log(`value is ${a}. name is ${calling}`)
//    }
   


                       //hosting

//use : Hoisting etle JavaScript code execute karta pehla declarations ne memory ma upar lai jay che. Etle ketlak variables ane functions ne declare karta pehla pan use kari shakai che.


//(1)


// console.log(x); // undefined

// var x = 10;              //undine ape che km ke var user kari u che jo let user kariye to error malse 

// console.log(x); // 10




//(2)

          //*********fucntion hosting ********* */

//        greet()                  // funton che atale declre thay che pahela pn
// function greet(params) {
//        console.log('hello i am hosting')
// }
   
       //*******variabel hosting ****

// console.log(a)              // declre vager error ape che

//    a = 10;
// console.log(a)               //declre kariya pachi access thay che




                        //## Closures

       //use : Closure etle  function ne tena outer function na variables yaad rahe, even outer function execute thai ne complete thai gaya pachi pan.

      //main use :closure no actual benefit tyare dekhay che jyare outer function complete thai gaya pachi pan inner function outer variable ne access kare.


       // function data(params) {
       //        let name = 'prince';

       //   function excuted() {
       //        console.log(name);
          
       //   }

       //     return excuted;
              
       // }

       // let res = data();
       // res()


       //(2)

       // function datacount (params) {
       //        let count = 0;

       //        function addone(params) {
       //               count++;
       //               console.log(count)
       //        }

       //        return addone;
       // }

       // let countplus = datacount();
       // // countplus()      
       // //  countplus()
       // //  countplus()
       // // countplus()
       // // countplus()
       // // countplus()


       // //(3)
   
       // function sum() {

       // let a = 10;
       // let b = 40;
              
       // function addboth() {
       //        console.log(`sum is : ${a + b}` )
              
       // }
       // return addboth;

       // }

       // let res = sum();
       // res()