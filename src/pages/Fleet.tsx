import { useState, useMemo } from 'react';
import { Filter, MessageCircle, CalendarDays, CheckCircle2, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { vehicles } from '../data/vehicles';

interface FleetPageProps {
  onBook: (vehicleId: number) => void;
}

export function FleetPage({ onBook }: FleetPageProps) {
  const [filters, setFilters] = useState({
    transmission: [] as string[],
    fuel: [] as string[],
    class: [] as string[],
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleFilter = (type: 'transmission' | 'fuel' | 'class', value: string) => {
    setFilters(prev => {
      const current = prev[type];
      if (current.includes(value)) {
        return { ...prev, [type]: current.filter(v => v !== value) };
      }
      return { ...prev, [type]: [...current, value] };
    });
  };

  const filteredVehicles = useMemo(() => {
    return vehicles.filter(v => {
      if (filters.transmission.length > 0 && !filters.transmission.includes(v.transmission)) return false;
      if (filters.fuel.length > 0 && !filters.fuel.includes(v.fuel)) return false;
      if (filters.class.length > 0 && !filters.class.includes(v.class)) return false;
      return true;
    });
  }, [filters]);

  const uniqueClasses = Array.from(new Set(vehicles.map(v => v.class)));
  const uniqueTransmissions = Array.from(new Set(vehicles.map(v => v.transmission)));
  const uniqueFuels = Array.from(new Set(vehicles.map(v => v.fuel)));

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 mb-8 text-white relative overflow-hidden mt-4 shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Geniş ve Modern Filomuz</h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              2025 model ve üzeri, düzenli bakımları yapılan, tüm ihtiyaçlarınıza uygun otomatik ve manuel vites seçenekli geniş araç filomuzla hizmetinizdeyiz. 
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="w-full bg-white border border-slate-200 px-4 py-3 rounded-xl text-slate-700 flex items-center justify-between shadow-sm font-medium"
            >
              <div className="flex items-center gap-2"><SlidersHorizontal className="w-5 h-5" /> Filtrele</div>
              <ChevronRight className={`w-5 h-5 transition-transform ${isFilterOpen ? 'rotate-90' : ''}`} />
            </button>
          </div>

          {/* Sidebar Filters */}
          <div className={`lg:w-1/4 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-28">
              <div className="flex items-center gap-2 mb-6 text-slate-900 pb-4 border-b border-slate-100">
                <Filter className="w-5 h-5" />
                <h2 className="font-bold text-lg">Filtreler</h2>
                {(filters.transmission.length > 0 || filters.fuel.length > 0 || filters.class.length > 0) && (
                   <button 
                     onClick={() => setFilters({transmission: [], fuel: [], class: []})}
                     className="ml-auto text-xs text-amber-600 hover:text-amber-700 font-medium"
                   >
                     Temizle
                   </button>
                )}
              </div>

              {/* Araç Sınıfı */}
              <div className="mb-6">
                <h3 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wider">Araç Sınıfı</h3>
                <div className="space-y-2">
                  {uniqueClasses.map(c => (
                    <label key={c} onClick={() => toggleFilter('class', c)} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.class.includes(c) ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-300 group-hover:border-amber-500'}`}>
                        {filters.class.includes(c) && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-slate-600 select-none">{c}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Vites */}
              <div className="mb-6">
                <h3 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wider">Vites Tipi</h3>
                <div className="space-y-2">
                  {uniqueTransmissions.map(t => (
                    <label key={t} onClick={() => toggleFilter('transmission', t)} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.transmission.includes(t) ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-300 group-hover:border-amber-500'}`}>
                        {filters.transmission.includes(t) && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-slate-600 select-none">{t}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Yakıt */}
              <div>
                <h3 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wider">Yakıt Tipi</h3>
                <div className="space-y-2">
                  {uniqueFuels.map(f => (
                    <label key={f} onClick={() => toggleFilter('fuel', f)} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.fuel.includes(f) ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-300 group-hover:border-amber-500'}`}>
                        {filters.fuel.includes(f) && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-slate-600 select-none">{f}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Vehcile Grid */}
          <div className="lg:w-3/4">
            <div className="mb-4 text-slate-500 text-sm font-medium">
              Toplam {filteredVehicles.length} araç listeleniyor
            </div>
            
            {filteredVehicles.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <Filter className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Sonuç Bulunamadı</h3>
                <p className="text-slate-500">Seçtiğiniz filtrelere uygun araç bulunmamaktadır. Lütfen filtreleri değiştirerek tekrar deneyin.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredVehicles.map((vehicle) => (
                  <div key={vehicle.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group flex flex-col">
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-800">
                        {vehicle.class}
                      </div>
                    </div>
                    
                    <div className="p-5 flex-grow flex flex-col">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-bold text-slate-900 leading-tight">{vehicle.name} <span className="text-xs font-normal text-slate-500 w-full block mt-0.5">{vehicle.year} Model</span></h3>
                        <div className="text-right shrink-0">
                          <div className="text-lg font-bold text-amber-500">{vehicle.price} ₺<span className="text-xs text-slate-500 font-normal">/gün</span></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-y-2 gap-x-1 mb-5 pt-3 border-t border-slate-100 flex-grow">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                          {vehicle.transmission}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                          {vehicle.fuel}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                          {vehicle.seats} Koltuk
                        </div>
                      </div>

                      <div className="flex gap-2 mt-auto">
                        <button 
                          onClick={() => onBook(vehicle.id)}
                          className="flex-grow py-2.5 rounded-xl border border-transparent bg-slate-900 text-white font-bold hover:bg-slate-800 transition-colors text-sm flex items-center justify-center gap-2"
                        >
                          <CalendarDays className="w-4 h-4" /> Hemen Kirala
                        </button>
                        <a 
                          href={`https://wa.me/905334657269?text=Merhaba, ${vehicle.name} aracı hakkında bilgi almak istiyorum.`} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="w-10 flex-shrink-0 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:text-green-600 hover:border-green-600 transition-colors flex items-center justify-center"
                          title="WhatsApp'tan Sor"
                        >
                          <MessageCircle className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
