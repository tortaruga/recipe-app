<script>
    import Header from "$lib/Header.svelte";
    import CategoryBtn from "$lib/CategoryBtn.svelte";
    import RecipeCard from "$lib/RecipeCard.svelte";
    export let data;

    let featured = data.desserts.slice(0, 8);
    let visible = 8;
    let searchQuery = '';

    async function fetchRecipes(category) {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
        const json = await res.json(); 
        featured = json.meals;
    }

    function showMore() {
        visible = featured.length;
    }

    async function searchRecipe() {
        if (!searchQuery) return;
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
        const json = await res.json();
        featured = json.meals || [];
    }
</script>

<Header />

<main>
    <!-- categories -->
    <section class="categories">
        {#each data.categories as category}
          <CategoryBtn {category} on:select={e => fetchRecipes(e.detail)} />
        {/each}
    </section>
    <!-- search -->

    <label for="search-input">
        <input bind:value={searchQuery} type="text" id="search-input" placeholder="search for recipe" on:change={searchRecipe()}>
    </label>

    <!-- recipes -->
     <section class="recipes">
        {#each featured.slice(0, visible) as recipe}
          <RecipeCard {recipe} />
        {/each}
     </section>

     {#if visible < featured.length}
        <button on:click={showMore}>show more</button>
     {/if}
</main>

<style>
    .categories {
        display: flex;
        flex-direction: column;
    }
</style>