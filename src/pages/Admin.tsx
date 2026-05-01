import React, { useState } from 'react';
import { vehicles, saveVehicles, Vehicle } from '../data/vehicles';
import { Plus, Edit2, Trash2, X, Save, Car, LogOut, Lock, User, Key } from 'lucide-react';

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  const [vehicleList, setVehicleList] = useState<Vehicle[]>(vehicles);
  const [isEditing, setIsEditing] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Vehicle>>({});
  
  const [isAdding, setIsAdding] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Bu aracı silmek istediğinize emin misiniz?")) {
      const updated = vehicleList.filter(v => v.id !== id);
      setVehicleList(updated);
      saveVehicles(updated);
    }
  };

  const handleEdit = (vehicle: Vehicle) => {
    setIsEditing(vehicle.id);
    setEditForm(vehicle);
    setIsAdding(false);
  };

  const handleAddNew = () => {
    setIsAdding(true);
    setIsEditing(null);
    setEditForm({
      id: Date.now(),
      name: '',
      class: 'Ekonomi Sınıfı',
      transmission: 'Otomatik',
      fuel: 'Benzin',
      seats: 5,
      year: new Date().getFullYear().toString(),
      price: 1000,
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let updated: Vehicle[];
    if (isAdding) {
      updated = [...vehicleList, editForm as Vehicle];
    } else {
      updated = vehicleList.map(v => v.id === isEditing ? (editForm as Vehicle) : v);
    }
    setVehicleList(updated);
    saveVehicles(updated);
    setIsAdding(false);
    setIsEditing(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm({ ...editForm, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-900/20">
              <Lock className="w-8 h-8 text-amber-500" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center text-slate-900 mb-2">Yönetim Paneli Girişi</h1>
          <p className="text-center text-slate-500 mb-8 text-sm">Lütfen yönetici bilgilerinizi girin.</p>
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Kullanıcı Adı</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input 
                   type="text" 
                   value={username} 
                   onChange={e => setUsername(e.target.value)} 
                   className="block w-full pl-11 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none" 
                   placeholder="admin" 
                   required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Şifre</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Key className="h-5 w-5 text-slate-400" />
                </div>
                <input 
                   type="password" 
                   value={password} 
                   onChange={e => setPassword(e.target.value)} 
                   className="block w-full pl-11 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none" 
                   placeholder="••••••••" 
                   required
                />
              </div>
            </div>

            {loginError && (
              <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-sm font-medium text-center border border-rose-100">
                Hatalı kullanıcı adı veya şifre
              </div>
            )}

            <button 
              type="submit" 
              className="w-full bg-slate-900 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20"
            >
              Giriş Yap
            </button>
          </form>
          
          <div className="mt-6 text-center">
             <button onClick={() => window.location.href = '/'} className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
                ← Siteye Dön
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Car className="text-amber-500" /> AzdFilo Admin
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
           <div className="flex items-center gap-3 px-4 py-3 bg-amber-500 text-slate-900 rounded-xl font-medium shadow-md shadow-amber-500/20">
             <Car className="w-5 h-5"/> Araç Filosu
           </div>
        </nav>
        <div className="p-4 border-t border-slate-800">
           <button 
             onClick={() => window.location.href = '/'}
             className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-sm font-medium"
           >
             <LogOut className="w-4 h-4"/> Siteye Dön
           </button>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Araç Filosu Yönetimi</h2>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="max-w-6xl mx-auto">
            {(isEditing || isAdding) ? (
              <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 mb-8">
                <div className="flex justify-between items-center mb-6">
                   <h2 className="text-xl font-bold text-slate-900">{isAdding ? 'Yeni Araç Ekle' : 'Araç Düzenle'}</h2>
                   <button onClick={() => { setIsEditing(null); setIsAdding(false); }} className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full transition-colors">
                     <X className="w-5 h-5"/>
                   </button>
                </div>
                <form onSubmit={handleSave} className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Araç Adı</label>
                    <input required type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Sınıf</label>
                    <select value={editForm.class} onChange={e => setEditForm({...editForm, class: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all">
                       <option>Ekonomi Sınıfı</option>
                       <option>Orta Sınıf</option>
                       <option>Üst Orta Sınıf</option>
                       <option>Premium</option>
                       <option>SUV</option>
                       <option>SUV / Crossover</option>
                       <option>Ticari</option>
                       <option>Ticari / Aile</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Vites Tipi</label>
                    <select value={editForm.transmission} onChange={e => setEditForm({...editForm, transmission: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all">
                       <option>Manuel</option>
                       <option>Otomatik</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Yakıt Tipi</label>
                    <select value={editForm.fuel} onChange={e => setEditForm({...editForm, fuel: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all">
                       <option>Benzin</option>
                       <option>Dizel</option>
                       <option>Hibrit</option>
                       <option>Elektrik</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Koltuk Sayısı</label>
                    <input required type="number" min="1" value={editForm.seats} onChange={e => setEditForm({...editForm, seats: Number(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Yıl</label>
                    <input required type="text" value={editForm.year} onChange={e => setEditForm({...editForm, year: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Günlük Fiyat (₺)</label>
                    <input required type="number" min="1" value={editForm.price} onChange={e => setEditForm({...editForm, price: Number(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Görsel Yükle</label>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100" />
                    {editForm.image && <img src={editForm.image} alt="Preview" className="mt-3 w-32 h-20 object-cover rounded-lg border border-slate-200" />}
                  </div>
                  <div className="md:col-span-2 flex justify-end gap-4 pt-4 border-t border-slate-100 mt-2">
                     <button type="button" onClick={() => { setIsEditing(null); setIsAdding(false); }} className="px-6 py-3 font-semibold text-slate-600 hover:text-slate-900 transition-colors">
                       İptal
                     </button>
                     <button type="submit" className="bg-amber-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20">
                       <Save className="w-5 h-5" /> Kaydet
                     </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Mevcut Araçlar ({vehicleList.length})</h2>
                  <button onClick={handleAddNew} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors">
                    <Plus className="w-5 h-5" /> Yeni Araç Ekle
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-sm text-slate-500">
                        <th className="pb-4 font-semibold uppercase tracking-wider">Araç</th>
                        <th className="pb-4 font-semibold uppercase tracking-wider">Sınıf</th>
                        <th className="pb-4 font-semibold uppercase tracking-wider">Özellikler</th>
                        <th className="pb-4 font-semibold uppercase tracking-wider">Fiyat</th>
                        <th className="pb-4 font-semibold uppercase tracking-wider text-right">İşlemler</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {vehicleList.map(vehicle => (
                        <tr key={vehicle.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-4">
                            <div className="flex items-center gap-4">
                              <img src={vehicle.image} alt={vehicle.name} className="w-16 h-10 object-cover rounded-md border border-slate-200 bg-white p-1" />
                              <div>
                                <div className="font-bold text-slate-900">{vehicle.name}</div>
                                <div className="text-xs text-slate-500">{vehicle.year}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 text-slate-600 font-medium">{vehicle.class}</td>
                          <td className="py-4 text-sm text-slate-500">{vehicle.transmission} • {vehicle.fuel}</td>
                          <td className="py-4 font-bold text-slate-900">{vehicle.price} ₺</td>
                          <td className="py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button onClick={() => handleEdit(vehicle)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" title="Düzenle">
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleDelete(vehicle.id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100" title="Sil">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {vehicleList.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-slate-500">
                            Henüz araç bulunmamaktadır.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
