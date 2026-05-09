import { notFound } from 'next/navigation';
import ProductActionButtons from '@/components/ProductActionButtons';

async function getProduct(id: string) {
  try {
    const res = await fetch(`http://127.0.0.1:8080/api/products/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string, locale: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return { title: 'Product Not Found' };
  return { title: `${product.title} | E-Commerce` };
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string, locale: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) return notFound();

  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto glass rounded-3xl p-8 lg:p-12 border border-gray-100 relative overflow-hidden shadow-sm">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[120px] -z-10 mix-blend-multiply pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100/50 rounded-full blur-[120px] -z-10 mix-blend-multiply pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Image Gallery area */}
          <div className="lg:w-1/2">
            <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8 border border-gray-200 relative overflow-hidden group">
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.title} 
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="text-9xl opacity-30 group-hover:scale-110 transition-transform duration-700">📦</div>
              )}
              {/* Category Badge */}
              {product.category && (
                <span className="absolute top-6 left-6 bg-white/80 backdrop-blur-md text-blue-700 text-sm font-semibold px-4 py-2 rounded-full border border-blue-200 shadow-sm">
                  {product.category}
                </span>
              )}
            </div>
          </div>

          {/* Product Details area */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            
            <h1 className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700 mb-6 leading-tight">
              {product.title}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-black text-gray-900 px-6 py-2 bg-gray-100 rounded-2xl border border-gray-200 shadow-sm">
                ${product.price?.toFixed(2)}
              </span>
              
              {isOutOfStock ? (
                 <span className="text-red-700 font-bold bg-red-100 px-4 py-2 rounded-xl text-lg">Out of Stock</span>
              ) : isLowStock ? (
                 <span className="text-amber-700 font-bold bg-amber-100 px-4 py-2 rounded-xl text-lg">Last {product.stock} in stock</span>
              ) : (
                 <span className="text-green-700 font-bold bg-green-100 px-4 py-2 rounded-xl text-lg">In Stock ({product.stock})</span>
              )}
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-10 whitespace-pre-line">
              {product.description}
            </p>

            <div className="mt-auto">
              <ProductActionButtons product={product} isOutOfStock={isOutOfStock} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
