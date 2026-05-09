'use client';

import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faEdit, faTrash, faTrophy } from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';

const GATEWAY_URL = 'http://127.0.0.1:8080';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState(''); // Keep track of existing URL for edits
  const [uploading, setUploading] = useState(false);
  const [editProductId, setEditProductId] = useState<string | null>(null);

  const fetchProducts = async (retries = 15, delay = 2000) => {
    try {
      if (retries === 15) setLoading(true);
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    } catch (err) {
      if (retries > 0) {
        console.warn(`Failed to fetch products. Retrying in ${delay/1000}s...`);
        setTimeout(() => fetchProducts(retries - 1, delay), delay);
      } else {
        console.error('Failed to fetch products after multiple attempts', err);
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openAddModal = () => {
    setEditProductId(null);
    setTitle(''); setDescription(''); setPrice(''); setStock(''); setCategory(''); setImageUrl(''); setImageFile(null);
    setShowModal(true);
  };

  const openEditModal = (p: any) => {
    setEditProductId(p.id);
    setTitle(p.title);
    setDescription(p.description);
    setPrice(p.price);
    setStock(p.stock);
    setCategory(p.category);
    setImageUrl(p.imageUrl); // Store existing URL
    setImageFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProductId && !imageFile) {
      alert("Please select an image for the new product");
      return;
    }

    try {
      setUploading(true);

      let finalImageUrl = imageUrl; // Default to existing URL if editing

      // 1. Upload new image if a new file was selected
      if (imageFile) {
        const formData = new FormData();
        formData.append('file', imageFile);

        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (!uploadRes.ok) throw new Error('Image upload failed');

        const uploadData = await uploadRes.json();
        finalImageUrl = uploadData.imageUrl;
      }

      // 2. Save product to backend local mock (POST for new, PUT for edit)
      const method = editProductId ? 'PUT' : 'POST';
      const bodyPayload = {
        id: editProductId, title, description, price: parseFloat(price as string), stock: parseInt(stock as string), category, imageUrl: finalImageUrl
      };

      const res = await fetch('/api/products', {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload)
      });

      if (res.ok) {
        Swal.fire({
          title: editProductId ? 'Updated!' : 'Added!',
          text: `Product successfully ${editProductId ? 'updated' : 'added'}.`,
          icon: 'success',
          background: '#0d0d0d',
          color: '#fff',
          confirmButtonColor: '#d4af37'
        });
        setShowModal(false);
        fetchProducts(); // Refetch from centralized memory DB
      } else {
        alert('Failed to save product');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred during submission.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete "${title}". This action cannot be undone.`,
      icon: 'warning',
      background: '#0d0d0d',
      color: '#fff',
      iconColor: '#d4af37',
      showCancelButton: true,
      confirmButtonColor: '#d4af37',
      cancelButtonColor: '#333',
      confirmButtonText: 'Yes, delete it!',
      customClass: {
        popup: 'border border-[#222] rounded-3xl',
      }
    }).then(async (result: any) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`/api/products`, { 
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id }) 
          });
          
          if (res.ok) {
            Swal.fire({
              title: 'Deleted!',
              text: 'The product has been deleted.',
              icon: 'success',
              background: '#0d0d0d',
              color: '#fff',
              confirmButtonColor: '#d4af37'
            });
            fetchProducts();
          } else {
            throw new Error('Delete failed');
          }
        } catch (err) {
          console.error(err);
          Swal.fire({
            title: 'Error!',
            text: 'Failed to delete the product.',
            icon: 'error',
            background: '#0d0d0d',
            color: '#fff',
            confirmButtonColor: '#d4af37'
          });
        }
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Products Management</h1>
        <button 
          onClick={openAddModal}
          className="bg-gradient-to-r from-[#d4af37] to-[#eacc5e] px-4 py-2 rounded-xl text-black font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <FontAwesomeIcon icon={faPlus} /> Add Product
        </button>
      </div>

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
            <tr>
              <th className="p-4">Image</th>
              <th className="p-4">Title</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Category</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="p-4 text-center">Loading...</td></tr>
            ) : products.length === 0 ? (
              <tr><td colSpan={6} className="p-4 text-center">No products found.</td></tr>
            ) : (
              products.map(p => (
                <tr key={p.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <img src={p.imageUrl} alt={p.title} className="w-12 h-12 rounded object-cover border border-gray-200" />
                  </td>
                  <td className="p-4 font-semibold text-gray-900">{p.title}</td>
                  <td className="p-4 text-[#d4af37] font-bold">${p.price}</td>
                  <td className="p-4">{p.stock}</td>
                  <td className="p-4"><span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs">{p.category}</span></td>
                  <td className="p-4 space-x-4">
                    <button onClick={() => openEditModal(p)} className="text-blue-400 hover:text-blue-300 transition-colors">
                      <FontAwesomeIcon icon={faEdit} />
                    </button>
                    <button onClick={() => handleDelete(p.id, p.title)} className="text-red-400 hover:text-red-300 transition-colors">
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Product Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md max-h-screen overflow-y-auto shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">{editProductId ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input required value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea required value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition h-24 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                  <input required type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} className="w-full p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                  <input required type="number" value={stock} onChange={e => setStock(e.target.value)} className="w-full p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input required value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Image {editProductId && <span className="text-xs text-blue-600 font-normal">(Optional if keeping current)</span>}</label>
                <input 
                  required={!editProductId} 
                  type="file" 
                  accept="image/*"
                  onChange={e => e.target.files && setImageFile(e.target.files[0])} 
                  className="w-full p-2 rounded-lg bg-gray-50 border border-gray-200 text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#d4af37] file:text-black hover:file:bg-[#eacc5e] transition" 
                />
              </div>
              <div className="flex gap-4 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-500">Cancel</button>
                <button type="submit" disabled={uploading} className="flex-1 py-2 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#eacc5e] text-black font-semibold hover:opacity-90 disabled:opacity-50">
                  {uploading ? 'جاري الحفظ...' : (editProductId ? 'Update' : 'Save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
