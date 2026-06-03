
                      //(2)  Operators


    //(Arithmetic)

    // let a = 10;
    // let b = 20;

    // console.log("addition",a+b);
    //     console.log("sub",a-b);
    //         console.log("malti",a*b);
    //             console.log("divide",a/b);
    //     console.log("Modulus",a%b);
    //     console.log("Exponentiation",a**b)
 

                                //(* Comparison)


// let a = 4 ;
// let b = 3;

// console.log(`equal to  :${a==b}`)   //compare only value
// console.log(`thipal equal to  :${a === b }`)  //compar value and also type
// console.log(`not equalto : ${a!=b}`) ;        //equal na hovu joi a to true ape
// console.log(`Strict not equal : ${a!==b}`)   //check the type and value
// console.log('greterthen',a > b);
// console.log(`Less than :${a < b}`);
// console.log(`greterthen equalto : ${a >= b}`) 
// console.log(`lessthen equalto : ${a <= b}`) 


                               //* Logical


           // (and(&&))

// let age = 29;
// let id = true;

// console.log(age >= 18 && id);   //mins : age 18 uper che atael true
//                                 //id bi che ana jode atale true



                          //(or ||)

// let age = 23;      //true
// let id = false;      //flase

// console.log(age >=18 || id);       //true - flase = true



                         //logical not( !)


// let a= 38;
// let id = true;

// console.log(!(a>18 && id))    //not(!) nu km che ke ane true ave to flase karvu 
                                 //and flase ave to true karvu

                            
                          //(Ternary)

    //use : condtion true hoy to frist return kare na hoy to sec return kare

        //  let age = 12;
        //  console.log(age >= 18 ? "adult" : "childe ")



        
        
   // (* Nullish coalescing) sing(??)


   //use: use case che ke avi condition ave ke apade null and undiffen j check karvu che tayre use thay 
    // na aa str ne na num na booln koi ne check nay kare onlyb undffine and null ne check karse

    // let data =null;
    // console.log(data ?? 232)    //null che atale 232 print karse

    
    // let game ;
    // console.log(data ?? 232)    //undiffen che atale 232 print karse

    // let socure = 21;
    // console.log(socure ?? 32)      //num value che atale 21 print karse




                   //   (* Optional chaining)  sing(?.)

        //use: ano use na kariye to koi value diffen na hoy ne apade console karaviye 
             //to erro avase but Optional chaining(?.) use karva thi message disply thase undefined


        
        // let data = null;
        // console.log(data.file);      //with out use error avse 

        
        // let data = null;
        // console.log(data ?.file);      //with use undiffen avase
