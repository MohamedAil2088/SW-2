import Link from 'next/link';
import { Product } from './ProductList';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isOutOfStock = product.stock === 0;
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      title: product.title,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: 1
    });
  };

  return (
    <div className="glass rounded-2xl flex flex-col justify-between hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-200 relative overflow-hidden group bg-white/70">
      {/* Product Image */}
      <div className="relative w-full h-48 bg-gradient-to-br from-indigo-50 to-blue-50 overflow-hidden border-b border-slate-100">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl opacity-40">
            🛍️
          </div>
        )}
        {/* Category Badge */}
        {product.category && (
          <span className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm text-blue-700 text-xs font-semibold px-3 py-1 rounded-full border border-blue-500/30">
            {product.category}
          </span>
        )}
        {/* Stock Badge */}
        {isOutOfStock && (
          <span className="absolute top-3 right-3 bg-red-500/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
            Out of Stock
          </span>
        )}
        {isLowStock && (
          <span className="absolute top-3 right-3 bg-amber-500/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
            Last {product.stock} items
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Decorative gradient blobs */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 group-hover:opacity-25 transition-opacity"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 group-hover:opacity-25 transition-opacity"></div>

        <div className="relative z-10 flex flex-col flex-1">
          <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-1">{product.title}</h3>
          <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-1">{product.description}</p>
          <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 mb-5">
            ${product.price?.toFixed(2)}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`flex-1 font-medium py-2 rounded-xl transition duration-200 text-sm ${
                isOutOfStock
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-white hover:bg-slate-50 text-blue-700 shadow-sm border border-blue-100'
              }`}
            >
              🛒 Add
            </button>
            <Link
              href={`/products/${product.id}`}
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white text-center font-medium py-2 rounded-xl transition duration-200 text-sm shadow-sm shadow-blue-500/30"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
