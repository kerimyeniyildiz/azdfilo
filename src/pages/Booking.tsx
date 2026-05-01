import { useState, useEffect } from 'react';
import { vehicles } from '../data/vehicles';
import { CreditCard, CalendarDays, MapPin, User, ShieldCheck, CheckCircle2, ArrowRight, ArrowLeft, Car, Info, Clock } from 'lucide-react';

interface BookingPageProps {
  initialVehicleId?: number;
  initialData?: any;
  onFinish: () => void;
  onBrowse: () => void;
}

export function BookingPage({ initialVehicleId, initialData, onFinish, onBrowse }: BookingPageProps) {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [vehicleId, setVehicleId] = useState<number | undefined>(initialVehicleId);
  
  const getTodayStr = () => new Date().toISOString().split('T')[0];
  const getTomorrowStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const [bookingData, setBookingData] = useState({
    pickupLocation: initialData?.pickupLocation || 'Antalya Havalimanı (AYT)',
    dropoffLocation: initialData?.dropoffLocation || 'Antalya Havalimanı (AYT)',
    pickupDate: initialData?.pickupDate || getTodayStr(),
    pickupTime: initialData?.pickupTime || '10:00',
    dropoffDate: initialData?.dropoffDate || getTomorrowStr(),
    dropoffTime: initialData?.dropoffTime || '10:00',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    tcNo: '',
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const isDatesValid = () => {
    if (!bookingData.pickupDate || !bookingData.dropoffDate || !bookingData.pickupTime || !bookingData.dropoffTime) return false;
    const start = new Date(`${bookingData.pickupDate}T${bookingData.pickupTime.slice(0,5)}:00`);
    const end = new Date(`${bookingData.dropoffDate}T${bookingData.dropoffTime.slice(0,5)}:00`);
    return end.getTime() > start.getTime();
  };

  useEffect(() => {
    if (initialVehicleId) {
      if (isDatesValid()) {
        setStep(3);
      } else {
        setStep(1);
      }
    }
  }, []);

  const selectedVehicle = vehicles.find(v => v.id === vehicleId);

  const getDaysAndHours = () => {
    if (!isDatesValid()) return { days: 0, costDays: 0 };
    const start = new Date(`${bookingData.pickupDate}T${bookingData.pickupTime.slice(0,5)}:00`);
    const end = new Date(`${bookingData.dropoffDate}T${bookingData.dropoffTime.slice(0,5)}:00`);
    const diffTime = end.getTime() - start.getTime();
    const diffHours = diffTime / (1000 * 60 * 60);
    const fullDays = Math.floor(diffHours / 24);
    const extraHours = diffHours % 24;
    
    let costDays = fullDays;
    if (extraHours > 3) {
      costDays += 1;
    } else if (extraHours > 0) {
      costDays += (extraHours * (1/3));
    }
    costDays = Math.max(1, costDays);

    return { days: fullDays || 1, extraHours: Math.round(extraHours), costDays };
  };

  const calculateTotal = () => {
    if (!selectedVehicle) return 0;
    const { costDays } = getDaysAndHours();
    if (costDays === 0) return selectedVehicle.price;
    return Math.round(costDays * selectedVehicle.price);
  };

  const handleNext = () => {
    setStep(s => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleBack = () => {
    setStep(s => s - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderStepIndicator = () => (
    <div className="flex flex-col mb-10">
      <div className="flex items-center justify-between w-full relative z-10">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-10 rounded-full" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-amber-500 -z-10 rounded-full transition-all duration-500" style={{ width: `${((step - 1) / 3) * 100}%` }} />
        
        {[
          { num: 1, label: 'Rezervasyon', icon: CalendarDays },
          { num: 2, label: 'Araç Seçimi', icon: Car },
          { num: 3, label: 'Bilgiler', icon: User },
          { num: 4, label: 'Ödeme', icon: CreditCard }
        ].map((s) => (
          <div key={s.num} className="flex flex-col items-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold mb-3 transition-colors ${step === s.num ? 'bg-amber-500 text-white shadow-xl shadow-amber-500/30' : step > s.num ? 'bg-amber-500 text-white' : 'bg-white border-2 border-slate-200 text-slate-400'}`}>
              {step > s.num ? <CheckCircle2 className="w-6 h-6" /> : <s.icon className="w-5 h-5" />}
            </div>
            <span className={`text-xs sm:text-sm font-bold uppercase tracking-wider hidden sm:block ${step >= s.num ? 'text-slate-900' : 'text-slate-400'}`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {step < 5 && renderStepIndicator()}

        {step === 5 ? (
          /* Step 5: Success */
          <div className="bg-white rounded-3xl p-12 md:p-20 shadow-sm border border-slate-100 text-center max-w-2xl mx-auto mt-8">
             <div className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12" />
             </div>
             <h2 className="text-3xl font-bold text-slate-900 mb-4">Rezervasyonunuz Başarılı!</h2>
             <p className="text-slate-600 text-lg mb-8">
               Sayın {bookingData.firstName} {bookingData.lastName}, <strong>{selectedVehicle?.name}</strong> aracınız için <strong>{bookingData.pickupDate} {bookingData.pickupTime}</strong> ile <strong>{bookingData.dropoffDate} {bookingData.dropoffTime}</strong> tarihleri arasında rezervasyonunuz başarıyla oluşturulmuştur.
             </p>
             <div className="bg-slate-50 rounded-2xl p-6 mb-8 text-left border border-slate-100">
               <p className="text-slate-800 font-medium mb-2">Rezervasyon Numaranız: <span className="font-bold text-amber-500">#AZD-{Math.floor(100000 + Math.random() * 900000)}</span></p>
               <p className="text-sm text-slate-500">Detaylı bilgilendirme {bookingData.email} adresinize gönderilmiştir. Aracı teslim alırken ehliyetinizi ve kimliğinizi / pasaportunuzu yanınızda bulundurmayı unutmayınız.</p>
             </div>
             <button onClick={onFinish} className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors w-full md:w-auto">
               Ana Sayfaya Dön
             </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Main Form Area */}
            <div className="w-full lg:w-2/3">
              {/* Step 1: Dates & Location */}
              {step === 1 && (
                <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                  <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">Tarih ve Lokasyon</h2>
                  
                  <div className="grid sm:grid-cols-2 gap-6 mb-8">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Alış Lokasyonu</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                        <select 
                          value={bookingData.pickupLocation}
                          onChange={(e) => setBookingData({...bookingData, pickupLocation: e.target.value})}
                          className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none text-slate-700 font-medium"
                        >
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
                      <label className="block text-sm font-medium text-slate-700 mb-2">Dönüş Lokasyonu</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                        <select 
                          value={bookingData.dropoffLocation}
                          onChange={(e) => setBookingData({...bookingData, dropoffLocation: e.target.value})}
                           className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none text-slate-700 font-medium"
                        >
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

                  <div className="grid sm:grid-cols-2 gap-6 mb-10">
                     <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Alış Tarihi ve Saati</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <CalendarDays className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                          <input 
                            type="date" 
                            min={new Date().toISOString().split('T')[0]}
                            value={bookingData.pickupDate}
                            onChange={(e) => setBookingData({...bookingData, pickupDate: e.target.value})}
                            className="w-full pl-11 pr-3 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none text-slate-700 font-bold"
                          />
                        </div>
                        <div className="relative w-[110px] shrink-0">
                          <input 
                            type="time" 
                            value={bookingData.pickupTime}
                            onChange={(e) => setBookingData({...bookingData, pickupTime: e.target.value})}
                            className="w-full px-3 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none font-bold text-slate-700"
                          />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Dönüş Tarihi ve Saati</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <CalendarDays className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                          <input 
                            type="date"
                            min={bookingData.pickupDate || new Date().toISOString().split('T')[0]}
                            value={bookingData.dropoffDate}
                            onChange={(e) => setBookingData({...bookingData, dropoffDate: e.target.value})}
                            className="w-full pl-11 pr-3 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none text-slate-700 font-bold"
                          />
                        </div>
                        <div className="relative w-[110px] shrink-0">
                          <input 
                            type="time" 
                            value={bookingData.dropoffTime}
                            onChange={(e) => setBookingData({...bookingData, dropoffTime: e.target.value})}
                            className="w-full px-3 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none font-bold text-slate-700"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-6 border-t border-slate-100">
                    <button 
                      onClick={() => {
                        if (vehicleId) setStep(3);
                        else setStep(2);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      disabled={!isDatesValid()}
                      title={(!bookingData.pickupDate || !bookingData.dropoffDate) ? "Lütfen tarih seçin" : (!isDatesValid() ? "Dönüş tarihi ve saati, alış tarihinden sonra olmalıdır." : "")}
                      className="w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-amber-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {vehicleId ? 'Bilgilerime İlerle' : 'Araç Seçimine İlerle'} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Vehicle Selection */}
              {step === 2 && (
                <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                   <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
                     <h2 className="text-2xl font-bold text-slate-900">Araç Seçimi</h2>
                     <button onClick={handleBack} className="text-slate-500 hover:text-slate-900 font-medium text-sm flex items-center gap-1">
                       <ArrowLeft className="w-4 h-4"/> Tarihleri Değiştir
                     </button>
                   </div>
                   
                   <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                     {vehicles.map(vehicle => {
                       const { costDays } = getDaysAndHours();
                       const totalForVehicle = Math.round((costDays || 1) * vehicle.price);
                       const isSelected = vehicle.id === vehicleId;
                       
                       return (
                         <div 
                           key={vehicle.id} 
                           onClick={() => setVehicleId(vehicle.id)}
                           className={`p-4 border-2 rounded-2xl cursor-pointer transition-all flex flex-col sm:flex-row gap-6 items-center ${isSelected ? 'border-amber-500 bg-amber-50/30 shadow-md shadow-amber-500/10' : 'border-slate-100 hover:border-amber-200'} relative`}
                         >
                           {isSelected && (
                             <div className="absolute top-4 right-4 text-amber-500 bg-white rounded-full">
                               <CheckCircle2 className="w-6 h-6" />
                             </div>
                           )}
                           <div className="w-40 shrink-0">
                             <img src={vehicle.image} alt={vehicle.name} className="w-full h-auto object-contain mix-blend-multiply" />
                           </div>
                           <div className="flex-1 text-center sm:text-left w-full">
                             <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{vehicle.class}</div>
                             <h3 className="text-xl font-bold text-slate-900">{vehicle.name}</h3>
                             <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
                               <span className="bg-white text-slate-600 px-2.5 py-1 rounded-md text-xs font-medium border border-slate-200">{vehicle.transmission}</span>
                               <span className="bg-white text-slate-600 px-2.5 py-1 rounded-md text-xs font-medium border border-slate-200">{vehicle.fuel}</span>
                             </div>
                           </div>
                           <div className="text-center sm:text-right shrink-0 w-full sm:w-auto border-t sm:border-t-0 border-slate-100 pt-4 sm:pt-0">
                             <div className="text-2xl font-bold text-slate-900 mb-1">{totalForVehicle} ₺</div>
                             <div className="text-xs text-slate-500 mb-4">{costDays} Günlük Toplam</div>
                             <button 
                               onClick={(e) => {
                                 e.stopPropagation();
                                 setVehicleId(vehicle.id);
                                 handleNext();
                               }} 
                               className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-sm transition-colors ${isSelected ? 'bg-amber-500 text-white' : 'bg-slate-900 text-white hover:bg-amber-500'}`}
                             >
                               {isSelected ? 'Seçildi - İlerle' : 'Seç ve İlerle'}
                             </button>
                           </div>
                         </div>
                       );
                     })}
                   </div>
                </div>
              )}

              {/* Step 3: Personal Data */}
              {step === 3 && (
                <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                   <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">Sürücü Bilgileri</h2>
                   
                   <div className="grid md:grid-cols-2 gap-6 mb-10">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Adınız</label>
                        <input type="text" value={bookingData.firstName} onChange={e => setBookingData({...bookingData, firstName: e.target.value})} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="Adınız" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Soyadınız</label>
                        <input type="text" value={bookingData.lastName} onChange={e => setBookingData({...bookingData, lastName: e.target.value})} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="Soyadınız" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">TC Kimlik / Pasaport No</label>
                        <input type="text" value={bookingData.tcNo} onChange={e => setBookingData({...bookingData, tcNo: e.target.value})} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="Kimlik Numaranız" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Telefon Numaranız</label>
                        <input type="tel" value={bookingData.phone} onChange={e => setBookingData({...bookingData, phone: e.target.value})} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="05XX XXX XX XX" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-2">E-posta Adresiniz</label>
                        <input type="email" value={bookingData.email} onChange={e => setBookingData({...bookingData, email: e.target.value})} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="ornek@email.com" />
                      </div>
                   </div>

                   <div className="flex justify-between pt-6 border-t border-slate-100">
                      <button onClick={handleBack} className="text-slate-500 font-bold px-6 py-3 hover:text-slate-900 flex items-center gap-2">
                        <ArrowLeft className="w-5 h-5" /> Geri
                      </button>
                      <button 
                        onClick={handleNext} 
                        disabled={!bookingData.firstName || !bookingData.lastName || !bookingData.phone || !vehicleId}
                        className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-amber-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
                      >
                        Ödemeye İlerle <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
                      </button>
                    </div>
                </div>
              )}

              {/* Step 4: Payment */}
              {step === 4 && (
                <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                  <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4 flex items-center gap-3">
                    <ShieldCheck className="text-amber-500" /> Güvenli Ödeme
                  </h2>
                   
                  <div className="bg-slate-50 p-6 rounded-2xl mb-8 flex items-start gap-4 border border-slate-200">
                     <Info className="w-6 h-6 text-slate-400 shrink-0 mt-0.5" />
                     <p className="text-sm text-slate-600 leading-relaxed text-justify">
                       Şu anda test modundasınız. Ödeme alınmayacaktır. Kart numarası kısmına herhangi bir rakam girebilirsiniz.
                     </p>
                  </div>

                  <div className="space-y-6 mb-10">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-2">Kart Üzerindeki İsim</label>
                       <input type="text" value={paymentData.cardName} onChange={e => setPaymentData({...paymentData, cardName: e.target.value})} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="İsim Soyisim" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-2">Kart Numarası</label>
                       <input type="text" maxLength={19} value={paymentData.cardNumber} onChange={e => setPaymentData({...paymentData, cardNumber: e.target.value})} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none font-mono tracking-wider" placeholder="0000 0000 0000 0000" />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-2">S.K.T (Ay/Yıl)</label>
                         <input type="text" maxLength={5} value={paymentData.expiry} onChange={e => setPaymentData({...paymentData, expiry: e.target.value})} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="MM/YY" />
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-2">CVV</label>
                         <input type="text" maxLength={3} value={paymentData.cvv} onChange={e => setPaymentData({...paymentData, cvv: e.target.value})} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="123" />
                      </div>
                    </div>
                  </div>

                  <div className="mb-10 pb-6 border-b border-slate-100">
                     <label className="flex items-start gap-4 cursor-pointer p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors">
                       <div className="relative flex items-start">
                         <input type="checkbox" checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} className="peer w-5 h-5 rounded border-slate-300 text-amber-500 focus:ring-amber-500 cursor-pointer" />
                       </div>
                       <span className="text-sm text-slate-600 leading-relaxed">
                         <span className="font-semibold text-slate-900 border-b border-dashed border-slate-400 hover:border-slate-900 transition-colors">Kiralama Koşulları</span>'nı, <span className="font-semibold text-slate-900 border-b border-dashed border-slate-400 hover:border-slate-900 transition-colors">KVKK Aydınlatma Metni</span>'ni ve <span className="font-semibold text-slate-900 border-b border-dashed border-slate-400 hover:border-slate-900 transition-colors">Gizlilik Politikası</span>'nı okudum, kabul ediyorum.
                       </span>
                     </label>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                     <button onClick={handleBack} disabled={isProcessing} className="text-slate-500 font-bold px-6 py-4 hover:text-slate-900 flex items-center justify-center gap-2 disabled:opacity-50 order-2 sm:order-1">
                       <ArrowLeft className="w-5 h-5" /> Geri
                     </button>
                     <button 
                       onClick={() => {
                         setIsProcessing(true);
                         setTimeout(() => {
                           setIsProcessing(false);
                           handleNext();
                         }, 2000);
                       }} 
                       disabled={!termsAccepted || !paymentData.cardNumber || !paymentData.cardName || !paymentData.expiry || !paymentData.cvv || isProcessing}
                       className="bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed order-1 sm:order-2 w-full sm:w-auto shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
                     >
                        {isProcessing ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <ShieldCheck className="w-6 h-6"/>
                        )}
                        {isProcessing ? 'Ödeme İşleniyor...' : 'Güvenli Ödeme Yap'}
                     </button>
                   </div>
                </div>
              )}
            </div>

            {/* Sidebar Order Summary */}
            <div className="w-full lg:w-1/3 sticky top-28 space-y-6">
              
              <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                <h3 className="font-bold text-lg text-slate-900 mb-6">Rezervasyon Özeti</h3>
                
                {/* Dates Summary */}
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Tarih & Lokasyon</div>
                  {step !== 1 && (
                    <button 
                      onClick={() => {
                        setStep(1);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }} 
                      className="text-xs font-bold text-amber-600 hover:text-amber-700 underline underline-offset-2"
                    >
                      Değiştir
                    </button>
                  )}
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                      <CalendarDays className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium mb-1">Alış Tarihi & Saati</div>
                      <div className="text-sm font-bold text-slate-900">
                        {bookingData.pickupDate ? `${bookingData.pickupDate.split('-').reverse().join('.')} ${bookingData.pickupTime}` : 'Seçilmedi'}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">{bookingData.pickupLocation}</div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                     <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                      <CalendarDays className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium mb-1">Dönüş Tarihi & Saati</div>
                      <div className="text-sm font-bold text-slate-900">
                        {bookingData.dropoffDate ? `${bookingData.dropoffDate.split('-').reverse().join('.')} ${bookingData.dropoffTime}` : 'Seçilmedi'}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">{bookingData.dropoffLocation}</div>
                    </div>
                  </div>
                </div>

                {isDatesValid() && (
                  <div className="bg-slate-100/50 text-slate-600 text-xs font-bold px-3 py-2 rounded-lg inline-flex items-center gap-2 mb-6 border border-slate-200">
                     <Clock className="w-3.5 h-3.5" /> Toplam Süre: {getDaysAndHours().costDays} Gün
                  </div>
                )}

                {/* Vehicle Summary */}
                {selectedVehicle ? (
                  <div className="border-t border-slate-100 pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Seçilen Araç</div>
                      {step !== 2 && (
                        <button 
                          onClick={() => {
                            setStep(2);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }} 
                          className="text-xs font-bold text-amber-600 hover:text-amber-700 underline underline-offset-2"
                        >
                          Değiştir
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-20 shrink-0">
                        <img src={selectedVehicle.image} alt={selectedVehicle.name} className="w-full mix-blend-multiply" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{selectedVehicle.name}</div>
                        <div className="text-xs text-slate-500">{selectedVehicle.transmission} • {selectedVehicle.fuel}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="border-t border-slate-100 pt-6">
                     <div className="flex items-center justify-between mb-4">
                      <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Araç Durumu</div>
                    </div>
                    <div className="bg-slate-50/50 rounded-xl p-4 text-center border border-slate-200 border-dashed">
                      <div className="text-sm font-medium text-slate-500">Tarih seçtikten sonra<br/>araç seçebilirsiniz.</div>
                    </div>
                  </div>
                )}
                
                {/* Price Breakdown */}
                {selectedVehicle && isDatesValid() && (
                  <div className="border-t border-slate-100 pt-6 mt-6 space-y-3">
                     <div className="flex justify-between items-center text-sm">
                       <span className="text-slate-500">Araç Kiralama Bedeli</span>
                       <span className="font-bold text-slate-900">{calculateTotal()} ₺</span>
                     </div>
                     <div className="flex justify-between items-center text-sm">
                       <span className="text-slate-500">Temel Kasko</span>
                       <span className="font-bold text-emerald-500">Ücretsiz</span>
                     </div>
                     <div className="flex justify-between items-center pt-4 border-t border-dashed border-slate-200 mt-4">
                       <span className="font-bold text-slate-900 text-lg">Genel Toplam</span>
                       <span className="text-2xl font-bold text-amber-500">{calculateTotal()} ₺</span>
                     </div>
                  </div>
                )}
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-emerald-50 rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2 border border-emerald-100">
                   <ShieldCheck className="w-8 h-8 text-emerald-500" />
                   <div className="text-xs font-bold text-emerald-800">%100 Güvenli<br/>Ödeme</div>
                 </div>
                 <div className="bg-blue-50 rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2 border border-blue-100">
                   <Car className="w-8 h-8 text-blue-500" />
                   <div className="text-xs font-bold text-blue-800">Yepyeni & Bakımlı<br/>Araçlar</div>
                 </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
