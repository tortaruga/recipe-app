export async function load({fetch}) {
  try {
  const [categoryRes, dessertRes] = await Promise.all([
    fetch('https://www.themealdb.com/api/json/v1/1/categories.php'),
    fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert')
  ]);

  const categoriesJson = await categoryRes.json();
  const dessertsJson = await dessertRes.json();

  return { categories: categoriesJson.categories, desserts: dessertsJson.meals };  
  } catch (error) {
    console.error('Load error: ', error)
    return {
      categories: [],
      desserts: [],
      error: true
    };
  }
  
}

