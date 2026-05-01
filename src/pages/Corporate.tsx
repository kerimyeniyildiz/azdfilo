import { CheckCircle2, TrendingUp, ShieldCheck, Users, Car, Clock, Briefcase, MinusCircle, FileText } from 'lucide-react';
import { vehicles } from '../data/vehicles';

export function CorporatePage() {
  const corporateVehicles = vehicles.filter(v => 
    ['Premium', 'Üst Orta Sınıf', 'Orta Sınıf', 'Ticari', 'Ticari / Aile'].includes(v.class)
  );

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      
      {/* Premium Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-slate-900 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row items-center shadow-2xl relative">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="lg:w-1/2 p-10 md:p-16 lg:p-20 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-amber-500 text-sm font-bold mb-8 backdrop-blur-sm">
              <Briefcase className="w-4 h-4" /> B2B Filo Çözümleri
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]">
              Sermayenizi İşinize, <br/><span className="text-amber-500">Filo Yönetiminizi</span> Bize Bırakın.
            </h1>
            <p className="text-slate-400 text-lg md:text-xl mb-10 leading-relaxed max-w-xl">
              AZD Filo'nun 12 aydan 48 aya varan esnek operasyonel kiralama seçenekleriyle, şirketinizin finansal gücünü korurken mobilitesini artırın.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://wa.me/905334657269" target="_blank" rel="noreferrer" className="bg-amber-500 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-amber-400 transition-all hover:scale-105 flex items-center gap-2 shadow-xl shadow-amber-500/20">
                <Users className="w-5 h-5" /> Kurumsal Temsilciye Ulaşın
              </a>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full h-[400px] lg:h-[700px] relative">
            <img 
              src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80" 
              alt="Corporate Fleet Leaders" 
              className="absolute inset-0 w-full h-full object-cover rounded-tl-[4rem] lg:rounded-tl-none lg:rounded-l-[4rem]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent lg:rounded-l-[4rem]"></div>
          </div>
        </div>
      </div>

      {/* Trust & Stats Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100 flex flex-wrap lg:flex-nowrap justify-between gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          <div className="w-full lg:w-1/3 pt-4 lg:pt-0 lg:px-8 text-center">
            <div className="text-4xl font-extrabold text-slate-900 mb-2">10+</div>
            <div className="text-slate-500 font-medium">Yıllık Sektör Deneyimi</div>
          </div>
          <div className="w-full lg:w-1/3 pt-8 lg:pt-0 lg:px-8 text-center">
            <div className="text-4xl font-extrabold text-slate-900 mb-2">50+</div>
            <div className="text-slate-500 font-medium">Mutlu Kurumsal Müşteri</div>
          </div>
          <div className="w-full lg:w-1/3 pt-8 lg:pt-0 lg:px-8 text-center">
            <div className="text-4xl font-extrabold text-slate-900 mb-2">%100</div>
            <div className="text-slate-500 font-medium">Vergi ve Maliyet Avantajı</div>
          </div>
        </div>
      </div>

      {/* Comparison Table Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Satın Alma Öz Sermaye mi, Kiralama mı?</h2>
          <p className="text-slate-600 text-lg">İşletmeniz için neden operasyonel filo kiralamayı tercih etmeniz gerektiğini finansal ve operasyonel verilerle inceleyin.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Araç Satın Alma (Buying) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                <MinusCircle className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-500">Araç Satın Alma</h3>
            </div>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-600">
                <MinusCircle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                <span>Yüklü miktarda öz sermaye veya kredi kullanımı gerektirir. Finansal likiditeyi daraltır.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <MinusCircle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                <span>KDV indirim konusu yapılamaz, maliyet unsuru olarak kalır.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <MinusCircle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                <span>MTV, Kasko, Trafik Sigortası bedelleri toplu olarak ödenir ve işletmeye ek maliyet yaratır.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <MinusCircle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                <span>Periyodik bakımlar, kışlık/yazlık lastik değişimleri zaman ve nakit kaybına neden olur.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <MinusCircle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                <span>Kaza veya arıza anında ikame araç desteği olmadığı için iş kaybı yaşanır.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <MinusCircle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                <span>İkinci el değer kaybı ve satış operasyonu riskleri firmaya aittir.</span>
              </li>
            </ul>
          </div>

          {/* Operasyonel Kiralama (Leasing) */}
          <div className="bg-slate-900 rounded-3xl p-8 border-4 border-amber-500 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>
            
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center text-slate-900 shadow-lg shadow-amber-500/30">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white">AZD Operasyonel Kiralama</h3>
            </div>
            
            <ul className="space-y-4 relative z-10">
              <li className="flex items-start gap-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span><strong className="text-white">Sermaye Çıkışı Yok:</strong> Nakit kaynağınızı asıl ticari faaliyetlerinizi büyütmek için kullanırsınız.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span><strong className="text-white">Tam Vergi Avantajı:</strong> Fatura KDV'si %100 indirim konusu yapılır. Kira bedeli kurumlar vergisinden düşülür.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span><strong className="text-white">Sabit Gider:</strong> MTV, Kasko ve Trafik Sigortası maliyetleri aylık kiranın içindedir. Ekstra sürpriz maliyet çıkmaz.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span><strong className="text-white">Ücretsiz Bakım:</strong> Periyodik bakımlar, onarımlar ve mevsimsel lastik değişimleri AZD Filo tarafından karşılanır.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span><strong className="text-white">Kesintisiz Mobilite:</strong> Arıza veya kaza durumunda anında muadil (ikame) araç sağlanarak işiniz asla aksamaz.</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span><strong className="text-white">Risk Sıfır:</strong> İkinci el değer düşüşü ve amortisman riskleri tamamen AZD Filo'ya aittir.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="bg-white py-24 mb-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center group">
                 <div className="w-20 h-20 rounded-3xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                   <TrendingUp className="w-10 h-10" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">Kolay Ön Muhasebe</h3>
                 <p className="text-slate-600">Farklı kalemlerdeki birden çok fatura yerine (servis, lastik, kasko vb.) tek bir AZD kira faturası ile operasyonel muhasebe yükünüzü hafifletin.</p>
              </div>
              <div className="text-center group">
                 <div className="w-20 h-20 rounded-3xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                   <ShieldCheck className="w-10 h-10" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">Tam Güvence Premium Kasko</h3>
                 <p className="text-slate-600">Filomuzdaki tüm araçlar sıfır veya çok düşük kilometrede olup, şirket personelinizin güvenliği için tam kapsamlı Rent A Car Kaskosu ile korunur.</p>
              </div>
              <div className="text-center group">
                 <div className="w-20 h-20 rounded-3xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                   <Clock className="w-10 h-10" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">7/24 Dedike Filo Asistanı</h3>
                 <p className="text-slate-600">Firmanıza özel atanan müşteri temsilcimiz ile talepleriniz hızlıca çözüme kavuşur. Hasar, servis ve lastik süreçleri tek merkezden yönetilir.</p>
              </div>
           </div>
        </div>
      </div>

      {/* Fleet Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
         <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
           <div className="max-w-2xl">
             <h2 className="text-3xl font-bold text-slate-900 mb-4">Öne Çıkan Kurumsal Filomuz</h2>
             <p className="text-slate-600">Saha operasyonlarından üst düzey yöneticilere kadar, her pozisyonun prestij ve konfor ihtiyacını karşılayan zengin araç havuzumuz.</p>
           </div>
           <a href="#contact" className="hidden md:inline-flex items-center gap-2 font-bold text-amber-600 hover:text-amber-700">
             Tüm Filo Seçenekleri İçin Bizimle İletişime Geçin →
           </a>
         </div>

         <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {corporateVehicles.slice(0, 8).map((vehicle) => (
              <div key={vehicle.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group flex flex-col">
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-amber-500">
                    {vehicle.class}
                  </div>
                </div>
                <div className="p-5 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{vehicle.name}</h3>
                  <div className="text-sm text-slate-500 mb-4">{vehicle.year} Model</div>
                  
                  <div className="grid grid-cols-2 gap-2 mb-6">
                     <div className="bg-slate-50 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 flex items-center gap-2 border border-slate-100">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div> {vehicle.transmission}
                     </div>
                     <div className="bg-slate-50 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 flex items-center gap-2 border border-slate-100">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div> {vehicle.fuel}
                     </div>
                  </div>

                  <a href={`https://wa.me/905334657269?text=Merhaba, Firmanınuz için Uzun Dönem Kiralama kapsamında ${vehicle.name} aracı hakkında teklif almak istiyoruz.`} target="_blank" rel="noreferrer" className="mt-auto w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-slate-900 text-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-colors text-sm">
                    Özel Teklif İste
                  </a>
                </div>
              </div>
            ))}
         </div>
         <a href="#contact" className="md:hidden mt-8 block text-center font-bold text-amber-600 hover:text-amber-700">
           Tüm Filo Seçenekleri İçin Bize Ulaşın →
         </a>
      </div>

      {/* CTA Let's meet */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-500 rounded-[3rem] p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/20 rounded-full blur-[80px] pointer-events-none -mr-40 -mt-40"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Şirketinizin Ulaşım Geleceğini Birlikte Planlayalım</h2>
            <p className="text-slate-800 text-lg md:text-xl mb-10 font-medium leading-relaxed">
              İhtiyaçlarınıza, bütçenize ve kullanım alışkanlıklarınıza en uygun araç filosunu kurmak için kurumsal müşteri temsilcilerimizle randevu oluşturun.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://wa.me/905334657269" target="_blank" rel="noreferrer" className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-transform hover:scale-105 flex items-center justify-center gap-2 shadow-xl shadow-slate-900/30">
                <FileText className="w-5 h-5" />
                Hemen Fiyat Teklifi Alın
              </a>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
