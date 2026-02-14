
import React, { useState, useMemo } from 'react';
import { RESTAURANTS, CATEGORIES } from './data/mockData';
import { Restaurant, CartItem, FoodItem } from './types';
import Header from './components/Header';
import RestaurantCard from './components/RestaurantCard';
import MenuModal from './components/MenuModal';
import CartDrawer from './components/CartDrawer';
import GeminiBot from './components/GeminiBot';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredRestaurants = useMemo(() => {
    return RESTAURANTS.filter(r => {
      const matchesCategory = selectedCategory === 'All' || r.cuisine.includes(selectedCategory);
      const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           r.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const addToCart = (item: FoodItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === itemId) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 pt-24">
        {/* Categories Scroller */}
        <div className="flex space-x-4 overflow-x-auto pb-6 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition-all duration-200 font-medium ${
                selectedCategory === cat 
                ? 'bg-orange-500 text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Hero Section */}
        {!searchQuery && selectedCategory === 'All' && (
          <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden mb-12 shadow-xl">
            <img 
              src="https://picsum.photos/seed/delivery/1200/600" 
              className="w-full h-full object-cover"
              alt="Delicious food delivery"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center px-8 md:px-12">
              <div className="max-w-md">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Hungry? We got you.</h1>
                <p className="text-gray-200 text-lg mb-6">Order from the best local restaurants with lightning-fast delivery.</p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl transition-colors">
                  Explore Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRestaurants.map(restaurant => (
            <RestaurantCard 
              key={restaurant.id} 
              restaurant={restaurant} 
              onClick={() => setSelectedRestaurant(restaurant)}
            />
          ))}
          {filteredRestaurants.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-400 text-xl font-medium">No restaurants found matching your criteria.</p>
            </div>
          )}
        </div>
      </main>

      {/* Modals & Overlays */}
      {selectedRestaurant && (
        <MenuModal 
          restaurant={selectedRestaurant} 
          onClose={() => setSelectedRestaurant(null)}
          onAddToCart={addToCart}
        />
      )}

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      {/* Floating AI Assistant */}
      <GeminiBot onSuggestionClick={(dish) => setSearchQuery(dish)} />

      {/* Footer Nav for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center md:hidden z-40">
        <button className="flex flex-col items-center text-orange-500">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
          <span className="text-xs mt-1">Home</span>
        </button>
        <button className="flex flex-col items-center text-gray-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          <span className="text-xs mt-1">Search</span>
        </button>
        <button className="flex flex-col items-center text-gray-400" onClick={() => setIsCartOpen(true)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
          <span className="text-xs mt-1">Orders</span>
        </button>
        <button className="flex flex-col items-center text-gray-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
          <span className="text-xs mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
