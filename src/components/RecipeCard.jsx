
import IngredientList from "./IngredientList";

function RecipeCard({
  recipe,
  onView,
  onFavorite,
  isFavorite
}) {
  return (
    <article className="recipe-card">

      <div className="recipe-image-box">
        <img
          src={recipe.image}
          alt={recipe.name}
          loading="lazy"
        />

        <span className="recipe-category">
          {recipe.category}
        </span>

        <button
          className={`heart-btn ${isFavorite ? "liked" : ""}`}
          onClick={onFavorite}
          aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="recipe-content">

        <div className="recipe-rating">
          <span>⭐ {recipe.rating}</span>
          <span>⏱ {recipe.time} min</span>
        </div>

        <h3>{recipe.name}</h3>

        <p className="recipe-description">
          {recipe.description}
        </p>

        <div className="recipe-meta">
          <span>🍽 {recipe.type}</span>
          <span>👨‍🍳 {recipe.difficulty}</span>
        </div>

        <IngredientList ingredients={recipe.ingredients} />

        <button className="view-btn" onClick={onView}>
          View Full Recipe <span>→</span>
        </button>

      </div>
    </article>
  );
}

export default RecipeCard;
