import React, { useState, useEffect } from 'react';
import { foodService } from '../../services/foodService';
import { FoodFormModal } from '../../components/vendor/FoodFormModal';
import { ConfirmModal, LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import { IconUtensils, IconPlus, IconEdit, IconTrash } from '../../components/common/Icons';

export const FoodManagement = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Dining Capacity State
  const [diningCapacity, setDiningCapacity] = useState(60);
  const [occupiedSeats, setOccupiedSeats] = useState(0);
  const [savingCapacity, setSavingCapacity] = useState(false);
  const [capacitySavedMsg, setCapacitySavedMsg] = useState('');

  // Modals state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      const res = await foodService.getVendorFoods();
      if (res.success) {
        setFoods(res.data);
      } else {
        setError(res.message);
      }
      
      // Also fetch vendor dashboard for dining status
      try {
        const dash = await vendorService.getDashboard();
        if (dash.success && dash.data) {
          setDiningCapacity(dash.data.totalDineCapacity || 60);
          setOccupiedSeats(dash.data.occupiedDineSeats || 0);
        }
      } catch (e) {
        console.warn('Dashboard fetch for dining capacity info skipped', e);
      }
    } catch (err) {
      setError('Failed to fetch canteen food inventory');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateDining = async () => {
    setSavingCapacity(true);
    setCapacitySavedMsg('');
    try {
      const res = await vendorService.updateDiningCapacity(diningCapacity);
      if (res.success) {
        setCapacitySavedMsg('Dining capacity updated successfully!');
        setTimeout(() => setCapacitySavedMsg(''), 3000);
      }
    } catch (err) {
      alert('Failed to update dining capacity');
    } finally {
      setSavingCapacity(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleSaveFood = async (foodData) => {
    setSubmitting(true);
    try {
      if (editingItem) {
        await foodService.updateFood(editingItem.id, foodData);
      } else {
        await foodService.addFood(foodData);
      }
      setIsFormOpen(false);
      setEditingItem(null);
      await fetchFoods();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving food item');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleAvailability = async (id) => {
    try {
      await foodService.toggleAvailability(id);
      await fetchFoods();
    } catch (err) {
      alert('Failed to update availability status');
    }
  };

  const handleDelete = async () => {
    if (!deletingItem) return;
    setSubmitting(true);
    try {
      await foodService.deleteFood(deletingItem.id);
      setDeletingItem(null);
      await fetchFoods();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting food item');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading food catalog..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchFoods} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-white font-mono">Canteen Catalog & Dining Manager</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage food nutrition (Calories/Protein), remaining stock flash offers, and live dining table capacity.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingItem(null);
            setIsFormOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30 flex items-center space-x-1.5"
        >
          <IconPlus className="w-4 h-4" />
          <span>Add Food Item</span>
        </button>
      </div>

      {/* Canteen Dining Capacity Manager Card */}
      <div className="glass-panel p-5 rounded-2xl border border-indigo-500/30 bg-indigo-950/20 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="text-lg">🪑</span>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Canteen Dining Table & Seat Capacity
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            Current occupancy: <span className="font-bold text-amber-300 font-mono">{occupiedSeats}</span> occupied • Available for students: <span className="font-bold text-emerald-400 font-mono">{Math.max(0, diningCapacity - occupiedSeats)}</span> seats
          </p>
          {capacitySavedMsg && <span className="text-[11px] font-bold text-emerald-400 block">{capacitySavedMsg}</span>}
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-700">
            <label className="text-xs text-slate-400">Total Seats:</label>
            <input
              type="number"
              min="5"
              max="500"
              value={diningCapacity}
              onChange={(e) => setDiningCapacity(parseInt(e.target.value, 10) || 0)}
              className="w-16 bg-slate-950 px-2 py-1 rounded text-white font-mono font-bold text-sm text-center border border-slate-800 focus:outline-none focus:border-indigo-400"
            />
          </div>
          <button
            onClick={handleUpdateDining}
            disabled={savingCapacity}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow"
          >
            {savingCapacity ? 'Saving...' : 'Save Capacity'}
          </button>
        </div>
      </div>

      {foods.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-slate-400 text-sm border border-slate-800">
          No food items added yet. Click "Add Food Item" to seed your canteen counter.
        </div>
      ) : (
        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-900/90 text-xs uppercase font-bold text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Item & Nutrition</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Price & Offers</th>
                  <th className="px-5 py-3.5">Remaining Stock</th>
                  <th className="px-5 py-3.5">Availability</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {foods.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-900/40 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center space-x-3">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt="" className="w-11 h-11 rounded-xl object-cover bg-slate-800" />
                        ) : (
                          <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center text-sm font-bold text-slate-400">
                            <IconUtensils className="w-5 h-5 text-slate-400" />
                          </div>
                        )}
                        <div>
                          <span className="font-bold text-white block text-sm">{item.name}</span>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-300 font-mono">
                              🔥 {item.calories || 400} kcal
                            </span>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/20 text-indigo-300 font-mono">
                              💪 {item.proteinGrams || 12}g Protein
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        item.category === 'FOOD' ? 'bg-indigo-500/20 text-indigo-300' : 'bg-emerald-500/20 text-emerald-300'
                      }`}>
                        {item.category}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {item.isOffer === 1 && item.discountedPrice ? (
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-bold text-emerald-400 text-sm">
                              ₹{parseFloat(item.discountedPrice).toFixed(2)}
                            </span>
                            <span className="text-xs text-slate-500 line-through font-mono">
                              ₹{parseFloat(item.price).toFixed(2)}
                            </span>
                          </div>
                          <span className="inline-block mt-0.5 px-2 py-0.5 rounded text-[9px] font-black bg-rose-500/20 text-rose-300 border border-rose-500/30">
                            🏷️ {item.offerPercent}% FLASH DEAL
                          </span>
                        </div>
                      ) : (
                        <span className="font-mono font-bold text-white">
                          ₹{parseFloat(item.price).toFixed(2)}
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4 font-mono">
                      <span className="text-xs font-semibold text-slate-300">
                        ~{item.remainingStock !== undefined ? item.remainingStock : 40} portions
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => handleToggleAvailability(item.id)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center space-x-1.5 ${
                          item.isAvailable === 1
                            ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/40'
                            : 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 border border-rose-500/40'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${item.isAvailable === 1 ? 'bg-emerald-400' : 'bg-rose-400'}`}></span>
                        <span>{item.isAvailable === 1 ? 'AVAILABLE' : 'UNAVAILABLE'}</span>
                      </button>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => {
                            setEditingItem(item);
                            setIsFormOpen(true);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-semibold transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeletingItem(item)}
                          className="px-3 py-1.5 rounded-lg bg-rose-950/40 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-semibold transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      <FoodFormModal
        isOpen={isFormOpen}
        initialData={editingItem}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveFood}
        isSubmitting={submitting}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deletingItem}
        title={`Delete ${deletingItem?.name}?`}
        message={`Are you sure you want to delete '${deletingItem?.name}' from your canteen catalog? This action cannot be undone.`}
        confirmText={submitting ? 'Deleting...' : 'Delete'}
        cancelText="Cancel"
        isDanger={true}
        onConfirm={handleDelete}
        onCancel={() => setDeletingItem(null)}
      />
    </div>
  );
};
