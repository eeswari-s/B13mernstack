


const userDB ={
          name: "logesh",
          age:  25,
          course:"mernstack"
}


   function getUserData(){
    return new Promise((resolve, reject)=>
    {
        if(userDB)
        {
            setTimeout(()=>{
                resolve(`Name: ${userDB.name} Age: ${userDB.age} course: ${userDB.course}`);
            },5000)
        }
        else{
            reject("user not found");
        }
    });
   }

   getUserData().then((data)=>{
    console.log("user fetched ");
    console.log(data);
   })
   .catch((err)=>
{
    console.log(err);
});