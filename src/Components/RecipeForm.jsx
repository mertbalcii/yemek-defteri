import React, { useState, useEffect } from 'react';
import { categories } from '../Interfaces/recipeData';

const RecipeForm = ({ recipe, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    categoryId: 1,
    ingredients: '',
    instructions: '',
    prepTime: '',
    servings: '',
    difficulty: 'Kolay',
    image: '🍽️',
  });

  useEffect(() => {
    if (recipe) {
      setFormData({
        ...recipe,
        ingredients: Array.isArray(recipe.ingredients) 
          ? recipe.ingredients.join(', ') 
          : recipe.ingredients,
      });
    }
  }, [recipe]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const recipeData = {
      ...formData,
      ingredients: formData.ingredients.split(',').map(i => i.trim()),
      categoryId: parseInt(formData.categoryId),
    };
    onSave(recipeData);
  };

  const foodEmojis = ['🍽️', '🍖', '🍗', '🍲', '🍝', '🍚', '🥗', '🍰', '🍮', '☕', '🥤', '🍋', '🍇', '🥐', '🥖', '🐟', '🦐', '🦪', '🍆', '🥣'];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 sticky top-0">
          <h2 className="text-2xl font-bold text-white text-center">
            {recipe ? '✏️ Tarifi Düzenle' : '➕ Yeni Tarif Ekle'}
          </h2>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Yemek Adı *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Örn: Mercimek Çorbası"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Kategori *</label>
            <select
              required
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Emoji Seç *</label>
            <div className="grid grid-cols-10 gap-2">
              {foodEmojis.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setFormData({ ...formData, image: emoji })}
                  className={`text-3xl p-2 rounded-lg transition-all ${
                    formData.image === emoji
                      ? 'bg-orange-500 scale-110'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Malzemeler (virgülle ayırın) *</label>
            <textarea
              required
              value={formData.ingredients}
              onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              rows="3"
              placeholder="Örn: 1 su bardağı mercimek, 1 soğan, 2 havuç"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Yapılışı *</label>
            <textarea
              required
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              rows="4"
              placeholder="Tarif yapılış adımlarını yazın..."
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Hazırlama Süresi *</label>
              <input
                type="text"
                required
                value={formData.prepTime}
                onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Örn: 30 dakika"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Porsiyon *</label>
              <input
                type="text"
                required
                value={formData.servings}
                onChange={(e) => setFormData({ ...formData, servings: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Örn: 4 kişilik"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Zorluk *</label>
              <select
                required
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="Kolay">Kolay</option>
                <option value="Orta">Orta</option>
                <option value="Zor">Zor</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              💾 Kaydet
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              ❌ İptal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecipeForm;
