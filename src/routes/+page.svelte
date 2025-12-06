<script>
    import Header from "$lib/Header.svelte";
    import CategoryBtn from "$lib/CategoryBtn.svelte";
    import RecipeCard from "$lib/RecipeCard.svelte";
    import searchIcon from '$lib/assets/search.svg';
    export let data;

    let featured = data.desserts.slice(0, 9);
    let visible= 9;
    let searchQuery = '';

    async function fetchRecipes(category) {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
        const json = await res.json(); 
        featured = json.meals;

        resetVisible(9);
    }

    function showMore() {
        visible = featured.length;
    }

    async function searchRecipe() {
        if (!searchQuery) return;
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
        const json = await res.json();
        featured = json.meals || [];

        resetVisible(9);
    }

    function resetVisible(n) {
        visible = n;
    }
</script>

<Header />

<main>
    <div class="side-bar">
        <!-- categories -->
        <h2>Categories</h2>
        <section class="categories">
            {#each data.categories as category}
                <CategoryBtn {category} on:select={e => fetchRecipes(e.detail)} />
            {/each}
        </section>
    </div>

    <div class="main-content"> 
        <!-- search -->
        <label for="search-input">
            <img src={searchIcon} alt="magnifying glass">
            <input bind:value={searchQuery} type="text" id="search-input" placeholder="search for recipe" on:change={searchRecipe()}>
        </label>

        <!-- recipes -->
         <section class="recipes">
            {#each featured.slice(0, visible) as recipe}
              <RecipeCard {recipe} />
            {/each}
         </section>

         {#if visible < featured.length}
            <button on:click={showMore} id="show-more">show more</button>
         {/if}
    </div>
</main>

<style>

    label {
        border: 1px solid grey;
        border-radius: 1rem;
        padding: .5rem 1rem;
        display: flex; 
        cursor: pointer;
        gap: .5rem;
        width: 80%;
        margin: auto;
    }

    label:focus-visible,
    label:focus-within {
        outline: 1px solid gold;
    }

    label img {
        width: 1rem; 
    }

    input { 
        border: none;
        flex-grow: 1;
        background-color: transparent;
        color: gold;
        outline: none;
    }
</style>