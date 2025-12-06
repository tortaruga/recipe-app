<script>
    export let data;

    import categoryIcon from '$lib/assets/category.svg';
    import originIcon from '$lib/assets/origin.svg';
    import youtubeIcon from '$lib/assets/youtube.svg';
    import ingredientsIcon from '$lib/assets/ingredients.svg';
    import instructionsIcon from '$lib/assets/instructions.svg';
    const ingredients = {};

    for (let i = 1; i <= 20; i++) {
        if (data.recipe[`strIngredient${i}`]) {
            ingredients[data.recipe[`strIngredient${i}`]] = data.recipe[`strMeasure${i}`];
        };
    }

</script>

<section class="details">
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
    
</section>


<style>
    .details {
        color: whitesmoke;
        display: flex;
        gap: 2rem;
        flex-wrap: wrap;
        max-width: 1500px;
        margin-inline: auto;
        background-color: #323232;
        border-radius: 0 0 1rem 1rem;
        padding: 3rem 1rem 1rem;
        margin-bottom: 3rem;
    }

    .recipe-name {
        color: gold;
        margin-bottom: 0;
    }

    .image, .info {
        flex-basis: 0;
        flex-grow: 1;
    }

    .recipe-img {
        border-radius: .5rem;
        max-width: 600px;
        box-shadow: .3rem .5rem 0 goldenrod;
    }

    .tags {
        display: flex;
        gap: 1rem;
        font-weight: bold;
        font-size: .85rem;
        color: gray;
    }

    .tags p {
        display: flex;
        align-items: center;
        gap: .3rem;
    }

    .tags img {
        width: 1.2rem;
    }

    h2 {
        font-size: 1rem;
        color: goldenrod;
        display: flex;
        align-items: flex-end;
        gap: .6rem;
    }

    .instructions {
        font-size: .9rem;
        letter-spacing: .02rem;
        line-height: 1.2rem;
        background-color: papayawhip;
        color: #212121;
        padding: .5rem 1rem;
        border-radius: .3rem;
        margin-block: 1.5rem; 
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

    .ingredients {
        font-size: .9rem;
        background-color: rgba(255, 245, 237, 0.988);
        color: #212121;
        padding: .5rem 1rem;
        border-radius: .3rem;
        margin-block: 1.5rem;    
    }

    .icon {
        width: 1.3rem;
    }

</style>