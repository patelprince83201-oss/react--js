                                              // //class and obj




                // let employe ={
                //     text (){
                //         alert('text reat add  10 %')
                //     },
                //     name:"raj",
                // }

                // let meet ={
                //     salary:'100000',
                // }

                //   let raj ={
                //     salary:'100000',
                // }
                //   let prince ={
                //     salary:'100000',
                // }
                //   let darling  ={
                //     salary:'100000',
                // }

                //  meet.__proto__=employe;
                //  raj.__proto__=employe;
                //  prince.__proto__=employe;
                //  darling.__proto__=employe;

    

                              ///// class

    
// class student {
//     constructor(studenttype,std,job){
//         this.studenttype=studenttype;
//         this.std=std;
//         this.job=job;

//     }

//     present (){
//         console.log('student attend the class')
//     }

//     absend(){
//         alert("studnet dost't attend the class")
//     }

  
// }

// let prince = new student("machinical","10th","not placemnt");

// let meet = new student("dimploma","8th","palced");


                               //(2)



// class cardempo {

//     constructor(model,color,price){
//         console.log('car detils')
//         this.model= model;
//         this.color= color;
//         this.price=price;


//     }
//     stop(){
//         console.log('car was stop')
//     }
//     start(){
//         console.log('car was start ')
//     }
  
    
// }
// let bmw = new cardempo("M46","matblack",1.2cr );
// let marchidesbanch = new cardempo("sclass","matdarkblue","1.7cr");


                                    //(3)
// class bankemplyedata {

//     constructor  (name,age,salery,filde){
//         this.name=name;
//         this.age =age;
//         this .salery=salery;
//         this.filde=filde;

//     }

//     id(){
//         console.log('id is requred for all bank mambers')
//     }
// }

// let mohon = new bankemplyedata('mohon',22,'30000','accounter')


                             //class inheritance in class


//                                                  //(1)
// class person {
//     eat(){
//         console.log('eat the food')
//     }

//     sleep (){
//         console.log('echa person can sleep')
//     }
// }

// class paythondeveloper extends person {
//     constructor(name) {
//         super(),                        //chlid class na under constracter banaviye to super() key no user karvo
                                            // pade . ano use a che ke a perent na constracter pela call thava de che
                                            // mianly super key use karva mate ak class beja class ne extend karvu joi a
//         this.name=name;
//     }

//     work(){
//         console.log('good strcturing python code ')
//     }

// }


// class doctor extends person {
//     constructor(name) {
//         super(),
//         this.name=name;
//     }

//     work(){
//         console.log('phisyo therepis ')
//     }

// }


// let dr1 = new doctor('dr.prince')
// let dr2 = new doctor('dr.maheta')


                                         //(2 )


// class carexpo {
//     color(){
//         console.log('diffining the color')
//     }

//     numberplat(){
//          console.log('number plate are required')
//     }

//     fourwells(){
//         console.log('four wells are reuired  in a cars ')
//     }
// }

// class carsdata extends carexpo{

    
//     constructor(carname,color,numberplat,fourwells){
//         super(),
//         this.carname=carname,
//         this.color=color,
//         this.numberplat=numberplat,
//         this.fourwells=fourwells;

//     }

//     carhight() {
//          console.log('car hight was approx 25miter')
//     }
// }

// let car1 = new carsdata("forctuner",'matblack','Gji4up6666',"highweelsuppor");
// let car2 = new carsdata('Aluto','white',"Gjsp3421","basicsupport")

                               //(3)

// class studentdata {
//     constructor(){
        
//         console.log('sharing the student your data')
//     }

//     sleeptime(){
//         console.log('sleeping time is 10.pm')
//     }
// }
          
             

// class studentone extends studentdata{
//     constructor(name,id,enrollnum,scoure){
//                         super()

//         this.name =name ,
//          this.id=id,
//         this.enrollnum=enrollnum,
//         this.scoure=scoure


//     }

//     present(){
//         console.log('present')
//     }

//     absend (){
//         console.log('absend')
//     }
// }

// let prince = new studentone('prince',121,1,'marks :99.97' )
 


                                                //(4)

                                    
// class student {
//     constructor(name){
//         this.name =name;

//     }

//     sleep(){
//         console.log('student can be sleep')
//     }
// }

