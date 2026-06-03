

                         //# Phase 6 — Browser Storage

        // (1) localStorage

    //use : localstoeage ma ak vat key and value set kariya pachi te automaticaly remove thati nathi tamare ane remove karvi pade che te browser close thaya pachi pn set j re che.



        // let inpu = document.querySelector(".inpu");
        // let btnone = document.querySelector(".btnone");

        // btnone.addEventListener("click", function(){
        //     localStorage.setItem("age", inpu.value);
        // })

        //(2)

    //     localStorage.setItem("studentid","2929");
    //    let data =  localStorage.getItem("name");
    //    console.log(data) 

      
                          // all usefull methods


    //     localStorage.setItem("name","john");
    //     localStorage.setItem("age","20");
      

    //   let namedata =   localStorage.getItem("name");
    //   console.log(namedata);

    //   localStorage.removeItem("age");

    //   //localStorage.clear();                // all data remove from local storage

    //   //console.log(localStorage.length);   // it will show how many data store in local storage    

    // //   console.log(localStorage.key(0));   // it will show the key name of data store in local storage



                        //sessionStorage


    //use : sessionStorage a khali current session ma data store kare che te browser close thaya  ya to pachi te  new tab ma open karva ma ave tayre data remove thai jase.

// sessionStorage.setItem("name","john");
// sessionStorage.setItem("age","20");

// let get=sessionStorage.getItem("name");
// console.log(get);

// sessionStorage.removeItem("age");

// // sessionStorage.clear();                // all data remove from session storage

// // let len = sessionStorage.length;   // it will show how many data store in session storage
// // console.log(len);

// // let keyiszero = sessionStorage.key(0);   // it will show the key name of data store in session storage
// // console.log(keyiszero);



                                        


                                                    //# Phase 7 — API & JSON


    //(1) json

   // explain : jSON stands for JavaScript Object Notation. It's a text format used to store and exchange data.
 

   //(1) json.stringify() 

//    const person = {
//   name: "Alice",
//   age: 25
// };

// const json = JSON.stringify(person);        //convet js obj in to the json string

// console.log(json);


//(2)json.parse()

// const json = '{"name":"Alice","age":25}';

// const person = JSON.parse(json);             //convert  to the json str in to the js obj

// console.log(person);



                                            //* REST API



        //A REST API (REpresentational State Transfer API) is a way for applications to communicate over HTTP.

 //  Client (browser/app) → places a request
// REST API → receives the request
// Server → processes it and returns data
// Client → receives the response



                                            //* Fetch 


//fetch() is a built-in JavaScript function used to make HTTP requests to APIs and servers.

//besically sem to the feching data but in detils