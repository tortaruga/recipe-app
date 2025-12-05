<script>
    import { createEventDispatcher } from "svelte";
    export let category;

    const dispatch = createEventDispatcher();

    function handleClick() {
        dispatch('select', category.strCategory);
    }
</script>

<button class="category-btn" id="category" on:click={handleClick}>{category.strCategory}
    <img class="category-img" src={category.strCategoryThumb} alt="category illustration">
</button>

<style>
  .category-btn {
    padding: 1rem;
    margin: 0.25rem;
    border: 1px solid gray;
    border-radius: 4px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    background-color: transparent;
    max-width: 200px;
  }

  .category-img {
    width: 50%;
    position: absolute;
    left: -20%;
    top: 10%;
  }
</style>