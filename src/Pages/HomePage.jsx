import React, { useState, useEffect } from 'react';
import RecipeCard from '../Components/RecipeCard';
import RecipeForm from '../Components/RecipeForm';
import RecipeModal from '../Components/RecipeModal';
import CategoryFilter from '../Components/CategoryFilter';
import { categories, initialRecipes } from '../Interfaces/recipeData';

const HomePage = () => {
  // State Tanımlamaları
  const [recipes, setRecipes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [viewingRecipe, setViewingRecipe] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // LocalStorage'dan tarifleri yükle
  useEffect(() => {
    const savedRecipes = localStorage.getItem('recipes');
    const dataVersion = localStorage.getItem('dataVersion');
    
    // Yeni veri versiyonu (50 tarif) - eski veriler varsa güncelle
    if (savedRecipes && dataVersion === '2.0' && JSON.parse(savedRecipes).length >= 50) {
      setRecipes(JSON.parse(savedRecipes));
    } else {
      // Yeni tarifleri yükle
      setRecipes(initialRecipes);
      localStorage.setItem('recipes', JSON.stringify(initialRecipes));
      localStorage.setItem('dataVersion', '2.0');
    }
  }, []);

  // LocalStorage'a tarifleri kaydet
  useEffect(() => {
    if (recipes.length > 0) {
      localStorage.setItem('recipes', JSON.stringify(recipes));
    }
  }, [recipes]);

  // CRUD İŞLEMLERİ

  // CREATE - Yeni tarif ekle
  const handleAddRecipe = (recipeData) => {
    const newRecipe = {
      ...recipeData,
      id: Date.now(),
    };
    setRecipes([...recipes, newRecipe]);
    setShowForm(false);
    alert('✅ Tarif başarıyla eklendi!');
  };

  // UPDATE - Tarif güncelle
  const handleUpdateRecipe = (recipeData) => {
    const updatedRecipes = recipes.map((recipe) =>
      recipe.id === editingRecipe.id ? { ...recipeData, id: recipe.id } : recipe
    );
    setRecipes(updatedRecipes);
    setEditingRecipe(null);
    setShowForm(false);
    alert('✅ Tarif başarıyla güncellendi!');
  };

  // DELETE - Tarif sil
  const handleDeleteRecipe = (id) => {
    if (window.confirm('Bu tarifi silmek istediğinizden emin misiniz?')) {
      const filteredRecipes = recipes.filter((recipe) => recipe.id !== id);
      setRecipes(filteredRecipes);
      alert('✅ Tarif başarıyla silindi!');
    }
  };

  // READ - Tarif görüntüle
  const handleViewRecipe = (recipe) => {
    setViewingRecipe(recipe);
  };

  // Düzenleme modunu aç
  const handleEditRecipe = (recipe) => {
    setEditingRecipe(recipe);
    setShowForm(true);
  };

  // Form iptal
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingRecipe(null);
  };

  // Filtreleme
  const filteredRecipes = recipes.filter((recipe) => {
    const matchesCategory = selectedCategory === null || recipe.categoryId === selectedCategory;
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            🍳 Yemek Defteri
          </h1>
          <p className="text-white text-lg drop-shadow">
            Lezzetli tariflerinizi seçin, ekleyin ve paylaşın!
          </p>
        </div>

        {/* Arama ve Ekleme Butonu */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="🔍 Tarif ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            ➕ Yeni Tarif Ekle
          </button>
        </div>

        {/* Kategori Filtreleme */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* İstatistikler */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-4 text-center">
            <div className="text-3xl font-bold text-orange-600">{recipes.length}</div>
            <div className="text-gray-600">Toplam Tarif</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 text-center">
            <div className="text-3xl font-bold text-red-600">{categories.length}</div>
            <div className="text-gray-600">Kategori</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 text-center">
            <div className="text-3xl font-bold text-amber-600">{filteredRecipes.length}</div>
            <div className="text-gray-600">Görüntülenen</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 text-center">
            <div className="text-3xl font-bold text-emerald-600">
              {recipes.filter(r => r.difficulty === 'Kolay').length}
            </div>
            <div className="text-gray-600">Kolay Tarif</div>
          </div>
        </div>

        {/* Tarif Kartları */}
        {filteredRecipes.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">😕</div>
            <p className="text-white text-xl">Tarif bulunamadı. Yeni bir tarif ekleyin!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onEdit={handleEditRecipe}
                onDelete={handleDeleteRecipe}
                onView={handleViewRecipe}
              />
            ))}
          </div>
        )}

        {/* Form Modal */}
        {showForm && (
          <RecipeForm
            recipe={editingRecipe}
            onSave={editingRecipe ? handleUpdateRecipe : handleAddRecipe}
            onCancel={handleCancelForm}
          />
        )}

        {/* Görüntüleme Modal */}
        {viewingRecipe && (
          <RecipeModal
            recipe={viewingRecipe}
            onClose={() => setViewingRecipe(null)}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="text-center text-white mt-12 pb-6">
        <p className="text-sm drop-shadow">
          💜 Modern Web Geliştirme Projesi - React + Vite + Tailwind CSS
        </p>
      </footer>
    </div>
  );
};

export default HomePage;
