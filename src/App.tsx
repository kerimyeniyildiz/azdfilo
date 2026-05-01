import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Car, 
  MapPin, 
  CalendarDays, 
  Search, 
  ShieldCheck, 
  Clock, 
  HeartHandshake,
  CheckCircle2,
  ChevronRight,
  Menu,
  X,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  MessageCircle,
  Filter
} from 'lucide-react';
import { FleetPage } from './pages/Fleet';
import { BookingPage } from './pages/Booking';
import { LegalPage, LegalPageType } from './pages/Legal';
import { AboutPage } from './pages/About';
import { CorporatePage } from './pages/Corporate';
import { ContactPage } from './pages/Contact';
import { AdminPage } from './pages/Admin';
import { vehicles } from './data/vehicles';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'fleet' | 'about' | 'corporate' | 'contact' | 'booking' | 'admin' | LegalPageType>('home');
  const [bookingData, setBookingData] = useState<{ vehicleId?: number, pickupDate?: string, dropoffDate?: string, pickupLocation?: string, dropoffLocation?: string, pickupTime?: string, dropoffTime?: string }>({});

  useEffect(() => {
    if (window.location.pathname === '/admin') {
      setCurrentPage('admin');
    }
  }, []);

  const handleBook = (vehicleId: number) => {
    setBookingData(prev => ({ ...prev, vehicleId }));
    setCurrentPage('booking');
    window.scrollTo(0, 0);
  };

  if (currentPage === 'admin') {
    return (
      <div className="min-h-screen font-sans flex flex-col bg-slate-50 text-slate-900">
        <AdminPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans flex flex-col bg-slate-50 text-slate-900">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <button onClick={() => {setCurrentPage('home'); window.scrollTo(0,0);}} className="flex items-center gap-2 group cursor-pointer focus:outline-none">
                <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center rounded-xl group-hover:bg-amber-500 transition-colors">
                  <Car className="w-6 h-6" />
                </div>
                <span className="font-bold text-2xl tracking-tight text-slate-900">AZD<span className="text-amber-500">Filo</span></span>
              </button>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => {setCurrentPage('home'); window.scrollTo(0,0);}} className={`text-sm font-medium transition-colors ${currentPage === 'home' ? 'text-amber-500' : 'text-slate-600 hover:text-amber-500'}`}>Ana Sayfa</button>
              <button onClick={() => {setCurrentPage('about'); window.scrollTo(0,0);}} className={`text-sm font-medium transition-colors ${currentPage === 'about' ? 'text-amber-500' : 'text-slate-600 hover:text-amber-500'}`}>Hakkımızda</button>
              <button onClick={() => {setCurrentPage('fleet'); window.scrollTo(0, 0);}} className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Araçlarımız</button>
              <button onClick={() => {setCurrentPage('corporate'); window.scrollTo(0, 0);}} className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Kurumsal Kiralama</button>
              <button onClick={() => {setCurrentPage('contact'); window.scrollTo(0, 0);}} className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">İletişim</button>
            </div>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button onClick={() => {setCurrentPage('booking'); window.scrollTo(0,0);}} className="hidden md:inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 transition-colors">
                Hemen Kirala
              </button>
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-slate-600 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
            <button onClick={() => {setCurrentPage('home'); setIsMobileMenuOpen(false); window.scrollTo(0,0);}} className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${currentPage === 'home' ? 'text-amber-500 bg-amber-50' : 'text-slate-900 hover:bg-slate-50'}`}>Ana Sayfa</button>
            <button onClick={() => {setCurrentPage('about'); setIsMobileMenuOpen(false); window.scrollTo(0,0);}} className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${currentPage === 'about' ? 'text-amber-500 bg-amber-50' : 'text-slate-900 hover:bg-slate-50'}`}>Hakkımızda</button>
            <button onClick={() => {setCurrentPage('fleet'); setIsMobileMenuOpen(false); window.scrollTo(0,0);}} className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${currentPage === 'fleet' ? 'text-amber-500 bg-amber-50' : 'text-slate-900 hover:bg-slate-50'}`}>Araçlarımız</button>
            <button onClick={() => {setCurrentPage('corporate'); setIsMobileMenuOpen(false); window.scrollTo(0,0);}} className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${currentPage === 'corporate' ? 'text-amber-500 bg-amber-50' : 'text-slate-900 hover:bg-slate-50'}`}>Kurumsal Kiralama</button>
            <button onClick={() => {setCurrentPage('contact'); setIsMobileMenuOpen(false); window.scrollTo(0,0);}} className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${currentPage === 'contact' ? 'text-amber-500 bg-amber-50' : 'text-slate-900 hover:bg-slate-50'}`}>İletişim</button>
            <button onClick={() => {setCurrentPage('booking'); setIsMobileMenuOpen(false); window.scrollTo(0,0);}} className="block w-full text-center mt-4 px-6 py-3 rounded-xl text-base font-medium text-white bg-amber-500">
              Hemen Kirala
            </button>
          </div>
        )}
      </nav>

      {/* Conditional Rendering for Home vs Fleet Page */}
      {currentPage === 'home' && (
        <>
          {/* Hero Section */}
      <section id="hero" className="relative pt-20 pb-16 md:pt-32 md:pb-32 flex items-center min-h-[90vh]">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Car" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
                Yolculuğunuz <br />
                <span className="text-amber-500">AZD Filo</span> ile Başlasın.
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-lg leading-relaxed">
                Kısa dönem tatillerinizden uzun dönem kurumsal filo ihtiyaçlarınıza kadar her bütçeye uygun geniş araç seçenekleri.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <ShieldCheck className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-medium">Tam Kasko Seçeneği</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <Clock className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-medium">7/24 Yol Yardım</span>
                </div>
              </div>
            </motion.div>

            {/* Booking Widget */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Hızlı Rezervasyon</h2>
                
                <form className="space-y-5" onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const pickupLoc = (form.elements.namedItem('pickupLoc') as HTMLSelectElement).value;
                  const dropoffLoc = (form.elements.namedItem('dropoffLoc') as HTMLSelectElement).value;
                  const pickupD = (form.elements.namedItem('pickupD') as HTMLInputElement).value;
                  const pickupT = (form.elements.namedItem('pickupT') as HTMLInputElement).value;
                  const dropoffD = (form.elements.namedItem('dropoffD') as HTMLInputElement).value;
                  const dropoffT = (form.elements.namedItem('dropoffT') as HTMLInputElement).value;
                  setBookingData({ 
                    pickupLocation: pickupLoc, 
                    dropoffLocation: dropoffLoc, 
                    pickupDate: pickupD, 
                    pickupTime: pickupT,
                    dropoffDate: dropoffD,
                    dropoffTime: dropoffT
                  });
                  setCurrentPage('booking');
                  window.scrollTo(0,0);
                }}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5 border-none">Alış Lokasyonu</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <MapPin className="h-5 w-5 text-slate-400" />
                        </div>
                        <select name="pickupLoc" className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 text-slate-900 transition-all outline-none">
                          <option>Antalya Havalimanı (AYT)</option>
                          <option>Antalya Şehir Merkezi</option>
                          <option>Antalya Şehir İçi (Konyaaltı)</option>
                          <option>Antalya Lara</option>
                          <option>Antalya Belek</option>
                          <option>Antalya Kemer</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5 border-none">Dönüş Lokasyonu</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <MapPin className="h-5 w-5 text-slate-400" />
                        </div>
                        <select name="dropoffLoc" className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 text-slate-900 transition-all outline-none">
                          <option>Antalya Havalimanı (AYT)</option>
                          <option>Antalya Şehir Merkezi</option>
                          <option>Antalya Şehir İçi (Konyaaltı)</option>
                          <option>Antalya Lara</option>
                          <option>Antalya Belek</option>
                          <option>Antalya Kemer</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Alış Tarihi & Saati</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <input name="pickupD" type="date" min={new Date().toISOString().split('T')[0]} defaultValue={new Date().toISOString().split('T')[0]} required className="block w-full px-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 transition-all outline-none text-sm" />
                        </div>
                        <div className="relative w-24">
                          <input name="pickupT" type="time" defaultValue="10:00" required className="block w-full px-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 transition-all outline-none text-sm" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Dönüş Tarihi & Saati</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <input name="dropoffD" type="date" min={new Date().toISOString().split('T')[0]} defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]} required className="block w-full px-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 transition-all outline-none text-sm" />
                        </div>
                        <div className="relative w-24">
                          <input name="dropoffT" type="time" defaultValue="10:00" required className="block w-full px-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 transition-all outline-none text-sm" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-amber-500 transition-colors mt-4">
                    <Search className="w-5 h-5" />
                    En Uygun Aracı Bul
                  </button>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Neden AZD Filo?</h2>
            <p className="text-slate-600 text-lg">Müşteri memnuniyeti odaklı hizmet anlayışımızla, size sadece sürüşün keyfini çıkarmak kalır.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Güvenilir Araçlar</h3>
              <p className="text-slate-600">Tüm araçlarımız düzenli bakımdan geçer ve en yüksek güvenlik standartlarına uyar. Yeni model araçlarla yola çıkın.</p>
            </motion.div>

            <motion.div 
               whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                <HeartHandshake className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Kolay ve Şeffaf Süreç</h3>
              <p className="text-slate-600">Gizli ücretler yok, karmaşık sözleşmeler yok. Hızlı rezervasyon ve anında teslimat ile zamandan tasarruf edin.</p>
            </motion.div>

            <motion.div 
               whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">7/24 Kesintisiz Destek</h3>
              <p className="text-slate-600">Yolculuğunuzun her anında, ihtiyaç duyduğunuz her an yanınızdayız. Yol yardım ve müşteri hizmetleri 7/24 aktif.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles Section */}
      <section id="vehicles" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Popüler Araçlarımız</h2>
              <p className="text-slate-600 text-lg max-w-2xl">Ekonomiden lükse, her bütçeye ve ihtiyaca uygun araç modellerimizi inceleyin.</p>
            </div>
            <button onClick={() => setCurrentPage('fleet')} className="flex items-center gap-2 text-slate-900 font-semibold hover:text-amber-500 transition-colors">
              Tüm Filoyu Gör <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.slice(0, 6).map((vehicle) => (
              <div key={vehicle.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group">
                <div className="relative h-56 overflow-hidden">
                  <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-800">
                    {vehicle.class}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-slate-900">{vehicle.name}</h3>
                    <div className="text-right">
                      <div className="text-sm text-slate-500">Günlük</div>
                      <div className="text-lg font-bold text-amber-500">{vehicle.price} ₺</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                      {vehicle.transmission}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                      {vehicle.fuel}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                      {vehicle.seats} Koltuk
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                      Klima Var
                    </div>
                  </div>

                  <button onClick={() => handleBook(vehicle.id)} className="w-full py-3 rounded-xl border-2 border-slate-900 text-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-colors">
                    Rezervasyon Yap
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate / Long Term Rental Banner */}
      <section id="corporate" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 opacity-20">
               <img src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1600&q=80" alt="Fleet" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-slate-900 mix-blend-multiply"></div>
            </div>
            
            <div className="relative z-10 p-8 md:p-16 grid lg:grid-cols-2 gap-12 items-center text-white">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Şirketiniz İçin Özel Uzun Dönem Filo Kiralama</h2>
                <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                  İşletmenizin araç ihtiyaçlarını, sermaye bağlamadan ve operasyonel yük üstlenmeden esnek filo kiralama çözümlerimizle karşılayın. Size özel teklifler için hemen iletişime geçin.
                </p>
                
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-amber-500 shrink-0" />
                    <span>Vergi avantajı ve operasyonel kolaylık</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-amber-500 shrink-0" />
                    <span>Periyodik bakım ve hasar yönetimi desteği</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-amber-500 shrink-0" />
                    <span>Kesintisiz ulaşım için ikame araç tahsisi</span>
                  </li>
                </ul>

                <button onClick={() => {setCurrentPage('corporate'); window.scrollTo(0,0)}} className="bg-amber-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-amber-600 transition-colors">
                  Teklif İsteyin
                </button>
              </div>

              <div className="hidden lg:block relative">
                 <div className="aspect-square bg-slate-800 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 opacity-50 blur-3xl"></div>
                 <img src="https://images.unsplash.com/photo-1518987048-93e29699e79a?auto=format&fit=crop&w=800&q=80" alt="Corporate vehicles" className="relative z-10 rounded-2xl shadow-2xl -rotate-2" />
              </div>
            </div>
          </div>
        </div>
      </section>
        </>
      )}
      
      {currentPage === 'fleet' && <FleetPage onBook={handleBook} />}
      {currentPage === 'booking' && <BookingPage initialData={bookingData} initialVehicleId={bookingData.vehicleId} onBrowse={() => {setCurrentPage('fleet'); window.scrollTo(0,0)}} onFinish={() => {setCurrentPage('home'); window.scrollTo(0,0); setBookingData({})}} />}

      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'corporate' && <CorporatePage />}
      {currentPage === 'contact' && <ContactPage />}
      
      {(currentPage === 'kvkk' || currentPage === 'privacy' || currentPage === 'terms' || currentPage === 'cookies') && (
        <LegalPage type={currentPage} />
      )}

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-amber-500 text-white flex items-center justify-center rounded-xl">
                  <Car className="w-6 h-6" />
                </div>
                <span className="font-bold text-2xl tracking-tight text-white">AZD<span className="text-amber-500">Filo</span></span>
              </div>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                Modern araç filomuz, kaliteli hizmet anlayışımız ve uygun fiyatlarımızla Türkiye'nin dört bir yanında her türlü araç kiralama ihtiyacınızda yanınızdayız.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Hızlı Bağlantılar</h4>
              <ul className="space-y-3">
                <li><button onClick={() => {setCurrentPage('about'); window.scrollTo(0,0)}} className="hover:text-amber-500 transition-colors text-left focus:outline-none">Hakkımızda</button></li>
                <li><button onClick={() => {setCurrentPage('fleet'); window.scrollTo(0,0)}} className="hover:text-amber-500 transition-colors text-left focus:outline-none">Araçlarımız</button></li>
                <li><button onClick={() => {setCurrentPage('corporate'); window.scrollTo(0,0)}} className="hover:text-amber-500 transition-colors text-left focus:outline-none">Kurumsal Filo</button></li>
                <li><button onClick={() => {setCurrentPage('contact'); window.scrollTo(0,0)}} className="hover:text-amber-500 transition-colors text-left focus:outline-none">İletişim</button></li>
              </ul>
            </div>

            {/* Terms */}
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Kurumsal</h4>
              <ul className="space-y-3">
                <li><button onClick={() => {setCurrentPage('terms'); window.scrollTo(0,0)}} className="hover:text-amber-500 transition-colors text-left focus:outline-none">Kiralama Koşulları</button></li>
                <li><button onClick={() => {setCurrentPage('privacy'); window.scrollTo(0,0)}} className="hover:text-amber-500 transition-colors text-left focus:outline-none">Gizlilik Politikası</button></li>
                <li><button onClick={() => {setCurrentPage('cookies'); window.scrollTo(0,0)}} className="hover:text-amber-500 transition-colors text-left focus:outline-none">Çerez Politikası</button></li>
                <li><button onClick={() => {setCurrentPage('kvkk'); window.scrollTo(0,0)}} className="hover:text-amber-500 transition-colors text-left focus:outline-none">KVKK Aydınlatma Metni</button></li>
                <li><button onClick={() => {setCurrentPage('contact'); window.scrollTo(0,0)}} className="hover:text-amber-500 transition-colors text-left focus:outline-none">İletişim</button></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">İletişim</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-sm">Uluç mah. Gazi Mustafa Kemal bulv.<br/>Güneykent 1 D No:140 B<br/>Konyaaltı / Antalya</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                  <span className="text-sm"><a href="tel:+905334657269" className="hover:text-amber-500 transition-colors">0 533 465 72 69</a></span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                  <span className="text-sm"><a href="mailto:bilgi@azdfilo.com" className="hover:text-amber-500 transition-colors">bilgi@azdfilo.com</a></span>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-800 text-center md:flex justify-between items-center">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} AZD Filo. Tüm hakları saklıdır.
            </p>
            <div className="mt-4 md:mt-0 flex items-center justify-center gap-4 text-sm text-slate-500">
              <span>Güvenli Ödeme:</span>
              <div className="flex gap-2">
                <div className="w-10 h-6 bg-slate-800 rounded"></div>
                <div className="w-10 h-6 bg-slate-800 rounded"></div>
                <div className="w-10 h-6 bg-slate-800 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Floating WhatsApp Button (Mobile Only) */}
      <a 
        href="https://wa.me/905334657269" 
        target="_blank" 
        rel="noreferrer"
        className="md:hidden fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_4px_25px_rgba(37,211,102,0.6)] transition-all z-50 flex items-center justify-center group"
      >
        <MessageCircle className="w-7 h-7" />
        {/* Tooltip on hover */}
        <span className="absolute right-full mr-4 bg-white text-slate-900 text-sm font-bold py-2 px-4 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap hidden md:block">
          WhatsApp'tan Bize Ulaşın
        </span>
      </a>
    </div>
  );
}
