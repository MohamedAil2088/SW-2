'use client';

export default function Footer() {

  return (
    <footer className="border-t border-gray-200 mt-20 bg-white/80 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
              L U X U R Y
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
              Experience the premium collection of modern gadgets and electronics, crafted for excellence.
            </p>
          </div>
          
          <div>
            <h4 className="text-gray-900 font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Products</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Categories</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-gray-900 font-bold mb-4 uppercase tracking-wider text-sm">Legal Info</h4>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-12 pt-8 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 Topia. All rights reserved.</p>
          <div className="flex space-x-4 space-x-reverse mt-4 md:mt-0">
            <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 cursor-pointer transition text-gray-700">X</span>
            <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 cursor-pointer transition text-gray-700">in</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
