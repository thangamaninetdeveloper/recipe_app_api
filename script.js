async function loadRecipe(query="")
{
    let response = await fetch(`https://dummyjson.com/recipes/search?q=${query}`);

    let data = await response.json();
    // console.log(data);
    let innerHTML = "";
    data.recipes.forEach((recipe) => {
        innerHTML += `<div class="recipe-card col-lg-3 col-md-12 col-sm-12 ">
          <img src="${recipe.image}"/>
          <h2 class="recipe-name">${recipe.name}</h2>          
          <ul>
            ${recipe.ingredients.map((ingredient) => `<li>${ingredient}</li>`).join("")}
          </ul>
     
        
        </div>`;
    });
    document.getElementById("recipes-container").innerHTML = innerHTML;
  
 
}

const searchButton = document.getElementById("search-button");
searchButton.addEventListener("click",() => {
    const query = document.getElementById("search-input").value.trim();
    loadRecipe(query);
});

loadRecipe();