
import { useEffect, useState } from "react";
import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import IngredientList from "./components/IngredientList";
import recipes from "./data/recipes";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [foodType, setFoodType] = useState("All");
  const [mealType, setMealType] = useState("All");
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recipeFavorites") || "[]");
    } catch {
      return [];
    }
  });
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);

  // Save favorites in browser storage
  useEffect(() => {
    localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Filter recipes
  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch =
      recipe.name.toLowerCase().includes(search.toLowerCase());

    const matchesFood =
      foodType === "All" || recipe.category === foodType;

    const matchesMeal =
      mealType === "All" || recipe.type === mealType;

    const matchesFavorite =
      !showFavorites || favorites.includes(recipe.id);

    return (
      matchesSearch &&
      matchesFood &&
      matchesMeal &&
      matchesFavorite
    );
  });

  // Favorite functionality
  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setFoodType("All");
    setMealType("All");
    setShowFavorites(false);
  };

  return (
    <div className="app">

      <Header />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="hero-tag">WELCOME TO RECIPEBOX</span>

            <h1>
              Discover Delicious
              <br />
              Recipes Every Day!
            </h1>

            <p>
              Explore amazing recipes, discover new flavours
              and make every meal special.
            </p>

            <a href="#recipes" className="hero-button">
              Explore Recipes →
            </a>
          </div>
        </div>
      </section>

      {/* Main Recipe Section */}
      <main className="container" id="recipes">

        <div className="section-heading">
          <span className="small-heading">FIND YOUR FAVOURITE</span>
          <h2>Explore Our Recipes 🍽️</h2>
          <p>
            Delicious food ideas for every mood and every occasion.
          </p>
        </div>

        {/* Search */}
        <div className="search-container">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search pizza, pasta, biryani..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}
        </div>

        {/* Food Category */}
        <div className="filter-section">
          <h3>Choose Your Food Type</h3>

          <div className="filter-container">
            {["All", "Veg", "Non-veg"].map((item) => (
              <button
                key={item}
                className={
                  foodType === item
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => setFoodType(item)}
              >
                {item === "All" ? "🍽️" : item === "Veg" ? "🥗" : "🍗"}
                {" "}{item}
              </button>
            ))}

            <button
              className={
                showFavorites
                  ? "filter-btn favorite-active"
                  : "filter-btn"
              }
              onClick={() => setShowFavorites(!showFavorites)}
            >
              ❤️ Favorites ({favorites.length})
            </button>
          </div>
        </div>

        {/* Meal Category */}
        <div className="meal-section">
          <h3>Browse By Meal</h3>

          <div className="meal-filters">
            {[
              { name: "All", icon: "🍴" },
              { name: "Breakfast", icon: "🍳" },
              { name: "Lunch", icon: "🍱" },
              { name: "Dinner", icon: "🍝" },
              { name: "Snacks", icon: "🍟" },
              { name: "Dessert", icon: "🍰" }
            ].map((item) => (
              <button
                key={item.name}
                className={
                  mealType === item.name
                    ? "meal-btn selected"
                    : "meal-btn"
                }
                onClick={() => setMealType(item.name)}
              >
                {item.icon} {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* Recipe Count */}
        <div className="results-heading">
          <h3>
            {showFavorites ? "Your Favourite Recipes ❤️" : "Our Delicious Collection"}
          </h3>

          <span>{filteredRecipes.length} Recipes Found</span>
        </div>

        {/* Recipe Grid */}
        <div className="recipe-grid">

          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onView={() => setSelectedRecipe(recipe)}
                onFavorite={() => toggleFavorite(recipe.id)}
                isFavorite={favorites.includes(recipe.id)}
              />
            ))
          ) : (
            <div className="no-recipes">
              <div>🍽️</div>
              <h2>No Recipes Found!</h2>
              <p>
                We couldn't find any matching recipes.
                Try another search or change your filters.
              </p>

              <button onClick={clearFilters}>
                Show All Recipes
              </button>
            </div>
          )}

        </div>
      </main>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="about-content">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900"
              alt="Healthy delicious food"
              loading="lazy"
            />
          </div>

          <div className="about-text">
            <span className="small-heading">ABOUT RECIPEBOX</span>
            <h2>Cooking Made Simple and Special!</h2>

            <p>
              RecipeBox is your little food destination.
              Discover exciting recipes, explore different
              cuisines and find inspiration for your daily meals.
            </p>

            <p>
              From quick breakfasts to delicious dinners and
              sweet desserts, we bring food inspiration
              right to your screen.
            </p>

            <a href="#recipes" className="about-button">
              Discover Recipes →
            </a>
          </div>
        </div>
      </section>

      {/* Recipe Details Popup */}
      {selectedRecipe && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedRecipe(null)}
        >
          <div
            className="recipe-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedRecipe.name}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedRecipe(null)}
              aria-label="Close recipe details"
            >
              ×
            </button>

            <img
              className="modal-image"
              src={selectedRecipe.image}
              alt={selectedRecipe.name}
            />

            <div className="modal-content">

              <span className="small-heading">
                {selectedRecipe.type} RECIPE
              </span>

              <h2>{selectedRecipe.name}</h2>

              <p>{selectedRecipe.description}</p>

              <div className="modal-info">
                <span>⭐ {selectedRecipe.rating} Rating</span>
                <span>⏰ {selectedRecipe.time} Minutes</span>
                <span>👨‍🍳 {selectedRecipe.difficulty}</span>
              </div>

              <h3>Ingredients Required</h3>

              <IngredientList
                ingredients={selectedRecipe.ingredients}
              />

              <button
                className="modal-favorite-btn"
                onClick={() => toggleFavorite(selectedRecipe.id)}
              >
                {favorites.includes(selectedRecipe.id)
                  ? "❤️ Remove from Favorites"
                  : "🤍 Add to Favorites"}
              </button>

            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer" id="footer">

        <div className="footer-content">

          <div className="footer-brand">
            <h2>RecipeBox 🍴</h2>
            <p>
              Bringing delicious food and wonderful
              flavours to your everyday life.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#recipes">Recipes</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-contact">
            <h3>Explore More</h3>
            <p>🍳 Fresh Recipe Ideas</p>
            <p>❤️ Favourite Foods</p>
            <p>🍰 Delicious Desserts</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>Made with ❤️ for food lovers.</p>
          <p>© 2026 RecipeBox. All Rights Reserved.</p>
        </div>

      </footer>

    </div>
  );
}

export default App;
