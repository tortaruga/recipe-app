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
  .category-btn {
    padding: 1rem;
    margin: 0.25rem;
    border: 1px solid gray;
    border-radius: 4px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    background-color: transparent;
    width: 300px;
    flex-shrink: 1; 
    flex-basis: 200px;
    flex-grow: 1;  
    font-family: inherit;
    color: inherit;
    min-height: 60px;
    margin-inline: 0;
    text-align: center;
    transition: .3s;
  }

  .category-btn:hover {
    transform: scale(1.02);
    background-color: goldenrod;
    color: #212121; 
  }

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

  .category-img {
    width: 50%;
    position: absolute;
    left: -20%;
    top: 10%;
  }
</style>