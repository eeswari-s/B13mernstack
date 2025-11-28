

fetch("https://dummyjson.com/recipes")
.then(res =>res.json())
.then(data =>{
    console.log("all Recipies: ", data.recipes);

    //first 5 recipe names

    console.log("first 5 recipe");
    data.recipes.slice(0,5).forEach(r =>console.log(r.name));


    //get by id
    fetch("https://dummyjson.com/recipes/11")
    .then(res =>res.json())
    .then(recipe11 => {
        console.log("11th recipe: ",recipe11);

        //inhredings of the first recipe
        console.log("First ingredients: ",data.recipes[5].ingredients);

        //name and preparation time
        console.log("name + recipe: ");
        data.recipes.forEach(r =>
            console.log(r.name, "-",r.prepTimeMinutes,"minutes"));

            //filter
            const moreINgredients = data.recipes.filter(r => r.ingredients.length > 5);
            console.log("ecipes : ",moreINgredients);

            //reduce
            const topRecipe=data.recipes.reduce((a,b) => a.rating >b.rating ? a : b);
            console.log("rated: ",topRecipe);
            //task
            //filter- veg
            //3o mins
            //uppercase name
            //total count
            //sort
            

    });

});