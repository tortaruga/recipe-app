<script>
    export let data;

    import categoryIcon from '$lib/assets/category.svg';
    import originIcon from '$lib/assets/origin.svg';
    import youtubeIcon from '$lib/assets/youtube.svg';
    import ingredientsIcon from '$lib/assets/ingredients.svg';
    import instructionsIcon from '$lib/assets/instructions.svg';
    import errorIcon from '$lib/assets/error.svg';
    
    const ingredients = {};

    for (let i = 1; i <= 20; i++) {
        if (data.recipe[`strIngredient${i}`]) {
            ingredients[data.recipe[`strIngredient${i}`]] = data.recipe[`strMeasure${i}`];
        };
    }

</script>


 <section class="details">
{#if data.error}
    <div class="error">
            <img src={errorIcon} alt="sad face">
            <h1>Sorry, we couldn't load the recipes. Try again later.</h1>
    </div>
    {:else}
    <div class="image">
      <img class="recipe-img" src={data.recipe.strMealThumb} alt={data.recipe.strMeal}>
      <a href={data.recipe.strYoutube} target="_blank"><img src={youtubeIcon} alt="youtube icon"> Check the recipe on youtube!</a>
    </div>

    <div class="info">
        <h1 class="recipe-name">{data.recipe.strMeal}</h1>
        <div class="tags">
            <p><img class="icon" src={originIcon} alt="icon of a map" title="origin"> {data.recipe.strArea}</p>
            <p><img class="icon" src={categoryIcon} alt="icon of a tag" title="category"> {data.recipe.strCategory}</p>
        </div>
    

        <div class="ingredients">
            <h2> <img class="icon" src={ingredientsIcon} alt="" aria-hidden="true">ingredients</h2>

            <ul>
            {#each Object.entries(ingredients) as ingredient} 
                <li>{ingredient[0]}: {ingredient[1]}</li>
            {/each}
            </ul>
        </div>

    <div class="instructions">
       <h2><img class="icon" src={instructionsIcon} alt="" aria-hidden="true"> Instructions:</h2>
       <p>{data.recipe.strInstructions}</p>
    </div>
 
    </div>
    
    {/if}
    </section>

<style>
    
    h2 {
        font-size: 1rem;
        color: goldenrod;
        display: flex;
        align-items: flex-end;
        gap: .6rem;
    }

    a {
        display: flex;
        align-items: center;
        gap: .3rem;
        text-decoration: none;
        color: gold;
        font-size: .9rem; 
        justify-content: center;
        margin-block: 2rem;
        max-width: 600px;
    }

    a:hover {
        color: goldenrod; 
    }

    a img {
        width: 1.2rem;
    }

</style>