import React from "react";
import { useParams, Link } from "react-router-dom";

function RecipePage({ recipes, favorites, setFavorites }) {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === parseInt(id));

  if (!recipe) return <p style={{ padding: "2rem" }}>Recipe not found</p>;

  const isFavorite = favorites.find(f => f.id === recipe.id);
  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter(f => f.id !== recipe.id));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto", backgroundColor: "#fff", borderRadius: "12px", boxShadow: "0 6px 20px rgba(0,0,0,0.1)" }}>
      
      {/* Replace the old <Link> here with the new styled button */}
      <Link
        to="/"
        style={{
          display: "inline-block",
          marginBottom: "1.5rem",
          padding: "0.5rem 1rem",
          backgroundColor: "#ff6f61",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          transition: "background-color 0.2s, transform 0.2s",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = "#ff8b7b";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = "#ff6f61";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        ← Back to Home
      </Link>

      <h2 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#ff6f61" }}>{recipe.title}</h2>
      <img src={recipe.image} alt={recipe.title} style={{ width: "100%", borderRadius: "12px", marginBottom: "1rem", objectFit: "cover" }} />
      <p style={{ marginBottom: "1rem", color: "#555" }}>{recipe.description}</p>

      <h3 style={{ marginTop: "1rem", marginBottom: "0.5rem" }}>Ingredients</h3>
      <ul style={{ marginBottom: "1rem", paddingLeft: "1.2rem" }}>
        {recipe.ingredients.map((ing, i) => <li key={i} style={{ marginBottom: "0.3rem" }}>{ing}</li>)}
      </ul>

      <h3 style={{ marginTop: "1rem", marginBottom: "0.5rem" }}>Steps</h3>
      <ol style={{ paddingLeft: "1.2rem", color: "#555" }}>
        {recipe.steps.map((step, i) => <li key={i} style={{ marginBottom: "0.5rem" }}>{step}</li>)}
      </ol>

      <button
        onClick={toggleFavorite}
        style={{
          marginTop: "1.5rem",
          padding: "0.6rem 1.2rem",
          backgroundColor: isFavorite ? "#aaa" : "#ff6f61",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "1rem",
          transition: "background-color 0.2s, transform 0.2s",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}

export default RecipePage;