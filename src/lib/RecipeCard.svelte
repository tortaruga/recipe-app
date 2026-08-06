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
        border-radius: .2rem;
    }

    .recipe-card {
        border-radius: .3rem;
        background-color: #464646;
        padding: .5rem;
        flex-basis: 100px;
        flex-shrink: 1;
        max-width: 300px;
        overflow: hidden;
    }

    a {
        color: whitesmoke;
        text-decoration: none;
        transition: .3s; 
    } 

    a:hover {
        transform: scale(1.01);
        color: gold;
    }

    h1 {
        font-size: 1rem; 
    }

</style>