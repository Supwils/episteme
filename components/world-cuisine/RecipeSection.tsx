import type { CuisineRecipe } from "@/content/world-cuisine/recipes";
import styles from "./atlas.module.css";

export function RecipeSection({ recipe }: { recipe: CuisineRecipe }) {
  return (
    <section className={styles.section} aria-labelledby="recipe-heading">
      <h2 id="recipe-heading">家庭做法</h2>
      <p>
        {recipe.yield} · {recipe.duration}
      </p>
      <h3>食材</h3>
      <ul>
        {recipe.ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
      <h3>步骤</h3>
      <ol>
        {recipe.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p>{recipe.note}</p>
      <p>
        配方为家庭改编。参考 <a href={recipe.source.href}>{recipe.source.title}</a>。
      </p>
    </section>
  );
}
