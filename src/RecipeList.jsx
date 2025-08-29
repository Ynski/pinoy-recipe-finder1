import React, { useState } from "react";
import recipesData from "./data/recipes.json"; // adjust path if needed

function RecipeList() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  return (
    <div className="max-w-6xl mx-auto mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recipesData.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105"
            onClick={() => setSelectedRecipe(recipe)}
          >
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-bold text-yellow-400">{recipe.title}</h2>
              <p className="text-gray-300 text-sm mt-2">{recipe.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recipe Details Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-6 rounded-2xl shadow-lg max-w-lg w-full overflow-y-auto max-h-[90vh]">
            <button
              className="text-red-400 font-bold float-right"
              onClick={() => setSelectedRecipe(null)}
            >
              ✕
            </button>
            <img
              src={selectedRecipe.image}
              alt={selectedRecipe.title}
              className="w-full h-56 object-cover rounded-lg"
            />
            <h2 className="text-2xl font-bold text-yellow-400 mt-4">
              {selectedRecipe.title}
            </h2>
            <p className="text-gray-300 mt-2">{selectedRecipe.description}</p>

            <h3 className="text-lg font-semibold mt-4">🍴 Ingredients</h3>
            <ul className="list-disc list-inside text-gray-300">
              {selectedRecipe.ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold mt-4">📖 Instructions</h3>
            <p className="text-gray-300">{selectedRecipe.instructions}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecipeList;
