import React from "react";
import { Link } from "react-router-dom";

function HomePage({ recipes }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "1.5rem",
      padding: "2rem"
    }}>
      {recipes.map(recipe => (
        <Link key={recipe.id} to={`/recipe/${recipe.id}`} style={{ textDecoration: "none", color: "inherit" }}>
          <div style={{
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            transition: "transform 0.3s, box-shadow 0.3s",
            position: "relative",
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
            <img src={recipe.image} alt={recipe.title} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
            <div style={{
              position: "absolute",
              bottom: 0,
              width: "100%",
              background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
              color: "#fff",
              padding: "0.8rem",
            }}>
              <h3 style={{ margin: 0, fontSize: "1.2rem" }}>{recipe.title}</h3>
              <p style={{ margin: "0.2rem 0 0", fontSize: "0.85rem" }}>{recipe.description}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default HomePage;