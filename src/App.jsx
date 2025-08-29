import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RecipePage from "./pages/RecipePage";
import FavoritesPage from "./pages/FavoritesPage";

// Example 20 recipes (unchanged)
const recipes = [
  { id: 1, title: "Adobo", description: "Classic Filipino adobo.", image: "/data/adobo.jpg", ingredients: ["Chicken", "Soy Sauce", "Vinegar"], steps: ["Marinate chicken", "Cook in pan", "Serve hot"] },
  { id: 2, title: "Sinigang", description: "Sour Filipino soup.", image: "/data/sinigang.jpg", ingredients: ["Pork", "Tamarind", "Vegetables"], steps: ["Boil pork", "Add tamarind", "Add vegetables"] },
  { id: 3, title: "Lechon", description: "Crispy roasted pork.", image: "/data/lechon.jpg", ingredients: ["Pork", "Salt", "Spices"], steps: ["Clean pork", "Stuff spices", "Roast until crispy"] },
  { id: 4, title: "Pancit Canton", description: "Stir-fried noodles.", image: "/data/pancit.jpg", ingredients: ["Noodles", "Vegetables", "Meat"], steps: ["Boil noodles", "Stir-fry ingredients", "Mix together"] },
  { id: 5, title: "Kare-Kare", description: "Peanut stew with oxtail.", image: "/data/karekare.jpg", ingredients: ["Oxtail", "Peanut butter", "Vegetables"], steps: ["Cook oxtail", "Make peanut sauce", "Add vegetables"] },
  { id: 6, title: "Halo-Halo", description: "Filipino dessert mix.", image: "/data/halohalo.jpg", ingredients: ["Shaved ice", "Sweet beans", "Milk"], steps: ["Layer ingredients", "Add ice", "Pour milk"] },
  { id: 7, title: "Lumpia", description: "Filipino spring rolls.", image: "/data/lumpia.jpg", ingredients: ["Wrapper", "Vegetables", "Meat"], steps: ["Prepare filling", "Wrap", "Fry until golden"] },
  { id: 8, title: "Bicol Express", description: "Spicy pork dish.", image: "/data/bicol.jpg", ingredients: ["Pork", "Coconut milk", "Chili"], steps: ["Cook pork", "Add coconut milk", "Add chili"] },
  { id: 9, title: "Laing", description: "Taro leaves in coconut milk.", image: "/data/laing.jpg", ingredients: ["Taro leaves", "Coconut milk", "Spices"], steps: ["Cook leaves", "Add coconut milk", "Simmer"] },
  { id: 10, title: "Puto", description: "Steamed rice cakes.", image: "/data/puto.jpg", ingredients: ["Rice flour", "Sugar", "Baking powder"], steps: ["Mix ingredients", "Pour into molds", "Steam until cooked"] },
  { id: 11, title: "Bibingka", description: "Rice cake with salted egg.", image: "/data/bibingka.jpg", ingredients: ["Rice flour", "Coconut milk", "Egg"], steps: ["Mix ingredients", "Pour into molds", "Bake"] },
  { id: 12, title: "Menudo", description: "Pork stew with tomato sauce.", image: "/data/menudo.jpg", ingredients: ["Pork", "Tomato sauce", "Vegetables"], steps: ["Cook pork", "Add tomato sauce", "Add vegetables"] },
  { id: 13, title: "Pinakbet", description: "Vegetable stew with shrimp paste.", image: "/data/pinakbet.jpg", ingredients: ["Vegetables", "Shrimp paste"], steps: ["Cook vegetables", "Add shrimp paste", "Simmer"] },
  { id: 14, title: "Tocino", description: "Sweet cured pork.", image: "/data/tocino.jpg", ingredients: ["Pork", "Sugar", "Spices"], steps: ["Marinate pork", "Cook in pan until caramelized"] },
  { id: 15, title: "Longganisa", description: "Filipino sausage.", image: "/data/longganisa.jpg", ingredients: ["Ground pork", "Sugar", "Garlic"], steps: ["Mix ingredients", "Stuff casings", "Cook until done"] },
  { id: 16, title: "Paksiw na Pata", description: "Braised pork hock.", image: "/data/paksiw.jpg", ingredients: ["Pork hock", "Vinegar", "Soy Sauce"], steps: ["Cook pork", "Add sauce", "Simmer until tender"] },
  { id: 17, title: "Chicken Inasal", description: "Grilled marinated chicken.", image: "/data/inasal.jpg", ingredients: ["Chicken", "Vinegar", "Spices"], steps: ["Marinate chicken", "Grill until cooked"] },
  { id: 18, title: "Calamares", description: "Fried squid rings.", image: "/data/calamares.jpg", ingredients: ["Squid", "Flour", "Oil"], steps: ["Coat squid", "Fry until crispy"] },
  { id: 19, title: "Gising-Gising", description: "Spicy vegetable dish.", image: "/data/gising.jpg", ingredients: ["Vegetables", "Coconut milk", "Chili"], steps: ["Cook vegetables", "Add coconut milk", "Add chili"] },
  { id: 20, title: "Empanada", description: "Stuffed pastry.", image: "/data/empanada.jpg", ingredients: ["Dough", "Filling"], steps: ["Prepare filling", "Wrap in dough", "Bake until golden"] },
];

function App() {
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Router>
      {/* Navigation */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#ffefc1",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}>
        <h1 style={{ fontWeight: "bold", fontSize: "1.5rem", color: "#ff6f61" }}>Filipino Cookbook</h1>
        <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
          <Link to="/" style={{ textDecoration: "none", color: "#333", transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "#ff6f61"}
            onMouseLeave={e => e.currentTarget.style.color = "#333"}>
            Home
          </Link>
          <Link to="/favorites" style={{ textDecoration: "none", color: "#333", transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "#ff6f61"}
            onMouseLeave={e => e.currentTarget.style.color = "#333"}>
            Favorites ({favorites.length})
          </Link>
          {/* Search bar */}
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{
              marginLeft: "1rem",
              padding: "0.4rem 0.8rem",
              borderRadius: "6px",
              border: "1px solid #ccc",
              outline: "none",
              transition: "0.2s",
              minWidth: "200px"
            }}
          />
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage recipes={recipes.filter(r => r.title.toLowerCase().includes(searchTerm.toLowerCase()))} />} />
        <Route path="/recipe/:id" element={<RecipePage recipes={recipes} favorites={favorites} setFavorites={setFavorites} />} />
        <Route path="/favorites" element={<FavoritesPage favorites={favorites} />} />
      </Routes>
    </Router>
  );
}

export default App;