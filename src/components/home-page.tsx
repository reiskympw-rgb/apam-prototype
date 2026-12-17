import { useState, useEffect } from "react";
import {Bell,Calendar,Clipboard,Bed,DoorOpen,Star,Home,FileText,MessageSquare,User,ChevronRight} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoMempawah from "figma:asset/e2021791cb2f98c468acb557adfead7faa925868.png";

interface HomePageProps {
  userName?: string;
  onNavigate: (
    page:
      | "jadwal-dokter"
      | "rawat-jalan"
      | "rawat-inap"
      | "ketersediaan-kamar"
      | "daftar-mandiri"
      | "riwayat"
      | "aduan"
      | "akun"
      | "admin-login",
  ) => void;
}

const layananUnggulan = [
  {
    id: 1,
    category: "PERAWATAN ANAK",
    title: "Untuk Buah Hati",
    description: "Deteksi dini dan pelayanan tumbuh kembang anak",
    image: "https://images.unsplash.com/photo-1567745566980-4378a3db17fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWRpYXRyaWMlMjBjaGlsZCUyMGNhcmV8ZW58MXx8fHwxNzY0MTk3MjEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.5,
  },
  {
    id: 2,
    category: "LAYANAN FARMASI",
    title: "Tepat dan Cepat",
    description: "Memastikan ketepatan indikasi, aturan dan dosis obat",
    image: "https://images.unsplash.com/photo-1596522016734-8e6136fe5cfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMG1lZGljaW5lfGVufDF8fHx8MTc2NDA3OTUzOXww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5,
  },
  {
    id: 3,
    category: "BANK DARAH",
    title: "Aman dan Nyaman",
    description: "Menjamin ketersediaan darah untuk transfusi yang aman",
    image: "https://images.unsplash.com/photo-1683791895200-201c0c40310f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9vZCUyMGJhbmslMjBkb25hdGlvbnxlbnwxfHx8fDE3NjQxOTcyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.5,
  },
  {
    id: 4,
    category: "FASILITAS PREMIUM",
    title: "Terbaik Dibidangnya",
    description: "Untuk memastikan bahwa Anda diberi perawatan terbaik",
    image: "https://images.unsplash.com/photo-1626315869436-d6781ba69d6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc2NDE2NDI3Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.5,
  },
];

