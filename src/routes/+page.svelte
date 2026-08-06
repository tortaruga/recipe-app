<script>
    import Nav from "$lib/Nav.svelte";
    import Header from "$lib/Header.svelte";
    import CategoryBtn from "$lib/CategoryBtn.svelte";
    import RecipeCard from "$lib/RecipeCard.svelte";
    import searchIcon from '$lib/assets/search.svg';
    import errorIcon from '$lib/assets/error.svg';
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
        try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
        const json = await res.json();
        featured = json.meals || [];
        
        resetVisible(9);

        } catch(error) {
            console.log('error: ', error);
            featured = null; 
        }
       
    }

    function resetVisible(n) {
        visible = n;
    }
</script>

<div class="header-wrap">
  <Nav />
  <Header />
</div>

<main>
    {#if data.error}
        <div class="error">
            <img src={errorIcon} alt="sad face">
            <h1>Sorry, we couldn't load the recipes. Try again later.</h1>
        </div>

        {:else}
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
            <input bind:value={searchQuery} type="text" id="search-input" placeholder="search for recipe" on:change={searchRecipe}>
        </label>

        <!-- recipes -->
         <section class="recipes">
            {#if featured.length === 0} 
              <p>Sorry, no matching recipes found</p>
              {:else if !featured}
              <p>Oops, there seems to be an issue... Try again later</p>
              {:else} 
               {#each featured.slice(0, visible) as recipe}
                <RecipeCard {recipe} />
               {/each}
            {/if}
         </section>

         {#if featured && visible < featured.length}
            <button on:click={showMore} id="show-more">show more</button>
         {/if}
    </div>
    {/if}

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

    p {
        color: rgb(149, 149, 149);
        font-size: .9rem;
        margin-top: 4rem;
    }
</style>