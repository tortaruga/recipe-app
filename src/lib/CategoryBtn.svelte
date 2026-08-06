<script>
    import { createEventDispatcher } from "svelte";
    export let category;

    const dispatch = createEventDispatcher();

    function handleClick() {
        dispatch('select', category.strCategory);
    }

</script> 

<input type="radio" name="category" id={category.strCategory} on:change={handleClick}>
<label for={category.strCategory} class="category-btn">
  {category.strCategory}
  <img class="category-img" src={category.strCategoryThumb} alt="category illustration">
</label>


<style>
  input {
    width: 0;
    height: 0;
    padding: 0;
    margin: 0;
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  input:focus + .category-btn {
    outline: 2px solid goldenrod;
  }

  input:checked + .category-btn {
    background-color: gold;
    color: #212121;
  }

</style>