// export async function load({fetch}) {
//   const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
//   const json = await res.json();
//   return { categories: json.categories };
// }

// src/routes/+page.js
export async function load({fetch}) {
  const [categoryRes, dessertRes] = await Promise.all([
    fetch('https://www.themealdb.com/api/json/v1/1/categories.php'),
    fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert')
  ]);

  const categoriesJson = await categoryRes.json();
  const dessertsJson = await dessertRes.json();

  return { categories: categoriesJson.categories, desserts: dessertsJson.meals };
}

