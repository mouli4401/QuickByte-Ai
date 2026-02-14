
import React, { useState } from 'react';
import { Restaurant, FoodItem } from '../types';
import { getNutritionInsights } from '../services/geminiService';

interface MenuModalProps {
  restaurant: Restaurant;
  onClose: () => void;
  onAddToCart: (item: FoodItem) => void;
}

const MenuModal: React.FC<MenuModalProps> = ({ restaurant, onClose, onAddToCart }) => {
  const [insightLoadingId, setInsightLoadingId] = useState<string | null>(null);
  const [insights, setInsights] = useState<Record<string, string>>({});

  const fetchInsights = async (item: FoodItem) => {
    if (insights[item.id]) return;
    setInsightLoadingId(item.id);
    const text = await getNutritionInsights(item.name);
    setInsights(prev => ({ ...prev, [item.id]: text }));
    setInsightLoadingId(null);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-4xl h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="h-48 md:h-64 relative flex-shrink-0">
          <img src={restaurant.image} className="w-full h-full object-cover" alt={restaurant.name} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{restaurant.name}</h2>
            <div className="flex items-center space-x-4 text-white/90 text-sm">
              <span className="flex items-center">
                <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                {restaurant.rating}
              </span>
              <span>•</span>
              <span>{restaurant.deliveryTime}</span>
              <span>•</span>
              <span>{restaurant.cuisine}</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors backdrop-blur-md"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8 space-y-8 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {restaurant.menu.map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-4 flex gap-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-gray-900">{item.name}</h4>
                    <span className="font-bold text-orange-600">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-gray-500 text-xs mb-3 line-clamp-2">{item.description}</p>
                  
                  {/* AI Insights Button */}
                  <div className="mb-3">
                    {insights[item.id] ? (
                      <div className="text-[10px] bg-orange-50 text-orange-800 p-2 rounded-lg border border-orange-100 italic">
                        " {insights[item.id]} "
                      </div>
                    ) : (
                      <button 
                        onClick={() => fetchInsights(item)}
                        className="text-[10px] flex items-center text-orange-400 hover:text-orange-600 font-medium transition-colors"
                        disabled={insightLoadingId === item.id}
                      >
                        <svg className={`w-3 h-3 mr-1 ${insightLoadingId === item.id ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        {insightLoadingId === item.id ? 'Analyzing...' : 'AI Nutritional Insight'}
                      </button>
                    )}
                  </div>

                  <button 
                    onClick={() => onAddToCart(item)}
                    className="w-full py-2 bg-gray-900 text-white rounded-lg text-xs font-bold hover:bg-orange-500 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex justify-between items-center bg-white flex-shrink-0">
          <p className="text-gray-400 text-sm">Prices include all applicable taxes</p>
          <button 
            onClick={onClose}
            className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-200"
          >
            Done Browsing
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuModal;
