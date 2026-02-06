import React from 'react';

const RecipeModal = ({ recipe, onClose }) => {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-center sticky top-0">
          <div className="text-7xl mb-3">{recipe.image}</div>
          <h2 className="text-3xl font-bold text-white mb-2">{recipe.name}</h2>
          <div className="flex justify-center gap-4 text-white">
            <span className="bg-white bg-opacity-20 px-4 py-1 rounded-full">
              {recipe.difficulty}
            </span>
            <span className="bg-white bg-opacity-20 px-4 py-1 rounded-full">
              ⏱️ {recipe.prepTime}
            </span>
            <span className="bg-white bg-opacity-20 px-4 py-1 rounded-full">
              👥 {recipe.servings}
            </span>
          </div>
        </div>
        
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
              🛒 Malzemeler
            </h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-orange-500 mr-2">•</span>
                  <span className="text-gray-700">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
              📝 Yapılışı
            </h3>
            <p className="text-gray-700 leading-relaxed">{recipe.instructions}</p>
          </div>
        </div>
        
        <div className="p-6 bg-gray-50 sticky bottom-0">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;
