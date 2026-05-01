import { Shield, Target, Award, CheckCircle2, Car, MapPin, Headphones } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24 pt-8">
          <div>
            <span className="text-amber-500 font-bold tracking-wider uppercase text-sm mb-2 block">Hakkımızda</span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Yolculuğunuzda Güvenin Adresi: AZD Filo</h1>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Antalya Konyaaltı merkezli AZD Filo olarak, uzun yıllara dayanan tecrübemiz ve tamamı 2025 model ve üzeri olan geniş araç filomuzla hizmetinizdeyiz. Amacımız, sadece bir araç kiralamak değil, yolculuğunuzun her anında güven ve konforu hissetmenizi sağlamaktır.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Bireysel kısa dönem tatil kiralamalarından, kurumların uzun dönem filo taleplerine kadar her ihtiyaca özel, esnek ve şeffaf çözümler sunuyoruz. Antalya Havalimanı (AYT) ve şehir içi ofislerimizle size en yakın noktadayız.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100 text-center w-full">
                <div className="text-3xl font-bold text-amber-500 mb-1">10+</div>
                <div className="text-sm text-slate-600 font-medium">Yıllık Tecrübe</div>
              </div>
              <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100 text-center w-full">
                <div className="text-3xl font-bold text-amber-500 mb-1">500+</div>
                <div className="text-sm text-slate-600 font-medium">Araçlık Filo</div>
              </div>
              <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100 text-center w-full">
                <div className="text-3xl font-bold text-amber-500 mb-1">100%</div>
                <div className="text-sm text-slate-600 font-medium">Müşteri Memnuniyeti</div>
              </div>
            </div>
          </div>
          <div className="relative mt-8 lg:mt-0 px-4 sm:px-0">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10 mx-auto w-full max-w-lg lg:max-w-none">
              <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80" alt="AZD Filo" className="w-full h-full object-cover" />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -left-6 w-32 h-32 bg-amber-500 rounded-2xl -z-0"></div>
            <div className="hidden sm:block absolute -top-6 -right-6 w-32 h-32 bg-slate-200 rounded-full -z-0"></div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Neden AZD Filo'yu Seçmelisiniz?</h2>
            <p className="text-slate-600">Her kiralama deneyiminizi mükemmel kılmak için standartların ötesinde vizyonumuzla hizmet veriyoruz.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
               <Car className="w-10 h-10 text-amber-500 mb-4" />
               <h3 className="text-lg font-bold text-slate-900 mb-2">Yeni Model Araçlar</h3>
               <p className="text-slate-600 text-sm leading-relaxed">Filomuzun tamamı 2025 model ve üzeri, düşük kilometreli, temiz ve bakımlı araçlardan oluşmaktadır.</p>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
               <Shield className="w-10 h-10 text-amber-500 mb-4" />
               <h3 className="text-lg font-bold text-slate-900 mb-2">Tam Kapsamlı Güvence</h3>
               <p className="text-slate-600 text-sm leading-relaxed">Tüm kiralık araçlarımız, seyahatlerinizde içinizin rahat olması için genişletilmiş kasko güvencesi altındadır.</p>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
               <MapPin className="w-10 h-10 text-amber-500 mb-4" />
               <h3 className="text-lg font-bold text-slate-900 mb-2">Kolay Teslimat</h3>
               <p className="text-slate-600 text-sm leading-relaxed">Antalya Havalimanı (AYT) başta olmak üzere bulunduğunuz konuma araç teslimat ve iade seçenekleri.</p>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
               <Headphones className="w-10 h-10 text-amber-500 mb-4" />
               <h3 className="text-lg font-bold text-slate-900 mb-2">7/24 Kesintisiz Destek</h3>
               <p className="text-slate-600 text-sm leading-relaxed">Yolda karşılaşabileceğiniz her türlü sorun için günün her saati ulaşabileceğiniz uzman yol yardım ekibi.</p>
             </div>
          </div>
        </div>

        {/* Vision / Mission */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900 text-white p-8 sm:p-10 md:p-14 rounded-3xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-10 -mt-10"></div>
             <div className="absolute bottom-0 left-0 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl"></div>
            <h3 className="text-2xl font-bold mb-4 relative z-10">Misyonumuz</h3>
            <p className="text-slate-300 leading-relaxed relative z-10 text-lg">
              Antalya ve çevre illere seyahat eden yerli ve yabancı misafirlerimize, ayrıca bölgedeki kurumsal firmalara, güvenilir, konforlu ve ekonomik araç kiralama hizmeti sunarak taşıma ihtiyaçlarını en yüksek kalite standartlarında karşılamak.
            </p>
          </div>
          <div className="bg-amber-500 text-slate-900 p-8 sm:p-10 md:p-14 rounded-3xl relative overflow-hidden">
             <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/20 rounded-full -ml-10 -mb-10"></div>
             <div className="absolute top-0 right-0 w-40 h-40 bg-slate-900/5 rounded-full blur-2xl"></div>
            <h3 className="text-2xl font-bold mb-4 relative z-10">Vizyonumuz</h3>
            <p className="text-slate-900/90 font-medium leading-relaxed relative z-10 text-lg">
              Müşteri memnuniyetini her zaman merkeze alarak, yenilikçi teknoloji ve hizmet anlayışımızla Türkiye'nin en çok tercih edilen ve güven duyulan lider araç kiralama markalarından biri olmak ve sektöre yön vermek.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
