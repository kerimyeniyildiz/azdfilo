import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export function ContactPage() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">İletişim</h1>
          <p className="text-slate-600 text-lg">
            Soru, görüş ve rezervasyon talepleriniz için bize ulaşın. Ekibimiz size yardımcı olmaktan memnuniyet duyacaktır.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 flex items-center justify-center rounded-xl shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Telefon / WhatsApp</h3>
                <p className="text-slate-600 mb-2">7/24 kesintisiz destek</p>
                <a href="tel:+905334657269" className="text-xl font-bold text-amber-500 hover:text-amber-600 transition-colors">0 533 465 72 69</a>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 flex items-center justify-center rounded-xl shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Ofis Adresimiz</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  Uluç mah. Gazi Mustafa Kemal bulv.<br />
                  Güneykent 1 D No:140 B<br />
                  Konyaaltı / Antalya
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 flex items-center justify-center rounded-xl shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Çalışma Saatleri</h3>
                <p className="text-slate-600 text-sm">Pazartesi - Pazar: 09:00 - 19:00</p>
                <p className="text-slate-500 text-xs mt-1">Yol yardım hattımız 7/24 aktiftir.</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 md:p-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Bize Mesaj Gönderin</h2>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Adınız Soyadınız</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="Örn: Ahmet Yılmaz" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Telefon Numaranız</label>
                    <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="05XX XXX XX XX" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">E-posta Adresiniz</label>
                  <input required type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="ornek@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Mesajınız</label>
                  <textarea required rows={5} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-slate-50 focus:bg-white resize-none" placeholder="Size nasıl yardımcı olabiliriz?"></textarea>
                </div>
                <button type="submit" disabled={isSent} className="w-full md:w-auto px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-amber-500 transition-colors flex items-center justify-center gap-2 disabled:bg-emerald-500 disabled:cursor-not-allowed">
                  {isSent ? <><CheckCircle2 className="w-5 h-5" /> Gönderildi</> : <><Send className="w-5 h-5" /> Mesajı Gönder</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
