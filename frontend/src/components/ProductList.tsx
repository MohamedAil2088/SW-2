'use client';

import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl?: string;
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    let isMounted = true;
    
    const fetchProducts = async (retries = 15, delay = 2000) => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        
        if (isMounted) {
          setProducts(data);
          setError('');
          setLoading(false);
        }
      } catch (err: any) {
        if (retries > 0 && isMounted) {
          // Keep showing loading state, maybe update error message slightly if desired, but 
          // loading state is usually better.
          console.warn(`Failed to fetch products. Retrying in ${delay/1000}s... (${retries} attempts left)`);
          setTimeout(() => fetchProducts(retries - 1, delay), delay);
        } else if (isMounted) {
          setError('Failed to load products after multiple attempts. Please ensure the backend is fully started.');
          setLoading(false);
        }
      }
    };

    fetchProducts();
    
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = ['all', ...Array.from(new Set(products.map((p) => p.category).filter(Boolean)))];

  const filtered = products.filter((p) => {
    const matchSearch = p.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  if (loading) {
    return (
      <div className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="glass rounded-2xl p-6 h-64 animate-pulse">
              <div className="h-5 bg-gray-200 rounded mb-4 w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded mb-2 w-full"></div>
              <div className="h-3 bg-gray-200 rounded mb-6 w-2/3"></div>
              <div className="h-8 bg-gray-200 rounded mb-4 w-1/3"></div>
              <div className="flex gap-3 mt-auto">
                <div className="h-10 bg-gray-200 rounded-xl flex-1"></div>
                <div className="h-10 bg-gray-200 rounded-xl flex-1"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">⚠️</div>
        <p className="text-red-600 text-xl">{error}</p>
        <p className="text-gray-500 text-sm mt-2">Ensure backend is running on port 8080</p>
      </div>
    );
  }

  return (
    <div className="py-12">
      {/* Section Title */}
      <h2 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
        Featured Products
      </h2>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-4 flex items-center text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="Search for a product..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full glass rounded-xl pl-12 pr-4 py-3 text-gray-900 placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500/50 transition"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 capitalize ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md shadow-blue-500/20'
                  : 'glass text-slate-600 hover:text-slate-900 shadow-sm border border-slate-200'
              }`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-xl">No matching products</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
