import React, { useState, useEffect } from 'react';

export const FoodFormModal = ({ isOpen, initialData, onClose, onSave, isSubmitting }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'FOOD',
    price: '',
    isAvailable: 1,
    imageUrl: '',
    description: '',
    calories: '',
    proteinGrams: '',
    isOffer: 0,
    offerPercent: 0,
    remainingStock: 50
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        category: initialData.category || 'FOOD',
        price: initialData.price || '',
        isAvailable: initialData.isAvailable !== undefined ? initialData.isAvailable : 1,
        imageUrl: initialData.imageUrl || '',
        description: initialData.description || '',
        calories: initialData.calories || '',
        proteinGrams: initialData.proteinGrams || '',
        isOffer: initialData.isOffer || 0,
        offerPercent: initialData.offerPercent || 0,
        remainingStock: initialData.remainingStock !== undefined ? initialData.remainingStock : 50
      });
    } else {
      setFormData({
        name: '',
        category: 'FOOD',
        price: '',
        isAvailable: 1,
        imageUrl: '',
        description: '',
        calories: '',
        proteinGrams: '',
        isOffer: 0,
        offerPercent: 0,
        remainingStock: 50
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;
    onSave({
      ...formData,
      price: parseFloat(formData.price),
      isAvailable: parseInt(formData.isAvailable, 10),
      calories: formData.calories ? parseInt(formData.calories, 10) : 400,
      proteinGrams: formData.proteinGrams ? parseFloat(formData.proteinGrams) : 10.0,
      isOffer: formData.isOffer ? 1 : 0,
      offerPercent: formData.offerPercent ? parseInt(formData.offerPercent, 10) : 0,
      remainingStock: formData.remainingStock ? parseInt(formData.remainingStock, 10) : 50
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <h3 className="text-lg font-bold text-white">
            {initialData ? 'Edit Food Item' : 'Add New Food Item'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-lg">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Food Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Chicken Rice, Crispy Samosa"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-sm"
              >
                <option value="FOOD">FOOD (Meals, Rice, Noodles)</option>
                <option value="SNACK">SNACK (Samosa, Puffs, Tea)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Price (₹) *</label>
              <input
                type="number"
                step="0.50"
                min="1"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="e.g. 75.00"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
              />
            </div>
          </div>

          {/* Nutrition Boxes: Calories & Protein */}
          <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block">
              🥗 Nutrition Details (Gym & Diet Friendly)
            </span>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Calories (kcal) *</label>
                <input
                  type="number"
                  min="0"
                  value={formData.calories}
                  onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                  placeholder="e.g. 450"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Protein (grams) *</label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  value={formData.proteinGrams}
                  onChange={(e) => setFormData({ ...formData, proteinGrams: e.target.value })}
                  placeholder="e.g. 24.5"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 text-sm font-mono"
                />
              </div>
            </div>
          </div>

          {/* Remaining Stock & Offer Section */}
          <div className="p-3.5 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider">
                🏷️ Remaining Food & Flash Offer
              </span>
              <label className="flex items-center space-x-2 text-xs font-bold text-amber-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isOffer === 1}
                  onChange={(e) => setFormData({ ...formData, isOffer: e.target.checked ? 1 : 0 })}
                  className="rounded text-indigo-600 focus:ring-0 w-4 h-4"
                />
                <span>Set as Flash Deal</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Remaining Stock (Portions)</label>
                <input
                  type="number"
                  min="0"
                  value={formData.remainingStock}
                  onChange={(e) => setFormData({ ...formData, remainingStock: e.target.value })}
                  placeholder="e.g. 35"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm font-mono"
                />
              </div>

              {formData.isOffer === 1 && (
                <div>
                  <label className="text-xs font-semibold text-amber-300 block mb-1">Discount (% Off)</label>
                  <input
                    type="number"
                    min="5"
                    max="90"
                    value={formData.offerPercent}
                    onChange={(e) => setFormData({ ...formData, offerPercent: e.target.value })}
                    placeholder="e.g. 30"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-amber-500/50 text-amber-300 placeholder-slate-500 text-sm font-mono font-bold"
                  />
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Availability Status</label>
            <div className="flex items-center space-x-4 p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <label className="flex items-center space-x-2 text-xs text-white cursor-pointer">
                <input
                  type="radio"
                  name="isAvailable"
                  value={1}
                  checked={formData.isAvailable === 1}
                  onChange={() => setFormData({ ...formData, isAvailable: 1 })}
                  className="text-indigo-600 focus:ring-0"
                />
                <span className="text-emerald-400 font-semibold">Available</span>
              </label>

              <label className="flex items-center space-x-2 text-xs text-white cursor-pointer">
                <input
                  type="radio"
                  name="isAvailable"
                  value={0}
                  checked={formData.isAvailable === 0}
                  onChange={() => setFormData({ ...formData, isAvailable: 0 })}
                  className="text-rose-600 focus:ring-0"
                />
                <span className="text-rose-400 font-semibold">Unavailable</span>
              </label>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Image URL (Optional)</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Description (Optional)</label>
            <textarea
              rows="2"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description of preparation or ingredients..."
              className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
            />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/30"
            >
              {isSubmitting ? 'Saving...' : initialData ? 'Update Food' : 'Add to Menu'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
