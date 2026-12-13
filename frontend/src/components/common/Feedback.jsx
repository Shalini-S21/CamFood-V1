import React from 'react';

export const LoadingSpinner = ({ message = 'Loading CampusFlow data...' }) => (
  <div className="flex flex-col items-center justify-center py-16 px-4">
    <div className="relative w-12 h-12">
      <div className="w-12 h-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
      </div>
    </div>
    <p className="mt-4 text-sm text-slate-400 font-medium animate-pulse">{message}</p>
  </div>
);

export const ErrorMessage = ({ message, onRetry }) => (
  <div className="p-5 rounded-xl border border-rose-500/30 bg-rose-950/20 text-rose-200 flex flex-col items-center text-center">
    <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400 mb-2">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
    <h4 className="font-semibold text-rose-300">Operation Notice</h4>
    <p className="text-sm mt-1 text-rose-200/80 max-w-md">{message || 'An unexpected error occurred.'}</p>
    {onRetry && (
      <button 
        onClick={onRetry}
        className="mt-3 px-4 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-semibold transition"
      >
        Retry
      </button>
    )}
  </div>
);

export const ConfirmModal = ({ isOpen, title, message, confirmText = 'Confirm', cancelText = 'Cancel', onConfirm, onCancel, isDanger = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 overflow-hidden">
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-300 mb-6">{message}</p>
        <div className="flex items-center justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 transition"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-sm font-medium text-white transition ${
              isDanger 
                ? 'bg-rose-600 hover:bg-rose-500 shadow-lg shadow-rose-600/30' 
                : 'bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};
