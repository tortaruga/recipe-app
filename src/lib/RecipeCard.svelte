<script>
    export let recipe;
</script>

<a href="/recipes/{recipe.idMeal}">
    <div class="recipe-card">
        <img src={recipe.strMealThumb} alt={recipe.strMealThumb}>
        <h1>{recipe.strMeal}</h1>
    </div>
</a>

<style>
    img {
        width: 100%;
    }

    .recipe-card {
        width: 310px;
        border: 1px solid grey;
        border-radius: .3rem;
    }
</style>