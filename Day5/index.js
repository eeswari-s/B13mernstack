

console.log("started");

  setTimeout(() =>{
    console.log("step1");

            setTimeout(()=>{
             console.log("step2");
               

                     setTimeout(()=>{
                     console.log("step3");
                        
                        setTimeout(()=>{
                          console.log("step4");
                        
                        },1000);
                    },2000);
                },4000);
            },3000);

console.log("ended")