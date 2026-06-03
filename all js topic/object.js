

                            // (obj)


      //1(Nested objects)

// let student = {

//     name:'prince',
//     age:33,

//    data :{
//     data1:12,
//     data2:322,
//    }

// }
// console.log(student.data.data1=33 )
// console.log(student.data)

                           
                           //dip nested

// let addresh = {
//     user:{
//         id:{
//             name : 'prince',
//             age:21,
//         }
//     },

//     city:{
//         location:{
//             vastral :'c-322 radhika park'
//         }
//     }
// }

// console.log(addresh.user.id.age++);
// console .log(addresh.city.location.vastral).



                       // * Object destructuring
 
        //(1)
// let array = [ 2,3,4,32,40,50,66,70,55,66];    // its syntax as well array exampal
// let [ a, , ,...rest]=array;
// console.log(a,rest)


            //(2)
// let student = {
//     id :{
//         name : 'prince',
//         age :23,
//         marks:90,
//         socured :2,
//     }
// }

// const  {name,age , ...rest}=student.id;
// console.log(name,rest);


            //(2)

//   let addresh = {
//     user:{
//         id:{
//             name : 'prince',
//             age:21,
//         }
//     },

//     city:{
//         location:{
//             vastral :'c-322 radhika park'
//         }
//     }
// }

// const {name,age} = addresh.user.id
// console.log(name,age)

// const {vastral} = addresh.city.location
// console.log(vastral)



                               //spread oprater 


//The spread operator (...) is used to expand or copy values from arrays or objects.


//(1)

// let arr = [2,3,4,5];
// let array2 = [...arr]
// console.log(array2)

//(2)

// let student = {
//     name:'prince',
//     age:22 ,
// }

// console.log({...student})

//(3)

// let a =[1,2];
// let b =[3,4];
// let access = [...a,...b];
// console.log(access)


                             //  obj methods


                           //  1(Object.keys)
 // use:its return obj keys

// let student ={
//     name :'prince',
//     age:22,
// }

// console.log(Object.keys(student))


//                      // 2(Object.values)

//return all values of the obj

// let student = { 
//     name :'prince',
//     age:21,

// }

// console.log(Object.values(student))


                        //3(Object.entries())

          //  use:return the key value in a nested obj formet


// let student = {
//   name:'prince',
//   marks:22,
// }
// console.log(Object.entries(student))


                            //4(object.assign())

          //use:Copies or merges objects.

// let student = {
//   name:'prince',
//   age:22,

// }

// let rohon ={ 
//   present:33,
//   adbsend:70,
// }

// let combine =Object.assign(student,rohon)
// console.log(combine)



                      //5 Object.freeze()

       // use : object ne chage na kari sakay jayre object.freeze()


//   let student = {
//     name :'prince',
//     age:33,
//   }
 
//  Object.freeze(student);        //not the chnage  orignal value
  
// student.age=233;
// console.log(student)



                                  //6 Object.seal()

            //use : oje ma je proprty exisit kare che ane update kari sake 
             //  but new proprty ne add and remove na kare

  // let student = {
  //    name : 'prince',
  //    age:23,
  //   }
  //     Object.seal(student);

  // student.age= 40; 
  // student.marks =30;         // marks proprty obj ma nathi and obj.seal no use karva thi add nay thai sake obj ma
  // console.log(student)


                            // 7 hasOwnProperty()

              // use : check if propty are  exsis

    
// let student = {
//   name : 'prince',
//   age:23,
// }

// console.log(student.hasOwnProperty('data'))     // flase  = not exsis
// console.log(student.hasOwnProperty('name'))     // true  =  exsis

  


                            // 8  Object.fromEntries()
                        
                      
// let student = [ 
//   [name='prince',age=23],
//   [marks=23]
// ];

// Object.fromEntries(student)             //convert the array into the obj

// console.log(student)



                                      // 9 Loop Through Object

                            
// let obj = {
//   name :'prince',
//   age:23,
// }

// for (let key in obj){
//   console.log(key,obj[key] )
// }