import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { studentService } from '../../services/studentService';
import { tokenService } from '../../services/tokenService';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import { useAuth } from '../../context/AuthContext';
import {
  IconSparkles,
  IconTicket,
  IconClock,
  IconBuilding,
  IconUtensils,
  IconCheck,
  IconAlertCircle
} from '../../components/common/Icons';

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

export const StudentOffersPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [offers, setOffers] = useState([]);
  const [canteens, setCanteens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Booking Modal State
  const [bookingItem, setBookingItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [needDining, setNeedDining] = useState(0);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingSuccessToken, setBookingSuccessToken] = useState(null);
  const [bookingError, setBookingError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [offersRes, canteensRes] = await Promise.all([
        studentService.getOffers(),
        studentService.getCanteens()
      ]);

      if (offersRes.success) {
        setOffers(offersRes.data || []);
      }
      if (canteensRes.success) {
        setCanteens(canteensRes.data || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load special offers.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenBooking = (item) => {
    setBookingItem(item);
    setQuantity(1);
    setNeedDining(0);
    setBookingError('');
  };

  const handleConfirmBooking = async () => {
    if (!bookingItem) return;
    setBookingSubmitting(true);
    setBookingError('');

    try {
      const res = await tokenService.bookToken({
        canteenId: bookingItem.canteenId,
        foodItemId: bookingItem.id,
        quantity: quantity,
        needDining: needDining
      });

      if (res.success) {
        setBookingSuccessToken(res.data);
        setBookingItem(null);
        // Reload offers to get updated remainingStock
        loadData();
      } else {
        setBookingError(res.message || 'Failed to book token');
      }
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Error occurred while booking token.');
    } finally {
      setBookingSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Discovering live canteen flash deals..." />;
  if (error) return <ErrorMessage message={error} onRetry={loadData} />;

  return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-950/80 via-indigo-950/80 to-slate-900 border border-rose-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-black uppercase tracking-wider flex items-center space-x-1 animate-pulse">
              <span>🔥</span>
              <span>Remaining Stock Flash Deals</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white font-mono tracking-tight">
            Special Campus Offers & Discounts
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Grab surplus fresh food prepared with high calories & proteins at exclusive discounted prices before stock runs out.
          </p>
        </div>
      </div>

      {/* Offers Grid */}
      {offers.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center text-slate-400 text-sm border border-slate-800">
          <IconSparkles className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-lg font-bold text-white">No Flash Deals Active Right Now</p>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            Vendors activate flash discounts when remaining food batches are available. Check back soon or browse the full menu!
          </p>
          <Link
            to="/student/canteens/menu"
            className="inline-flex items-center space-x-2 mt-4 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition"
          >
            <IconUtensils className="w-4 h-4" />
            <span>Browse Full Canteen Menus</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {offers.map((food) => {
            const displayImage = getImageForFood(food);
            const canteen = canteens.find((c) => c.id === food.canteenId);
            const remainingSeats = canteen ? (canteen.remainingDineSeats ?? (canteen.totalDineCapacity - canteen.occupiedDineSeats)) : 0;
            const finalPrice = food.discountedPrice || (food.price * (1 - (food.offerPercent || 20) / 100));

            return (
              <div
                key={food.id}
                className="glass-panel rounded-3xl overflow-hidden border border-rose-500/30 bg-slate-900/80 hover:border-rose-400 hover:shadow-2xl hover:shadow-rose-950/40 transition flex flex-col justify-between group"
              >
                <div>
                  {/* Image & Discount Banner */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                    <img
                      src={displayImage}
                      alt={food.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Flash Deal Pill */}
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider bg-rose-600 text-white shadow-lg flex items-center space-x-1 animate-pulse">
                        <span>🔥</span>
                        <span>{food.offerPercent || 25}% OFF</span>
                      </span>
                    </div>

                    {/* Stock Counter */}
                    {food.remainingStock !== undefined && food.remainingStock !== null && (
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="px-3 py-1 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-800 text-[11px] font-bold text-amber-300 flex items-center justify-between shadow">
                          <span>Surplus Stock:</span>
                          <span className="font-mono text-white">{food.remainingStock} left</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Food Info */}
                  <div className="p-5 space-y-2">
                    <div className="flex items-center space-x-2 text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                      <IconBuilding className="w-3 h-3" />
                      <span>{canteen?.name || 'College Canteen'}</span>
                    </div>

                    <h3 className="font-bold text-white text-base leading-snug">{food.name}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {food.description || 'Special discounted batch prepared fresh at counter.'}
                    </p>

                    {/* Nutrition Tags (For Gym Freaks & Dieters) */}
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
                  </div>
                </div>

                {/* Price & Book Button */}
                <div className="p-5 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3 bg-slate-950/40">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Offer Price</span>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-xl font-black text-emerald-400 font-mono">
                        ₹{parseFloat(finalPrice).toFixed(2)}
                      </span>
                      <span className="text-xs line-through text-slate-500 font-mono">
                        ₹{parseFloat(food.price).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenBooking(food)}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white font-bold text-xs transition shadow-lg shadow-rose-600/30 flex items-center space-x-1.5 active:scale-95"
                  >
                    <IconTicket className="w-3.5 h-3.5" />
                    <span>Claim Deal</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Booking Drawer Modal */}
      {bookingItem && (() => {
        const canteen = canteens.find((c) => c.id === bookingItem.canteenId);
        const remainingSeats = canteen ? (canteen.remainingDineSeats ?? (canteen.totalDineCapacity - canteen.occupiedDineSeats)) : 0;
        const isDiningFull = remainingSeats <= 0;
        const finalUnitPrice = bookingItem.discountedPrice || (bookingItem.price * (1 - (bookingItem.offerPercent || 20) / 100));

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                    🔥 Claim Flash Deal • {canteen?.name}
                  </span>
                  <h3 className="text-xl font-black text-white mt-0.5">{bookingItem.name}</h3>
                </div>
                <button
                  onClick={() => setBookingItem(null)}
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
                  src={getImageForFood(bookingItem)}
                  alt={bookingItem.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <span className="px-2 py-0.5 rounded bg-rose-600 text-white text-[9px] font-black uppercase">
                    {bookingItem.offerPercent}% FLASH DISCOUNT
                  </span>
                  <h4 className="text-sm font-bold text-white mt-0.5">{bookingItem.name}</h4>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className="text-sm font-mono font-bold text-emerald-400">
                      ₹{parseFloat(finalUnitPrice).toFixed(2)}
                    </span>
                    <span className="text-xs line-through text-slate-500 font-mono">
                      ₹{parseFloat(bookingItem.price).toFixed(2)}
                    </span>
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
                      {isDiningFull ? 'No seats available' : 'Reserve seat at counter'}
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
                      onClick={() => setQuantity(Math.min(bookingItem.remainingStock || 10, quantity + 1))}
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
                  <span>Offer Unit Price:</span>
                  <span className="font-mono text-emerald-400 font-bold">₹{parseFloat(finalUnitPrice).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Quantity:</span>
                  <span className="font-mono">× {quantity}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Dining Mode:</span>
                  <span className="font-semibold text-white">{needDining === 1 ? '🍽️ Dine-In Seat Reserved' : '🥡 Takeaway Parcel'}</span>
                </div>
                <div className="pt-2 border-t border-indigo-500/20 flex items-center justify-between text-sm">
                  <span className="font-bold text-white">Total Payable at Counter:</span>
                  <span className="font-black text-emerald-400 font-mono text-base">
                    ₹{(parseFloat(finalUnitPrice) * quantity).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setBookingItem(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  disabled={bookingSubmitting}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-rose-600/30 flex items-center justify-center space-x-1.5"
                >
                  <IconTicket className="w-4 h-4" />
                  <span>{bookingSubmitting ? 'Booking Deal...' : 'Confirm Flash Deal'}</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Booking Success Modal */}
      {bookingSuccessToken && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
              <IconCheck className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                Flash Deal Token Assigned
              </span>
              <h2 className="text-2xl font-black text-white mt-1">DEAL CLAIMED SUCCESSFULLY</h2>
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
                <span className="text-slate-400">Discounted Amount:</span>
                <span className="font-mono font-bold text-emerald-400">₹{parseFloat(bookingSuccessToken.totalAmount || 0).toFixed(2)}</span>
              </div>
            </div>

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
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentOffersPage;
