export async function load({ fetch, params }) {
  try {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${params.id}`
  );
  const json = await res.json();

  return {
    recipe: json.meals[0] // API returns an array, so take the first element
  };  
  } catch (error) {
    console.error('Load error: ', error);

    return {
      recipe: [],
      error: true
    }
  }
  
}