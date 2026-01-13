
import React, { useState, useMemo } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import AdminPanel from './components/AdminPanel';
import { INITIAL_PRODUCTS } from './constants';
import { Product, Category } from './types';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [activeTab, setActiveTab] = useState<'home' | 'admin' | 'detail'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Tech', 'Home', 'Lifestyle', 'Gaming'];

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return products;
    return products.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
  }, [products, selectedCategory]);

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
    setActiveTab('home');
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-20">
      <Navbar 
        onAddReview={() => setActiveTab('admin')} 
        activeTab={activeTab === 'detail' ? 'home' : activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'home') setSelectedProduct(null);
        }}
      />
      <SpeedInsights />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {activeTab === 'home' && (
          <>
            {/* Hero Section */}
            <div className="text-center py-16 mb-12">
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Honest Reviews. <br/>
                <span className="text-indigo-600">Better Buying Decisions.</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Explore our expert-curated product reviews. We use Gemini AI to analyze thousands of data points so you can shop with confidence.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-10 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white shadow-lg'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onSelect={handleSelectProduct}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-slate-900">No reviews found in this category</h3>
                <p className="text-slate-500 mt-2">Try selecting a different filter or generate a new review!</p>
              </div>
            )}
          </>
        )}

        {activeTab === 'admin' && (
          <AdminPanel onProductAdded={handleAddProduct} />
        )}

        {activeTab === 'detail' && selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            onBack={() => {
              setActiveTab('home');
              setSelectedProduct(null);
            }} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">
            © 2024 TrueProductReview Hub. All rights reserved. <br/>
            <span className="text-xs mt-2 block opacity-70">
              Disclaimer: As an affiliate associate, we may earn from qualifying purchases through our links. This helps keep our reviews independent.
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
