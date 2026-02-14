
import React, { useState } from 'react';
import { getSmartRecommendations } from '../services/geminiService';
import { Recommendation } from '../types';

interface GeminiBotProps {
  onSuggestionClick: (dish: string) => void;
}

const GeminiBot: React.FC<GeminiBotProps> = ({ onSuggestionClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mood, setMood] = useState('');
  const [diet, setDiet] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const handleGetSuggestions = async () => {
    if (!mood) return;
    setLoading(true);
    const results = await getSmartRecommendations(mood, diet || 'Any');
    setRecommendations(results);
    setLoading(false);
  };

  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 md:bottom-10 md:right-10 w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-[100] group overflow-hidden"
      >
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
        <svg className="w-8 h-8 relative" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsOpen(false)}></div>
          <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white relative">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 p-1 hover:bg-white/20 rounded-full transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <h2 className="text-3xl font-bold mb-2">Smart Foodie AI</h2>
              <p className="text-white/80">Tell me how you're feeling, and I'll find the perfect meal.</p>
            </div>

            <div className="p-8 space-y-6">
              {!recommendations.length ? (
                <>
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-gray-700">What's your mood?</label>
                    <input 
                      type="text"
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                      placeholder="e.g. Energetic, Tired, Celebrating..."
                      value={mood}
                      onChange={(e) => setMood(e.target.value)}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-gray-700">Any dietary restrictions?</label>
                    <select 
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                      value={diet}
                      onChange={(e) => setDiet(e.target.value)}
                    >
                      <option value="None">None</option>
                      <option value="Vegan">Vegan</option>
                      <option value="Gluten-Free">Gluten-Free</option>
                      <option value="Keto">Keto</option>
                      <option value="Low Calorie">Low Calorie</option>
                    </select>
                  </div>
                  <button 
                    onClick={handleGetSuggestions}
                    disabled={loading || !mood}
                    className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-orange-500 transition-all disabled:opacity-50 shadow-lg"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Asking Gemini...
                      </span>
                    ) : 'Get AI Recommendations'}
                  </button>
                </>
              ) : (
                <div className="space-y-4">
                  <h3 className="font-bold text-gray-900">Top Picks for You:</h3>
                  {recommendations.map((rec, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        onSuggestionClick(rec.dishName);
                        setIsOpen(false);
                        setRecommendations([]);
                      }}
                      className="p-4 rounded-2xl border border-gray-100 bg-orange-50 hover:bg-orange-100 cursor-pointer transition-all hover:scale-[1.02]"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-orange-900">{rec.dishName}</h4>
                        <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-500 font-bold">~{rec.estimatedCalories} kcal</span>
                      </div>
                      <p className="text-sm text-orange-700/80 italic">"{rec.reason}"</p>
                    </div>
                  ))}
                  <button 
                    onClick={() => setRecommendations([])}
                    className="w-full py-3 text-sm text-gray-500 font-medium hover:text-orange-500"
                  >
                    Ask something else
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GeminiBot;
