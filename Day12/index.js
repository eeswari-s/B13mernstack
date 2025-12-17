

import express from 'express';


const app = express();


app.listen(3000, () =>{
    console.log("Server is running on port 3000");
});

const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});

app.get('/',(req,res)=>
{
    res.send("hai im get method");
})

const products = [
    {id:1, name:"laptop", price:50000},
    {id:2, name:"mobile", price:20000},
    {id:3, name:"tablet", price:15000}
];

app.get("/products",(req,res)=>{
    console.log("products data : ",products);
    res.status(200).json(products);
});



