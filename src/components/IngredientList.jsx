
function IngredientList({ ingredients }) {
  return (
    <div className="ingredients">
      <h4>What's Inside?</h4>

      <div className="ingredient-tags">
        {ingredients.map((ingredient, index) => (
          <span className="ingredient-tag" key={index}>
            {ingredient}
          </span>
        ))}
      </div>
    </div>
  );
}

export default IngredientList;
