import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { studentService } from '../../services/studentService';
import { tokenService } from '../../services/tokenService';
import { FoodCard } from '../../components/student/FoodCard';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import { useAuth } from '../../context/AuthContext';

export const TokenBooking = () => {
  const [searchParams] = useSearchParams();
  const initialCanteenId = searchParams.get('canteenId');
  const navigate = useNavigate();
  const { user } = useAuth();

  const [canteens, setCanteens] = useState([]);
  const [selectedCanteenId, setSelectedCanteenId] = useState(initialCanteenId ? parseInt(initialCanteenId, 10) : null);
  const [menu, setMenu] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [needDining, setNeedDining] = useState(0); // 0 = Takeaway, 1 = Dine-In
  const [bookingSuccessToken, setBookingSuccessToken] = useState(null);
  const [loadingCanteens, setLoadingCanteens] = useState(true);
  const [loadingMenu, setLoadingMenu] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Load student's college canteens dynamically
  useEffect(() => {
    const loadCanteens = async () => {
      try {
        setLoadingCanteens(true);
        const res = await studentService.getCanteens();
        if (res.success && res.data && res.data.length > 0) {
          setCanteens(res.data);
          if (!selectedCanteenId) {
            const chosen = initialCanteenId ? parseInt(initialCanteenId, 10) : res.data[0].id;
            setSelectedCanteenId(chosen);
          }
        } else {
          setCanteens(res.data || []);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load canteens from server.');
      } finally {
        setLoadingCanteens(false);
      }
    };
    loadCanteens();
  }, [initialCanteenId]);

  // Load menu when selected canteen changes
  useEffect(() => {
    if (!selectedCanteenId) return;
    const loadMenu = async () => {
      try {
        setLoadingMenu(true);
        const res = await studentService.getCanteenMenu(selectedCanteenId);
        if (res.success) {
          setMenu(res.data || []);
        }
      } catch (err) {
        console.error('Failed to load menu for canteen:', err);
      } finally {
        setLoadingMenu(false);
      }
    };
    loadMenu();
  }, [selectedCanteenId]);

  const handleBookToken = async () => {
    if (!selectedFood || !selectedCanteenId) return;
    setSubmitting(true);
    setError('');

    try {
      const res = await tokenService.bookToken({
        canteenId: selectedCanteenId,
        foodItemId: selectedFood.id,
        quantity: quantity,
        needDining: needDining
      });

      if (res.success) {
        setBookingSuccessToken(res.data);
        // Refresh canteens list
        const updated = await studentService.getCanteens();
        if (updated.success && updated.data) {
          setCanteens(updated.data);
        }
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error occurred while booking token');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCanteens) return <LoadingSpinner message="Loading your college canteens..." />;

  const currentCanteen = canteens.find(c => c.id === selectedCanteenId);
  const remainingSeats = currentCanteen ? (currentCanteen.remainingDineSeats ?? (currentCanteen.totalDineCapacity - currentCanteen.occupiedDineSeats)) : 0;
  const isDiningFull = remainingSeats <= 0;
  const filteredFoods = menu.filter(f => selectedCategory === 'ALL' || f.category === selectedCategory);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      <div>
        <h1 className="text-2xl font-black text-white font-mono">Digital Token Booking</h1>
        <p className="text-xs text-slate-400 mt-1">
          Select your college canteen, choose your meal, and receive your FCFS digital token.
        </p>
      </div>

      {error && <ErrorMessage message={error} onRetry={() => setError('')} />}

      {/* Step 1: Select Canteen (College-Isolated) */}
      <div className="glass-panel rounded-2xl p-5 border border-slate-800">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
          1. Select Physical Canteen Counter ({user?.collegeCode || 'College'})
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {canteens.map((canteen) => {
            const seats = canteen.remainingDineSeats ?? (canteen.totalDineCapacity - canteen.occupiedDineSeats);
            const full = seats <= 0;
            return (
              <button
                key={canteen.id}
                onClick={() => {
                  setSelectedCanteenId(canteen.id);
                  setSelectedFood(null);
                  if (full) setNeedDining(0);
                }}
                className={`p-4 rounded-2xl text-left border transition flex flex-col justify-between ${
                  selectedCanteenId === canteen.id
                    ? 'bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500/30'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <span className="text-[10px] font-bold text-indigo-400 uppercase">{canteen.collegeCode}</span>
                  <h4 className="font-bold text-white text-sm">{canteen.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{canteen.locationDesc}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/80 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Queue:</span>
                    <span className="font-mono font-bold text-amber-300">{canteen.activeTokenCount} waiting</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Dining Seats:</span>
                    <span className={full ? 'text-rose-400 font-bold' : 'text-emerald-400 font-semibold'}>
                      {full ? '⚠️ Full' : `🪑 ${seats} left`}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Food Menu Filter & Selection */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white">
              2. Choose Food or Snack Item
            </h3>
            <span className="text-xs text-slate-400">
              Showing menu for <span className="text-indigo-300 font-semibold">{currentCanteen?.name}</span>
            </span>
          </div>

          {/* Category Tabs */}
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

        {loadingMenu ? (
          <LoadingSpinner message="Fetching canteen food items..." />
        ) : filteredFoods.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-slate-400 text-sm">
            No items available in this category for this canteen.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                isSelected={selectedFood?.id === food.id}
                onSelect={(item) => setSelectedFood(item)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Step 3: Booking Confirmation Bar */}
      {selectedFood && (() => {
        const isOffer = selectedFood.isOffer === 1 || selectedFood.isOffer === true;
        const itemPrice = isOffer && selectedFood.discountedPrice ? selectedFood.discountedPrice : selectedFood.price;

        return (
          <div className="sticky bottom-4 z-30 p-4 sm:p-5 rounded-2xl glass-panel border border-indigo-500/50 shadow-2xl bg-slate-950/95 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 animate-bounce-subtle">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-800 hidden sm:block">
                <img src={selectedFood.imageUrl} alt="" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-indigo-400">Selected Item</span>
                <h4 className="text-base font-bold text-white">{selectedFood.name}</h4>
                <div className="flex items-center space-x-2 text-xs text-slate-300">
                  <span className="font-mono font-bold text-emerald-400">₹{parseFloat(itemPrice).toFixed(2)}</span>
                  {isOffer && (
                    <span className="line-through text-slate-500 font-mono">₹{parseFloat(selectedFood.price).toFixed(2)}</span>
                  )}
                  <span>• Pay at physical counter</span>
                </div>
              </div>
            </div>

            {/* Dining Selection Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => setNeedDining(0)}
                  className={`px-3 py-1.5 rounded-lg font-bold transition ${
                    needDining === 0 ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🥡 Takeaway
                </button>
                <button
                  type="button"
                  disabled={isDiningFull}
                  onClick={() => setNeedDining(1)}
                  className={`px-3 py-1.5 rounded-lg font-bold transition ${
                    isDiningFull
                      ? 'text-slate-600 cursor-not-allowed'
                      : needDining === 1
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isDiningFull ? '🚫 Dining Full' : `🍽️ Dine-In (${remainingSeats} left)`}
                </button>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400">Qty:</span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-6 h-6 rounded bg-slate-800 text-white flex items-center justify-center text-xs font-bold"
                >
                  -
                </button>
                <span className="w-6 text-center font-bold text-sm text-white font-mono">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-6 h-6 rounded bg-slate-800 text-white flex items-center justify-center text-xs font-bold"
                >
                  +
                </button>
              </div>

              <div className="text-right hidden sm:block">
                <span className="text-xs text-slate-400 block">Total Payable</span>
                <span className="text-lg font-black text-emerald-400 font-mono">
                  ₹{(itemPrice * quantity).toFixed(2)}
                </span>
              </div>

              <button
                onClick={handleBookToken}
                disabled={submitting}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition shadow-lg shadow-indigo-600/30"
              >
                {submitting ? 'Generating FCFS Token...' : 'Book Digital Token'}
              </button>
            </div>
          </div>
        );
      })()}

      {/* Booking Success Modal */}
      {bookingSuccessToken && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/40">
              <span className="text-2xl">✓</span>
            </div>

            <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
              FCFS Token Assigned
            </span>
            <h2 className="text-2xl font-black text-white mt-1">TOKEN BOOKED SUCCESSFULLY</h2>

            <div className="my-6 p-5 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-2.5 text-sm">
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
                <span className="font-semibold text-white">{bookingSuccessToken.foodName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="font-bold text-amber-300">{bookingSuccessToken.status}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Approximate Wait:</span>
                <span className="font-bold text-emerald-300">
                  {bookingSuccessToken.estimatedWait || '11–14 minutes'}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Please watch the queue. When your token becomes NEXT, you will have a 2-minute arrival window to collect your food at the counter.
            </p>

            <div className="flex items-center space-x-3">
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
                Book Another
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
