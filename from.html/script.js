 
//  setInterval(()=>{

//     data=new Date();

//     htime = data.getHours();
//     mtime = data.getMinutes(); 
//     stime = data.getSeconds();

//     hrotation =30*htime+mtime/2 ;
//     mrotation =6*mtime; 
//     srotetion=6*stime;

//    hours.style.transform=` rotate(${hrotation}deg)`;
    
//     minutes.style.transform =` rotate(${mrotation}deg)`;
    
//     seconds.style.transform =` rotate(${srotetion}deg)`;
//  },1000)


// setInterval(()=>{

//    date = new Date();//declaerd the date not data
//    htime = date.getHours();
//     mtime = date.getMinutes();
//      stime= date.getSeconds();


//       hrotation =30*htime+mtime/2 ;
//     mrotation =6*mtime; 
//     srotetion=6*stime;

//     hours.style.transform=` rotate(${hrotation}deg)`;
    
//     minutes.style.transform =` rotate(${mrotation}deg)`;
    
//     seconds.style.transform =` rotate(${srotetion}deg)`;

   
// },1000)
 




setInterval( ()=>{

  d = new Date();

  htime = d.getHours();
    mtime = d.getMinutes();
      stime=d.getSeconds();

      hrotetion = 30*htime+mtime/2;
            mrotetion = 6*mtime;
                  srotetion = 6*stime;
                
    hours.style.transform =` rotate(${hrotetion}deg)`
        minutes.style.transform =` rotate(${mrotetion}deg)`
                seconds.style.transform =` rotate(${srotetion}deg)`

},1000)









