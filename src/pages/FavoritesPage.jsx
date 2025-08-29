import React from "react";
import { Link } from "react-router-dom";

function FavoritesPage({ favorites, setFavorites }) {
  const removeFavorite = (id) => {
    setFavorites(favorites.filter(f => f.id !== id));
  };

  if (favorites.length === 0) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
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

        <h2 style={{ marginTop: "2rem", fontSize: "1.5rem", color: "#555" }}>
          No favorites yet!
        </h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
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

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "1.5rem"
      }}>
        {favorites.map(recipe => (
          <div
            key={recipe.id}
            style={{
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
              position: "relative",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)";
            }}
          >
            {/* Clickable card */}
            <Link to={`/recipe/${recipe.id}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
              <img
                src={recipe.image}
                alt={recipe.title}
                style={{ width: "100%", height: "180px", objectFit: "cover" }}
              />
              <div style={{ padding: "0.8rem", backgroundColor: "#fff" }}>
                <h3 style={{ margin: 0, fontSize: "1.2rem", color: "#ff6f61" }}>{recipe.title}</h3>
                <p style={{ margin: "0.2rem 0 0", fontSize: "0.85rem", color: "#555" }}>{recipe.description}</p>
              </div>
            </Link>

            {/* Remove button outside Link */}
            
          </div>
        ))}
      </div>
    </div>
  );
}

export default FavoritesPage;