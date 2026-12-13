import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { studentService } from '../../services/studentService';
import { tokenService } from '../../services/tokenService';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import { useAuth } from '../../context/AuthContext';
import {
  IconUtensils,
  IconArrowRight,
  IconSearch,
  IconBuilding,
  IconClock,
  IconSparkles,
  IconTicket,
  IconCheck,
  IconAlertCircle
} from '../../components/common/Icons';

// High-quality image mapping fallback for authentic campus foods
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

export const CanteenMenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const canteenIdParam = searchParams.get('canteenId');
  const [canteens, setCanteens] = useState([]);
  const [selectedCanteenId, setSelectedCanteenId] = useState(canteenIdParam ? parseInt(canteenIdParam, 10) : null);
  const [menu, setMenu] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('DEFAULT');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingCanteens, setLoadingCanteens] = useState(true);
  const [loadingMenu, setLoadingMenu] = useState(false);
  const [error, setError] = useState(null);

  // Booking Modal State
  const [bookingFood, setBookingFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [needDining, setNeedDining] = useState(0); // 0 = Takeaway, 1 = Dine-In
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingSuccessToken, setBookingSuccessToken] = useState(null);
  const [bookingError, setBookingError] = useState('');

  // 1. Fetch all canteens belonging to student's college directly from backend
  useEffect(() => {
    const fetchCanteens = async () => {
      try {
        setLoadingCanteens(true);
        setError(null);
        const res = await studentService.getCanteens();
        if (res.success && res.data && res.data.length > 0) {
          setCanteens(res.data);
          if (!selectedCanteenId) {
            const initialId = canteenIdParam ? parseInt(canteenIdParam, 10) : res.data[0].id;
            setSelectedCanteenId(initialId);
          }
        } else {
          setCanteens(res.data || []);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to connect to backend server. Make sure Spring Boot is running on port 8081.');
      } finally {
        setLoadingCanteens(false);
      }
    };
    fetchCanteens();
  }, [canteenIdParam, user?.collegeId]);

  // 2. Fetch menu for selected canteen dynamically from backend
  useEffect(() => {
    if (!selectedCanteenId) return;

    const fetchMenu = async () => {
      try {
        setLoadingMenu(true);
        const res = await studentService.getCanteenMenu(selectedCanteenId);
        if (res.success) {
          setMenu(res.data || []);
        }
      } catch (err) {
        console.error('Failed to load menu:', err);
      } finally {
        setLoadingMenu(false);
      }
    };

    fetchMenu();
  }, [selectedCanteenId]);

  const handleSelectCanteen = (id) => {
    setSelectedCanteenId(id);
    setSearchParams({ canteenId: id });
  };

  const selectedCanteen = canteens.find(c => c.id === selectedCanteenId) || canteens[0] || null;

  let filteredFoods = menu.filter((item) => {
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch = (item.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesOffer = sortBy === 'OFFERS_ONLY' ? (item.isOffer === 1) : true;
    return matchesCategory && matchesSearch && matchesOffer;
  });

  // Sorting for Gym Freaks & Calorie Trackers
  if (sortBy === 'HIGH_PROTEIN') {
    filteredFoods = [...filteredFoods].sort((a, b) => (b.proteinGrams || 0) - (a.proteinGrams || 0));
  } else if (sortBy === 'LOW_CALORIE') {
    filteredFoods = [...filteredFoods].sort((a, b) => (a.calories || 9999) - (b.calories || 9999));
  } else if (sortBy === 'PRICE_LOW') {
    filteredFoods = [...filteredFoods].sort((a, b) => parseFloat(a.discountedPrice || a.price || 0) - parseFloat(b.discountedPrice || b.price || 0));
  } else if (sortBy === 'PRICE_HIGH') {
    filteredFoods = [...filteredFoods].sort((a, b) => parseFloat(b.discountedPrice || b.price || 0) - parseFloat(a.discountedPrice || a.price || 0));
  }

  const handleOpenBooking = (food) => {
    setBookingFood(food);
    setQuantity(1);
    setNeedDining(0);
    setBookingError('');
  };

  const handleConfirmBooking = async () => {
    if (!bookingFood || !selectedCanteenId) return;
    setBookingSubmitting(true);
    setBookingError('');

    try {
      const res = await tokenService.bookToken({
        canteenId: selectedCanteenId,
        foodItemId: bookingFood.id,
        quantity: quantity,
        needDining: needDining
      });

      if (res.success) {
        setBookingSuccessToken(res.data);
        setBookingFood(null);
        // Refresh canteens list to update occupied seat counts
        const updatedCanteens = await studentService.getCanteens();
        if (updatedCanteens.success && updatedCanteens.data) {
          setCanteens(updatedCanteens.data);
        }
      } else {
        setBookingError(res.message || 'Failed to book token');
      }
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Error occurred while booking token. Please try again.');
    } finally {
      setBookingSubmitting(false);
    }
  };

  if (loadingCanteens) return <LoadingSpinner message="Loading college canteen network..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto pb-12">
      {/* Top Header & Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-400 mb-1">
            <Link to="/student/canteens" className="hover:text-indigo-400 transition flex items-center space-x-1">
              <span>Canteens</span>
            </Link>
            <span>/</span>
            <span className="text-indigo-300 font-semibold">{selectedCanteen?.name || 'Menu'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-mono">Canteen Food Menus</h1>
          <p className="text-xs text-slate-400 mt-1">
            Browse complete meal and snack menus across all canteens in <span className="text-white font-semibold">{user?.collegeName || 'your college'}</span>.
          </p>
        </div>

        <Link
          to="/student/canteens"
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold transition flex items-center space-x-1.5"
        >
          <span>All Canteens</span>
          <IconArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 1. College Canteen Selector Tabs */}
      <div className="glass-panel rounded-3xl p-5 border border-slate-800 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <IconBuilding className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Select College Canteen Counter
            </span>
          </div>
          {selectedCanteen && (
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-slate-400">Dining Seats:</span>
              <span className={`px-2.5 py-0.5 rounded-full font-bold border ${
                (selectedCanteen.remainingDineSeats ?? (selectedCanteen.totalDineCapacity - selectedCanteen.occupiedDineSeats)) > 5
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : (selectedCanteen.remainingDineSeats ?? (selectedCanteen.totalDineCapacity - selectedCanteen.occupiedDineSeats)) > 0
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30 font-black'
              }`}>
                🪑 {selectedCanteen.remainingDineSeats ?? (selectedCanteen.totalDineCapacity - selectedCanteen.occupiedDineSeats)} / {selectedCanteen.totalDineCapacity || 60} available
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {canteens.map((canteen) => {
            const isSelected = selectedCanteenId === canteen.id;
            const remainingSeats = canteen.remainingDineSeats ?? (canteen.totalDineCapacity - canteen.occupiedDineSeats);
            const isDiningFull = remainingSeats <= 0;

            return (
              <button
                key={canteen.id}
                onClick={() => handleSelectCanteen(canteen.id)}
                className={`p-4 rounded-2xl text-left border transition flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/30 shadow-lg'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                      {canteen.collegeCode || user?.collegeCode || 'COLLEGE'}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      canteen.queueStatus === 'LOW' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : canteen.queueStatus === 'HIGH'
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    }`}>
                      {canteen.queueStatus || 'ACTIVE'}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-base mt-1">{canteen.name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{canteen.locationDesc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Wait: <strong className="text-amber-300 font-mono">{canteen.estimatedWaitRange || '3-6 mins'}</strong></span>
                    <span className="text-indigo-300 font-semibold">{canteen.activeTokenCount || 0} in queue</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Dining Area:</span>
                    <span className={isDiningFull ? 'text-rose-400 font-bold' : 'text-emerald-400 font-semibold'}>
                      {isDiningFull ? '⚠️ Dining Full' : `🪑 ${remainingSeats} seats left`}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Menu Search, Category Filters & Gym-Freak Sort Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <IconUtensils className="w-5 h-5 text-indigo-400" />
              <span>{selectedCanteen?.name} Menu Items</span>
            </h2>
            <span className="text-xs text-slate-400">
              {filteredFoods.length} food item{filteredFoods.length !== 1 ? 's' : ''} available
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Bar */}
            <div className="relative w-full sm:w-60">
              <IconSearch className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food, snack, gym diet..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800">
              {['ALL', 'FOOD', 'SNACK'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat === 'ALL' ? 'All Items' : cat === 'FOOD' ? 'Meals' : 'Snacks'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gym Freaks, Calorie & Offer Filters Bar */}
        <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 flex items-center space-x-1">
            <IconSparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Sort & Dietary:</span>
          </span>

          <button
            onClick={() => setSortBy('DEFAULT')}
            className={`px-3 py-1 rounded-xl font-semibold transition ${
              sortBy === 'DEFAULT' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white bg-slate-800/50'
            }`}
          >
            Default
          </button>

          <button
            onClick={() => setSortBy('HIGH_PROTEIN')}
            className={`px-3 py-1 rounded-xl font-semibold transition flex items-center space-x-1 ${
              sortBy === 'HIGH_PROTEIN' 
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20' 
                : 'text-amber-400 hover:bg-amber-500/10 border border-amber-500/30'
            }`}
          >
            <span>🏋️‍♂️ High Protein (Gym Freaks)</span>
          </button>

          <button
            onClick={() => setSortBy('LOW_CALORIE')}
            className={`px-3 py-1 rounded-xl font-semibold transition flex items-center space-x-1 ${
              sortBy === 'LOW_CALORIE' 
                ? 'bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-600/20' 
                : 'text-emerald-400 hover:bg-emerald-500/10 border border-emerald-500/30'
            }`}
          >
            <span>🥗 Low Calorie</span>
          </button>

          <button
            onClick={() => setSortBy('OFFERS_ONLY')}
            className={`px-3 py-1 rounded-xl font-semibold transition flex items-center space-x-1 ${
              sortBy === 'OFFERS_ONLY' 
                ? 'bg-rose-600 text-white font-bold shadow-lg shadow-rose-600/20' 
                : 'text-rose-400 hover:bg-rose-500/10 border border-rose-500/30'
            }`}
          >
            <span>🔥 Flash Deals Only</span>
          </button>

          <button
            onClick={() => setSortBy('PRICE_LOW')}
            className={`px-3 py-1 rounded-xl font-semibold transition ${
              sortBy === 'PRICE_LOW' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white bg-slate-800/50'
            }`}
          >
            Price: Low to High
          </button>
        </div>
      </div>

      {/* 3. Food Items Grid */}
      {loadingMenu ? (
        <LoadingSpinner message="Fetching food items for selected canteen..." />
      ) : filteredFoods.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center text-slate-400 text-sm border border-slate-800">
          <IconUtensils className="w-8 h-8 text-slate-600 mx-auto mb-3" />
          <p className="text-base font-bold text-white">No items found</p>
          <p className="text-xs text-slate-400 mt-1">Try adjusting your filter or search keyword.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredFoods.map((food) => {
            const isAvailable = food.isAvailable === 1 || 
                                food.isAvailable === true || 
                                food.isAvailable === '1' || 
                                food.available === 1 || 
                                food.available === true ||
                                (food.isAvailable !== 0 && food.isAvailable !== false && food.available !== 0 && food.available !== false && food.isAvailable !== undefined);

            const displayImage = getImageForFood(food);
            const isOffer = food.isOffer === 1 || food.isOffer === true;
            const finalPrice = isOffer && food.discountedPrice ? food.discountedPrice : food.price;

            return (
              <div
                key={food.id}
                className={`glass-panel rounded-2xl overflow-hidden border transition flex flex-col justify-between hover:border-slate-700 hover:shadow-xl ${
                  isAvailable ? 'border-slate-800 bg-slate-900/70' : 'border-slate-800/40 opacity-70 bg-slate-950/40'
                }`}
              >
                <div>
                  {/* Food Image Banner */}
                  <div className="relative h-44 w-full overflow-hidden bg-slate-950">
                    <img
                      src={displayImage}
                      alt={food.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Category & Offer Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                        food.category === 'FOOD' 
                          ? 'bg-indigo-600 text-white' 
                          : 'bg-emerald-600 text-white'
                      }`}>
                        {food.category}
                      </span>
                      {isOffer && (
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-rose-600 text-white shadow-md animate-pulse">
                          🔥 {food.offerPercent || 20}% OFF
                        </span>
                      )}
                    </div>

                    {/* Availability Badge */}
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

                  {/* Food Details */}
                  <div className="p-4 space-y-2">
                    <h4 className="font-bold text-white text-base leading-snug">{food.name}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {food.description || 'Prepared fresh at canteen counter upon token presentation.'}
                    </p>

                    {/* Nutrition Tags (Calories & Protein for Gym Freaks) */}
                    <div className="flex items-center gap-2 pt-1">
                      <span className="px-2 py-0.5 rounded-lg bg-slate-800 border border-slate-700/60 text-[11px] font-semibold text-amber-300 flex items-center space-x-1">
                        <span>⚡</span>
                        <span>{food.calories || 420} kcal</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-slate-800 border border-slate-700/60 text-[11px] font-bold text-emerald-300 flex items-center space-x-1">
                        <span>💪</span>
                        <span>{food.proteinGrams || 14}g Protein</span>
                      </span>
                    </div>

                    {isOffer && food.remainingStock !== undefined && food.remainingStock !== null && (
                      <div className="text-[11px] text-rose-400 font-medium">
                        ⏳ Only <strong className="font-bold">{food.remainingStock}</strong> portions remaining at offer price!
                      </div>
                    )}
                  </div>
                </div>

                {/* Price & Action Button */}
                <div className="p-4 pt-3 border-t border-slate-800/60 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Price</span>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-lg font-black text-emerald-400 font-mono">
                        ₹{parseFloat(finalPrice || 0).toFixed(2)}
                      </span>
                      {isOffer && (
                        <span className="text-xs line-through text-slate-500 font-mono">
                          ₹{parseFloat(food.price || 0).toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    disabled={!isAvailable}
                    onClick={() => handleOpenBooking(food)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-md ${
                      !isAvailable
                        ? 'bg-slate-800/80 text-slate-500 cursor-not-allowed border border-slate-700/50'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 active:scale-95'
                    }`}
                  >
                    <IconTicket className="w-3.5 h-3.5" />
                    <span>Order Token</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. Booking Modal Drawer */}
      {bookingFood && (() => {
        const remainingSeats = selectedCanteen ? (selectedCanteen.remainingDineSeats ?? (selectedCanteen.totalDineCapacity - selectedCanteen.occupiedDineSeats)) : 0;
        const isDiningFull = remainingSeats <= 0;
        const isOffer = bookingFood.isOffer === 1 || bookingFood.isOffer === true;
        const unitPrice = isOffer && bookingFood.discountedPrice ? bookingFood.discountedPrice : bookingFood.price;

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    Book FCFS Token • {selectedCanteen?.name}
                  </span>
                  <h3 className="text-xl font-black text-white mt-0.5">{bookingFood.name}</h3>
                </div>
                <button
                  onClick={() => setBookingFood(null)}
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-sm"
                >
                  ✕
                </button>
              </div>

              {bookingError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
                  <IconAlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{bookingError}</span>
                </div>
              )}

              {/* Food Info Preview */}
              <div className="flex items-center space-x-4 p-3 rounded-2xl bg-slate-950 border border-slate-800">
                <img
                  src={getImageForFood(bookingFood)}
                  alt={bookingFood.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold text-indigo-300 uppercase">{bookingFood.category}</span>
                    {isOffer && (
                      <span className="px-2 py-0.2 rounded bg-rose-600 text-white text-[9px] font-black uppercase">
                        {bookingFood.offerPercent}% OFF
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white leading-tight">{bookingFood.name}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm font-mono font-bold text-emerald-400">
                      ₹{parseFloat(unitPrice).toFixed(2)}
                    </span>
                    {isOffer && (
                      <span className="text-xs line-through text-slate-500 font-mono">
                        ₹{parseFloat(bookingFood.price).toFixed(2)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-0.5">
                    <span>⚡ {bookingFood.calories || 420} kcal</span>
                    <span>•</span>
                    <span>💪 {bookingFood.proteinGrams || 14}g Protein</span>
                  </div>
                </div>
              </div>

              {/* Dining Option Selection (Need Dining vs Takeaway) */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Dining Preference:</span>
                  <span className={`text-[11px] font-bold ${isDiningFull ? 'text-rose-400' : 'text-emerald-400'}`}>
                    🪑 {remainingSeats} seats available
                  </span>
                </label>

                {isDiningFull && (
                  <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
                    <IconAlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span><strong>No place of dining (Dining Full)</strong> — Takeaway orders only.</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNeedDining(0)}
                    className={`p-3 rounded-xl border text-left transition flex flex-col ${
                      needDining === 0
                        ? 'bg-indigo-950/60 border-indigo-500 text-white ring-1 ring-indigo-500'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="font-bold text-xs text-white">🥡 Takeaway (Parcel)</span>
                    <span className="text-[10px] text-slate-400 mt-0.5">Pick up & eat elsewhere</span>
                  </button>

                  <button
                    type="button"
                    disabled={isDiningFull}
                    onClick={() => setNeedDining(1)}
                    className={`p-3 rounded-xl border text-left transition flex flex-col ${
                      isDiningFull
                        ? 'bg-slate-950/40 border-slate-800/40 text-slate-600 cursor-not-allowed opacity-60'
                        : needDining === 1
                          ? 'bg-indigo-950/60 border-indigo-500 text-white ring-1 ring-indigo-500'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="font-bold text-xs text-white flex items-center justify-between">
                      <span>🍽️ Need Dining</span>
                      {isDiningFull && <span className="text-[9px] text-rose-400 font-bold">FULL</span>}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5">
                      {isDiningFull ? 'No seats available' : 'Reserve seat at canteen'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Select Quantity:</label>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-xs text-slate-300">Quantity to prepare:</span>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center transition"
                    >
                      -
                    </button>
                    <span className="w-6 text-center font-bold text-base text-white font-mono">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.min(10, quantity + 1))}
                      className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Price Calculation Summary */}
              <div className="p-3.5 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span>Unit Price:</span>
                  <span className="font-mono">₹{parseFloat(unitPrice).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Quantity:</span>
                  <span className="font-mono">× {quantity}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Dining Mode:</span>
                  <span className="font-semibold text-white">{needDining === 1 ? '🍽️ Dine-In Table Reserved' : '🥡 Takeaway Parcel'}</span>
                </div>
                <div className="pt-2 border-t border-indigo-500/20 flex items-center justify-between text-sm">
                  <span className="font-bold text-white">Total Payable at Counter:</span>
                  <span className="font-black text-emerald-400 font-mono text-base">
                    ₹{(parseFloat(unitPrice) * quantity).toFixed(2)}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                When your token turns <strong>NEXT</strong> on the display, you will have a 2-minute arrival window to pay and collect your meal at the counter.
              </p>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setBookingFood(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  disabled={bookingSubmitting}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-1.5"
                >
                  <IconTicket className="w-4 h-4" />
                  <span>{bookingSubmitting ? 'Booking Token...' : 'Confirm & Book Token'}</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* 5. Booking Success Modal */}
      {bookingSuccessToken && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
              <IconCheck className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                FCFS Token Assigned
              </span>
              <h2 className="text-2xl font-black text-white mt-1">TOKEN BOOKED SUCCESSFULLY</h2>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Token Number:</span>
                <span className="text-xl font-black text-indigo-400 font-mono">
                  #{bookingSuccessToken.tokenNumber}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Canteen:</span>
                <span className="font-semibold text-white">{bookingSuccessToken.canteenName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Food Item:</span>
                <span className="font-semibold text-white">{bookingSuccessToken.foodName} (×{bookingSuccessToken.quantity || 1})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Dining Option:</span>
                <span className="font-bold text-indigo-300">
                  {bookingSuccessToken.needDining === 1 ? '🍽️ Dine-In Seat Reserved' : '🥡 Takeaway Parcel'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Total Amount:</span>
                <span className="font-mono font-bold text-emerald-400">₹{parseFloat(bookingSuccessToken.totalAmount || 0).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="font-bold text-amber-300">{bookingSuccessToken.status}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Estimated Wait:</span>
                <span className="font-bold text-emerald-300">
                  {bookingSuccessToken.estimatedWait || '3–6 minutes'}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Track live queue status in your dashboard. You will receive an arrival call alert when your order is NEXT.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={() => navigate('/student/dashboard')}
                className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => setBookingSuccessToken(null)}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
              >
                Back to Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CanteenMenuPage;