// class itstudent extends student{
//          constructor(name,id){
//             console.log('diffine id');
//             super(name);                   //main point super class na under name pass kari u je perent class thi ave che
//             this.id = id;
//          }

//          work(){
//             super.sleep()                    //a sytax lakhva thi pela sleep call thay pachi work. call : student1.work()
//             console.log('slowed problem thorgh coding')
//          }

// }

// let student1 = new itstudent("prince",121)


                                      
                                                   //projcet


// let dataviwe = [200000,300000,130000,324000]

// class user{
//     constructor(name,email){
//         this.name=name
//         this.email=email

//     }

//     data(){
//         console.log(`data is ${dataviwe}`)
//     } 
// }

// class Admin extends user{

//     constructor(name,email){
//         super(name,email)
//     }

//     editdata(){
//           dataviwe.push(30,550,1202,1399,15999)
//     }
// }
// let s1 = new user('prince',"prnce@131hamil.com")
// let s2= new user('meet',"meet@131hamil.com")

// let admin1 = new Admin('raj',"raj121@gmail.com ")


                                                   // try and catch block

// try{
// let data = 232;

//  function info (params) {

//     console.dr(data)
    
// }
// info()

// }catch(err){
//     console.log(err)
// }

// function sum(a,b) {
//     return(a+b);
    
// }
// let res =sum(2322,4324); 
// console.log(`totel sum is : ${res}`)

                                           //(2)



// let a = 33;
// let b = 32;
// console.log(`sum is :${a+b}`)

// try{
//     coloen.log(`sub is :${a-b}`)


// }catch(err){
//     console.log(err)

// }

// console.log(`malti is :${a*b}`)
// console.log(`divid is :${a/b}`)
                                   


                                             // callback

                                
// const data =()=>{
//     console.log(123);
// }

// setTimeout(data,300)

//(2)


// function sum(a,b) {
//     console.log(a+b)
// }

// function add(a,b,sumcallback) {
//     return sumcallback;
    
// }

// console.log(sum(1,2))


//(3)

// let data = [2,32,32,32];

// let sum = data.reduce((curr,res)=>{
//      return curr  + res;
// })
// console.log(sum)


                                         //callback hell


// function getdata (getid,getnextdata){
//    setTimeout(() => {
//         console.log('data is:',getid);
//         if(getnextdata){
//     getnextdata();

//         }
//    }, 1000);
// }


// console.log("fechingg data1...")
// getdata(1,()=>{
//     console.log("fechingg data2...")
//     getdata(2,()=>{
//         console.log("fechingg data3...")
//         getdata(3,()=>{
//             console.log("fechingg data4...")
//             getdata(4)
//         })
//     })
// })


                                            //(2)

// function getnames(nameid,getnextname) {
//    setTimeout(() => {
//      console.log(`name is :${nameid}`);
//      if(getnextname){
//              getnextname();

//      }
     
//    },200);
// }

// getnames('prince',()=>{
//     getnames('raj',()=>{
//         getnames('meet chavada')
//     })
// })



                                                        //promise
//(1)    use of .then and .catch

// const getpromise = ()=>{

//     return new Promise((res,rej)=>{
//     // console.log("prince")
// rej(' network erro');
//  });
// }

// let res = getpromise( );
// res .then((res)=>{
//     console.log( `reslut message : ${ res}`)
// })

// res.catch((e)=>{
//     console.log(e)
// })


// (2)                  promise fullfilde and panding batava mate and origanl ma promise no use avi rete thay



// function getdata(getid,nextdata) {
//     return new Promise((res,rej)=>{

//         setTimeout(() => {
//     console.log('getdata id is :',getid);
//     res('done promise success alert')

//     if(nextdata){
//         nextdata();
//     }

// }, 4000 );
//     })
// }

// let promise = getdata(1)
// console.log(promise)


//(3)


// const data=() =>{
//     return new Promise ((res,rej)=>{
//         let data = 2323;
//         console.log(`data is : ${data}`);
//         res(`accul data provide is :${data}`)
//     });
// }

// let promise = data( );
// promise.then((res)=>{
//     console.log(res)
// });


                                        // probelm in promise is = promise chine

//  //(1)
    
