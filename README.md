# Home Chef | Recipe App

## Overview

Recipe application inspired in [this challenge](https://devchallenges.io/challenge/recipe-page-homechef).
This is part of my journey of learning Svelte: I wanted to try a beginner-friendly project, but that would also let me explore Svelte's functionalities more.

The application uses [theMealDB](https://www.themealdb.com/api.php) to fetch and display recipes. The user can filter the recipes by category, or search for recipes by name.

### Live Demo and Screenshots

- [Visit the website](https://recipe-app-vert-nine.vercel.app/)

- Desktop Design:

![](./src/lib/assets/screenshots/desktop.jpg)

- Mobile Design:

![](./src/lib/assets/screenshots/mobile.jpg)

### Tech Stack

- Svelte (SvelteKit)
- Javascript
- Sass
- [theMealDB API](https://www.themealdb.com/api.php)

### Features

- **Recipe Cards**: the main page displays a grid of desserts by default.
- **Filters**: the recipes displayed can be filtered based on main ingredient or type of meal.
- **Recipe search**: recipes can also be searched by entering keywords.
- **Show more**: by default only 9 recipe cards are displayed. The Show More button displays all the cards for the category selected.
- **Recipe Details**: clicking on a recipe card navigates to a detail page, which includes recipe name, country of origin, type of meal, ingredients, instructions, and link to the recipe youtube video.
- **Error handling**: if the API request is not successful, or if no recipes match the user search, an error message is displayed.
- **Responsive Design**: the layout adapts to different screen sizes, ensuring a comfortable experience on all devices.
- **Accessibility**: The website can be navigated also through the use of the keyboard.