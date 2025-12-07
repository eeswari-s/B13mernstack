



function getName()
{
    return new Promise((resolve)=>{
    setTimeout(()=>
    {
        resolve("Name: logesh");
    },1000);


});
}


function getAge()
{
    return new Promise((resolve,reject)=>{
    setTimeout(()=>
    {
        reject("Age: 25");
    },2000);


});
}

function getCourse()
{
    return new Promise((resolve)=>{
    setTimeout(()=>
    {
        resolve("couse: mernstack");
    },1500);


});
}

console.log("promiseall");

Promise.all([getName(),getAge(),getCourse()])
.then((allData)=>
{
    console.log(" all data fetched");
    allData.forEach((item)=>console.log(item));
})
.catch((err)=>
{
    console.log("erroer: ",err);
})