// const anysnfunction = ()=>{
//     return new Promise((res,rej)=>{
//         setTimeout(() => {
//             console.log("get data1");
//             res('success ')
            
//         }, 2000 );
//     })
// }

// const anysnfunction2 = ()=>{
//     return new Promise((res,rej)=>{
//         setTimeout(() => {
//             console.log("get data2");
//             res('success ')
            
//         }, 2000 );
//     })
// }

// const anysnfunction3 = ()=>{
//     return new Promise((res,rej)=>{
//         setTimeout(() => {
//             console.log("get data3");
//             res('success ')
            
//         }, 2000 );
//     })
// }




// anysnfunction( ).then((res)=>{

// anysnfunction2().then((res)=>{

// anysnfunction3( ).then((res)=>{
    
// })

// })
// })


//(2)

// const login = (username)=>{

//     return new Promise ((res,rej)=>{
//        setTimeout(() => {
//         console.log(`username is : ${username}.`);
//         res('success')
//        }, 3000);
//     })
// }

// const login2 = (password)=>{

//     return new Promise ((res,rej)=>{
//         setTimeout(() => {
//             console.log(` pass is: ${password}`);
//         res('success')
//         }, 1000);
//     })
// }


// login('prince').then(()=>{
// login2(5454).then(()=>{
// })
// })



                     //(3)  promise chining in  a  getdata and nextdata wihout declered nextdata

                            



// function getdata(getid) {
//     return new Promise((res,rej)=>{

//         setTimeout(() => {
//     console.log('getdata id is :',getid);
//     res('done promise success alert')

// }, 1000);
//     })
// }

// getdata(1).then((res)=>{
//     return getdata(2).then(()=>{
//         return getdata(3)
//     }).then((res)=>{
//         console.log(res )
//     })
// })



                                        //ancy awita



// function api(){
//         return new Promise((res,rej)=>{
//             setTimeout(() => {
//                 console.log('water data');
//                 res(200);
//             }, 2000);
//         })
// }
     
//  async function callapi(params) {
//      await api();
 
// }


                                        
                                              //(2)


//  function getdata(getid) {
//     return new Promise((res,rej)=>{
//         setTimeout(() => {
//     console.log('getdata id is :',getid);
//     res('done promise success alert')

// }, 1000);
//     })
// }

// (async function apidatafeching(params) {
//      await getdata(1);
//           await getdata(2);

// })()


                                            //(3)


// function user(username,pass) {
//     return new Promise((res,rej )=>{
//         setTimeout(() => {
//             console.log(`user id name is : ${username}.  user pass is : ${pass}`);
          
//             res('login in instagarm')
//         }, 1000);
//     })
    
// }


//  (async function () {
//     console.log(`uer one data feching..`)
//      await user('prince',40);
//     console.log('user two data feching..');
//     await user ('priya',2223);
// })();




                                             // fetch api



                                             //(1)

// let url ="https://www.abibliadigital.com.br/api/verses/nvi/sl/23Search";
// let printmess = document.querySelector('.para')
// let btn = document.querySelector('.click')
// let body = document.querySelector('body')



// btn.addEventListener("click",()=>{

//     const accessdata = async () => {
//     const response =  await fetch(url);
// console.log(response);
// let transform = await response.json();
// printmess.innerText=transform.msg;
// printmess.classList.add("printstyle")
// body.style.backgroundColor="rgb(196, 186, 186)";


// }
// accessdata()

// })


                                   //(2)

        
// let url = "https://api.thecatapi.com/v1/images/search";

// let body = document.querySelector("body");


// let img = document.createElement('img');
// img.alt="cat imag";
// img.style.height="30rem"
// img.style.width="30rem"


// body.appendChild(img)

// async function getdata(params) {
    
// let response = await fetch(url);
//  let tarnsfrom = await response.json()
//  img.src =tarnsfrom[0].url

// }

// getdata()



                         //primetiv data type

// let str = "prince";
// console.log(str)
// let num = 233;
// console.log(num)

// let data ;
// console.log(data)

// let value = null;
// console.log(value)

// let boolne = "true";
// console.log(boolne)

// let stmbol = Symbol('id')
// console.log(stmbol)

 
                            //non- primetiv
      //obj,array,fun

// let obj = {
//     name : 'prince',
// }
// console.log(obj)