export function HomePage({
  userName = "ANDI WIJAYA",
  onNavigate,
}: HomePageProps) {
  const [activeTab, setActiveTab] = useState("home");
  const [antrianAktif, setAntrianAktif] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('pendaftaranList');
    if (saved) {
      const list = JSON.parse(saved);
      const hariIni = new Date().toDateString();
      const aktif = list.find((p: any) => 
        p.status === 'aktif' && 
        new Date(p.tanggal).toDateString() === hariIni
      );
      setAntrianAktif(aktif);
    }
  }, []);

  useEffect(() => {
    const checkNotification = () => {
      const pendingData = localStorage.getItem('update_jadwal_dokter');
      if (pendingData) {
        try {
          const data = JSON.parse(pendingData);
          alert(`📢 INFORMASI PELAYANAN RSUD XYZ KABUPATEN MEMPAWAH\n----------------------------------------\nDokter  : ${data.dokter}\nStatus  : ${data.status.toUpperCase()}\nPesan   : ${data.pesan}\n\nTerima kasih atas pengertiannya.`);
          localStorage.removeItem('update_jadwal_dokter');
        } catch (err) { console.error(err); }
      }
    };
    checkNotification();
    const interval = setInterval(checkNotification, 2000);
    window.addEventListener('storage', (e) => {
      if (e.key === 'update_jadwal_dokter') checkNotification();
    });
    return () => { clearInterval(interval); window.removeEventListener('storage', checkNotification); };
  }, []);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    for (let i = 0; i < fullStars; i++) stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
    if (hasHalfStar) stars.push(<Star key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400" style={{ clipPath: "inset(0 50% 0 0)" }} />);
    return stars;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between">
        <h1 className="text-gray-900 text-2xl font-bold">APAM</h1>
        <button className="relative">
          <Bell className="w-6 h-6 text-gray-700" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></span>
        </button>
      </div>

      {/* User Greeting with Logo */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 px-6 py-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 24 24" className="w-8 h-8 text-gray-600">
                <path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Halo...</p>
              <p className="text-gray-900 font-semibold">{userName}</p>
            </div>
          </div>
          <img src={logoMempawah} alt="Logo Mempawah" className="w-16 h-16 object-contain" />
        </div>

        <button
          onClick={() => onNavigate("daftar-mandiri")}
          className="w-full bg-gradient-to-r from-green-400 to-green-500 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow text-left mb-6"
        >
          <h3 className="text-xl mb-2 font-bold">Daftar Mandiri</h3>
          <p className="text-sm opacity-90 leading-relaxed">
            Silahkan lakukan pendaftaran mandiri klinik rawat jalan
          </p>
        </button>

        {/* --- WIDGET LIVE ANTRIAN (Sesuai kode asli Kakak) --- */}
        {antrianAktif && (
          <div 
            onClick={() => onNavigate("riwayat")}
            className="w-full bg-white rounded-[28px] p-5 shadow-xl shadow-green-100 border border-green-50 animate-in fade-in slide-in-from-bottom-4 duration-500 cursor-pointer active:scale-[0.98] transition-all"
          >
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-600 text-[10px] font-black uppercase tracking-widest">Antrian Anda Hari Ini</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
            
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <h4 className="text-gray-900 font-bold text-sm truncate">{antrianAktif.dokter}</h4>
                <p className="text-gray-400 text-[10px] font-medium">{antrianAktif.poliklinik}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-[8px] font-black uppercase">No. Antrian</p>
                <p className="text-2xl font-black text-green-600 leading-none">{antrianAktif.nomorAntrian}</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-center bg-green-50 px-3 py-1 rounded-lg">
                  <p className="text-[8px] text-green-600 font-bold uppercase">Sekarang</p>
                  <p className="text-sm font-black text-green-700">
                    {(parseInt(antrianAktif.nomorAntrian.replace(/\D/g, '')) - 3).toString().padStart(3, '0')}
                  </p>
                </div>
                <p className="text-[11px] text-gray-500 font-medium italic">3 orang lagi sebelum Anda...</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* --- INFORMASI RUMAH SAKIT (Dibuat Horizontal) --- */}
      <div className="px-6 py-6">
        <h2 className="text-gray-900 text-lg font-bold mb-4">Informasi Rumah Sakit</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <button onClick={() => onNavigate("jadwal-dokter")} className="flex-none w-40 bg-white rounded-xl p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-gray-700 text-sm text-center font-medium">Jadwal Dokter</span>
          </button>

          <button onClick={() => onNavigate("rawat-jalan")} className="flex-none w-40 bg-white rounded-xl p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Clipboard className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-gray-700 text-sm text-center font-medium">Rawat Jalan</span>
          </button>

          <button onClick={() => onNavigate("rawat-inap")} className="flex-none w-40 bg-white rounded-xl p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Bed className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-gray-700 text-sm text-center font-medium">Rawat Inap</span>
          </button>

          <button onClick={() => onNavigate("ketersediaan-kamar")} className="flex-none w-40 bg-white rounded-xl p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <DoorOpen className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-gray-700 text-sm text-center font-medium">Ketersediaan Kamar</span>
          </button>
        </div>
      </div>

      {/* Layanan Unggulan */}
      <div className="py-6">
        <div className="px-6 flex items-center justify-between mb-4">
          <h2 className="text-gray-900 text-lg font-bold">Layanan Unggulan</h2>
        </div>
        <div className="overflow-x-auto px-6 scrollbar-hide">
          <div className="flex gap-4 pb-2">
            {layananUnggulan.map((layanan) => (
              <div key={layanan.id} className="flex-none w-64 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-32 overflow-hidden">
                  <ImageWithFallback src={layanan.image} alt={layanan.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-green-600 text-xs mb-1 font-bold">{layanan.category}</p>
                  <h3 className="text-gray-900 mb-2 font-bold text-sm">{layanan.title}</h3>
                  <p className="text-gray-600 text-xs mb-3 leading-relaxed">{layanan.description}</p>
                  <div className="flex items-center gap-1">{renderStars(layanan.rating)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Berita Internal */}
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-gray-900 text-lg font-bold">Berita Internal</h2>
          <button className="text-green-500 text-sm font-semibold">Semua</button>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex p-4 gap-4">
          <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
            <ImageWithFallback src="https://images.unsplash.com/photo-1588451732612-a1a1809500c1?q=80&w=400" alt="Berita" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <span className="inline-block bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded mb-2">INFO</span>
            <h3 className="text-gray-900 mb-1 font-bold text-xs uppercase">Pemberitahuan Poli Tutup</h3>
            <p className="text-gray-500 text-[10px] flex items-center gap-1">
              <Calendar className="w-3 h-3" /> Rabu, 31 Januari 2024
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-around py-3">
          <button onClick={() => setActiveTab("home")} className={`flex flex-col items-center gap-1 px-4 ${activeTab === "home" ? "text-green-500" : "text-gray-400"}`}>
            <Home className="w-6 h-6" />
            <span className="text-xs font-bold">Home</span>
          </button>
          <button onClick={() => { setActiveTab("riwayat"); onNavigate("riwayat"); }} className={`flex flex-col items-center gap-1 px-4 ${activeTab === "riwayat" ? "text-green-500" : "text-gray-400"}`}>
            <FileText className="w-6 h-6" />
            <span className="text-xs font-bold">Riwayat</span>
          </button>
          <button onClick={() => { setActiveTab("aduan"); onNavigate("aduan"); }} className={`flex flex-col items-center gap-1 px-4 ${activeTab === "aduan" ? "text-green-500" : "text-gray-400"}`}>
            <MessageSquare className="w-6 h-6" />
            <span className="text-xs font-bold">Aduan</span>
          </button>
          <button onClick={() => { setActiveTab("akun"); onNavigate("akun"); }} className={`flex flex-col items-center gap-1 px-4 ${activeTab === "akun" ? "text-green-500" : "text-gray-400"}`}>
            <User className="w-6 h-6" />
            <span className="text-xs font-bold">Akun</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}