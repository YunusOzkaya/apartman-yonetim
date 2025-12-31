"use client";
import React, { useState } from 'react';

// 1. Veri Tiplerini Tanımlayalım (Interfaces)
interface Daire {
  id: number;
  no: string;
  ad: string;
  aidat: number;
  odendi: boolean;
}

interface Gider {
  id: number;
  baslik: string;
  tutar: number;
}

export default function AdminDashboard() {
  // 2. State'leri Tipleriyle Birlikte Tanımlayalım
  const [daireler, setDaireler] = useState<Daire[]>([
    { id: 1, no: "D1", ad: "Ahmet Yılmaz", aidat: 500, odendi: true },
    { id: 2, no: "D2", ad: "Mehmet Demir", aidat: 500, odendi: false },
    { id: 3, no: "D3", ad: "Ayşe Kaya", aidat: 500, odendi: true },
    { id: 4, no: "D4", ad: "Fatma Çelik", aidat: 500, odendi: false },
  ]);

  const [giderler] = useState<Gider[]>([
    { id: 1, baslik: "Asansör Bakımı", tutar: 1200 },
    { id: 2, baslik: "Ortak Alan Elektrik", tutar: 450 },
  ]);

  // 3. Hesaplama Fonksiyonları
  const toplamGelir: number = daireler
    .filter((d) => d.odendi)
    .reduce((acc, d) => acc + d.aidat, 0);

  const toplamGider: number = giderler.reduce((acc, g) => acc + g.tutar, 0);
  const kalanButce: number = toplamGelir - toplamGider;
  const beklenenAlacak: number = daireler
    .filter((d) => !d.odendi)
    .reduce((acc, d) => acc + d.aidat, 0);

  // 4. Tip Güvenlikli Fonksiyon
  const odemeDurumuDegistir = (id: number): void => {
    setDaireler(
      daireler.map((d) =>
        d.id === id ? { ...d, odendi: !d.odendi } : d
      )
    );
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Yönetici <span className="text-blue-600">Paneli</span>
            </h1>
            <p className="text-slate-500 text-sm mt-1">14 Dairelik Apartman Takip Sistemi</p>
          </div>
          <div className="flex gap-2 text-xs font-bold uppercase tracking-wider">
            <span className="bg-slate-200 px-3 py-1 rounded text-slate-600">Ocak 2024</span>
            <span className="bg-green-100 px-3 py-1 rounded text-green-700">Aktif</span>
          </div>
        </header>

        {/* Bütçe Özet Kartları */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <StatCard title="Kalan Toplam Bütçe" value={kalanButce} type="neutral" />
          <StatCard title="Beklenen Alacak" value={beklenenAlacak} type="warning" />
          <StatCard title="Toplam Gider" value={toplamGider} type="danger" />
        </div>

        {/* Ana Tablo */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
            <h2 className="text-lg font-bold text-slate-800">Aidat Durumları</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-slate-400 text-[11px] uppercase tracking-widest font-bold">
                <tr>
                  <th className="px-6 py-4">Daire</th>
                  <th className="px-6 py-4">Sakin</th>
                  <th className="px-6 py-4">Tutar</th>
                  <th className="px-6 py-4 text-center">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 text-sm">
                {daireler.map((daire) => (
                  <tr key={daire.id} className="group hover:bg-blue-50/30 transition-all">
                    <td className="px-6 py-4 font-bold text-slate-900">{daire.no}</td>
                    <td className="px-6 py-4">{daire.ad}</td>
                    <td className={`px-6 py-4 font-semibold ${daire.odendi ? 'text-green-600' : 'text-red-500'}`}>
                      {daire.aidat} ₺
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => odemeDurumuDegistir(daire.id)}
                        className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold transition-all border
                          ${daire.odendi 
                            ? 'bg-green-50 border-green-200 text-green-600 hover:bg-green-100' 
                            : 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'}`}
                      >
                        {daire.odendi ? '✓ Ödendi' : 'Ödeme Al'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

// Alt Bileşen: StatCard (Kodun daha temiz görünmesi için)
function StatCard({ title, value, type }: { title: string; value: number; type: 'neutral' | 'warning' | 'danger' }) {
  const colors = {
    neutral: "text-slate-900",
    warning: "text-orange-500",
    danger: "text-red-600"
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
      <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
      <p className={`text-3xl font-black ${colors[type]}`}>{value.toLocaleString('tr-TR')} ₺</p>
    </div>
  );
}