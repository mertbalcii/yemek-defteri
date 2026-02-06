import React from 'react';

const RecipeCard = ({ recipe, onEdit, onDelete, onView }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-center">
        <div className="text-6xl mb-2">{recipe.image}</div>
        <h3 className="text-xl font-bold text-white">{recipe.name}</h3>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">
            {recipe.difficulty}
          </span>
          <span className="text-gray-600 text-sm">⏱️ {recipe.prepTime}</span>
        </div>
        
        <div className="text-gray-600 text-sm mb-4">
          <p>👥 {recipe.servings}</p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => onView(recipe)}
            className="flex-1 bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            👁️ Görüntüle
          </button>
          <button
            onClick={() => onEdit(recipe)}
            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            ✏️ Düzenle
          </button>
          <button
            onClick={() => onDelete(recipe.id)}
            className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            🗑️ Sil
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
