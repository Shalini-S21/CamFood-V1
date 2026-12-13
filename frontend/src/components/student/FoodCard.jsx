import React from 'react';

const getImageForFood = (food) => {
  if (food.imageUrl && food.imageUrl.startsWith('http') && !food.imageUrl.includes('placeholder')) {
    return food.imageUrl;
  }
  const name = (food.name || '').toLowerCase();
  if (name.includes('biryani')) {
    return 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80';
  } else if (name.includes('fried rice') || name.includes('rice')) {
    return 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop&q=80';
  } else if (name.includes('noodle')) {
    return 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&auto=format&fit=crop&q=80';
  } else if (name.includes('paneer') || name.includes('roti') || name.includes('curry')) {
    return 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&auto=format&fit=crop&q=80';
  } else if (name.includes('samosa') || name.includes('vada') || name.includes('cutlet')) {
    return 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80';
  } else if (name.includes('tea') || name.includes('chai') || name.includes('coffee')) {
    return 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80';
  } else if (name.includes('sandwich') || name.includes('burger')) {
    return 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80';
  } else if (name.includes('juice') || name.includes('shake') || name.includes('drink')) {
    return 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80';
  } else if (name.includes('dosa') || name.includes('idli') || name.includes('tiffin') || name.includes('thali') || name.includes('meal')) {
    return 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=600&auto=format&fit=crop&q=80';
  }
  return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
};

export const FoodCard = ({ food, onSelect, isSelected }) => {
  const isAvailable = food.isAvailable === 1 || 
                      food.isAvailable === true || 
                      food.isAvailable === '1' || 
                      food.available === 1 || 
                      food.available === true ||
                      (food.isAvailable !== 0 && food.isAvailable !== false && food.available !== 0 && food.available !== false && food.isAvailable !== undefined);

  const displayImage = getImageForFood(food);

  return (
    <div className={`glass-panel rounded-2xl overflow-hidden border transition flex flex-col justify-between hover:shadow-xl ${
      isSelected 
        ? 'border-indigo-500 ring-2 ring-indigo-500/40' 
        : isAvailable 
          ? 'border-slate-800 hover:border-slate-700' 
          : 'border-slate-800/50 opacity-65'
    }`}>
      <div>
        {/* Food Image */}
        <div className="relative h-44 w-full overflow-hidden bg-slate-950">
          <img
            src={displayImage}
            alt={food.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 left-3">
            <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
              food.category === 'FOOD' 
                ? 'bg-indigo-600/90 text-white' 
                : 'bg-emerald-600/90 text-white'
            }`}>
              {food.category}
            </span>
          </div>

          <div className="absolute top-3 right-3">
            {isAvailable ? (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 backdrop-blur-md">
                AVAILABLE
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 backdrop-blur-md">
                OUT OF STOCK
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-bold text-white text-base leading-snug">{food.name}</h4>
            {food.isOffer === 1 && (
              <span className="px-2 py-0.5 rounded text-[9px] font-black bg-rose-500/20 text-rose-300 border border-rose-500/40 uppercase whitespace-nowrap">
                🏷️ {food.offerPercent}% OFF
              </span>
            )}
          </div>

          {/* Nutrition Pills for Gym & Diet Enthusiasts */}
          <div className="flex items-center space-x-2 mt-2">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
              🔥 {food.calories || 400} kcal
            </span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
              💪 {food.proteinGrams || 12}g Protein
            </span>
          </div>

          <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {food.description || 'Prepared fresh at physical canteen counter upon digital token presentation.'}
          </p>
        </div>
      </div>

      <div className="p-4 pt-0 flex items-center justify-between mt-2 border-t border-slate-800/50">
        <div>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Price</span>
          {food.isOffer === 1 && food.discountedPrice ? (
            <div className="flex items-baseline space-x-1.5">
              <span className="text-lg font-black text-emerald-400 font-mono">
                ₹{parseFloat(food.discountedPrice).toFixed(2)}
              </span>
              <span className="text-xs text-slate-500 line-through font-mono">
                ₹{parseFloat(food.price || 0).toFixed(2)}
              </span>
            </div>
          ) : (
            <span className="text-lg font-black text-emerald-400 font-mono">
              ₹{parseFloat(food.price || 0).toFixed(2)}
            </span>
          )}
        </div>

        <button
          disabled={!isAvailable}
          onClick={() => onSelect && onSelect(food)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition shadow-sm ${
            !isAvailable
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
              : isSelected
                ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-500/50'
          }`}
        >
          {!isAvailable ? 'OUT OF STOCK' : isSelected ? '✓ Selected to Book' : 'Book Food'}
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
