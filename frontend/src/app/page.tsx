import ProductList from '@/components/ProductList';

export default function HomePage() {
  return (
    <div className="flex flex-col px-4 md:px-8 lg:px-16">
      {/* Hero Section */}
      <div className="relative glass p-12 md:p-20 rounded-[2.5rem] text-center w-full mb-20 overflow-hidden group">
        {/* Decorative glowing orbs in Hero */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
        
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 bg-clip-text text-transparent bg-gradient-to-br from-slate-700 via-blue-600 to-indigo-600 drop-shadow-sm tracking-tight">
            Welcome to E-Commerce
          </h1>
          <p className="text-xl md:text-3xl text-slate-500 font-light max-w-3xl mx-auto leading-relaxed">
            The best platform for premium products.
          </p>
        </div>
      </div>

      {/* Product List Section */}
      <ProductList />
    </div>
  );
}
