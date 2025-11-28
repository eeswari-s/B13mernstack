


//Products Data
  const products =[
    {id: 1,  name: "bag" ,price:450},
    {id: 2,  name: "shoes", price:1500},
    {id: 3,  name:"watch",  price:1000}
  ];

  let cart = [];

  function showProducts()
  {
    console.log("All products");

    products.forEach((item)=>
    {
        console.log(`ID: ${item.id} | NAME: ${item.name} | PRICE: ${item.price}`);
    });
  }

  showProducts();

  function addToCart(productId)
  {
    //find the product by id
    const product = products.find((p)=> p.id === productId);

    if(!product)
    {
        console.log("Product Not found");
        return;
    }
    cart.push(product);
    console.log(`added to the cart: ${product.name}`);
  }

  addToCart(1);
  addToCart(2);


  function showCart()
  {
    console.log("show cart page");
    
    if(cart.length ===0)
    {
        console.log("carrt is empty");
    }
    cart.forEach((item,index)=>
    {
        console.log(`${index+1}. ${item.name}- ${item.price}`);
    });
  }

  showCart();

  function cartTotal()
  {
    const total = cart.reduce((sum, item)=>sum + item.price , 0);
    console.log(`total Amount: ${total}`);
  }
  
  cartTotal();