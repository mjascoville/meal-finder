import { saveRecipe } from "./saved.mjs";

const form = document.querySelector("#add-recipe-form");
const nameInput = document.querySelector("#name");
const descriptionInput = document.querySelector("#description");
const categoryInput = document.querySelector("#category");
const servingsInput = document.querySelector("#servings");
const prepTimeInput = document.querySelector("#prep-time");
const cookTimeInput = document.querySelector("#cook-time");
const ingredientsInput = document.querySelector("#ingredients");
const instructionsInput = document.querySelector("#instructions");
const imageInput = document.querySelector("#image");
const statusMessage = document.querySelector("#add-recipe-status");

form.addEventListener("submit", event => {
  event.preventDefault();
  statusMessage.textContent = "";

  const name = nameInput.value.trim();
  const description = descriptionInput.value.trim();
  const ingredients = ingredientsInput.value
    .split(/\r?\n/)
    .map(ingredient => ingredient.trim())
    .filter(Boolean);
  const instructions = instructionsInput.value.trim();
  const category = categoryInput.selectedOptions[0]?.textContent.trim();

  if (!name || !description || !category || ingredients.length === 0 || !instructions) {
    statusMessage.textContent =
      "Please fill in all required fields and provide at least one ingredient.";
    return;
  }

  const recipe = {
    idMeal: `user-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    isUserRecipe: true,
    strMeal: name,
    strDescription: description,
    strCategory: category,
    strMealThumb: imageInput.value.trim(),
    servings: Number(servingsInput.value),
    prepTime: Number(prepTimeInput.value),
    cookTime: Number(cookTimeInput.value),
    ingredients,
    strInstructions: instructions
  };

  try {
    saveRecipe(recipe);
  } catch (error) {
    console.error("Could not save user recipe:", error);
    statusMessage.textContent = error.message;
    return;
  }

  form.reset();
  statusMessage.textContent =
    `${name} was saved. You can find it on the Saved Recipes page.`;
  window.alert(`${name} was saved to your recipes.`);
});
